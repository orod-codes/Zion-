const { WeatherData, Region, User } = require('../models');
const { Op } = require('sequelize');
const axios = require('axios');
const config = require('../config');

class WeatherService {
  /**
   * Get weather data for a region
   */
  static async getWeatherData(regionId, options = {}) {
    try {
      const {
        startDate,
        endDate,
        page = 1,
        limit = 10,
        sortBy = 'date',
        sortOrder = 'DESC'
      } = options;

      const offset = (page - 1) * limit;
      const where = { regionId };

      // Add date filters
      if (startDate || endDate) {
        where.date = {};
        if (startDate) where.date[Op.gte] = startDate;
        if (endDate) where.date[Op.lte] = endDate;
      }

      const { count, rows } = await WeatherData.findAndCountAll({
        where,
        include: [{
          model: Region,
          as: 'region',
          attributes: ['id', 'name', 'nameAmharic', 'nameOromo']
        }],
        order: [[sortBy, sortOrder]],
        limit: parseInt(limit),
        offset: parseInt(offset)
      });

      return {
        weatherData: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(count / limit)
        }
      };
    } catch (error) {
      throw new Error(`Failed to get weather data: ${error.message}`);
    }
  }

  /**
   * Get current weather for a region
   */
  static async getCurrentWeather(regionId) {
    try {
      const region = await Region.findByPk(regionId);
      if (!region) {
        throw new Error('Region not found');
      }

      // Get latest weather data
      const latestWeather = await WeatherData.findOne({
        where: { regionId },
        order: [['date', 'DESC']],
        include: [{
          model: Region,
          as: 'region',
          attributes: ['id', 'name', 'nameAmharic', 'nameOromo']
        }]
      });

      // If no data or data is older than 6 hours, fetch from external API
      const sixHoursAgo = new Date(Date.now() - 6 * 60 * 60 * 1000);
      if (!latestWeather || new Date(latestWeather.date) < sixHoursAgo) {
        await this.fetchAndStoreWeatherData(regionId);
        
        // Return the updated data
        return await WeatherData.findOne({
          where: { regionId },
          order: [['date', 'DESC']],
          include: [{
            model: Region,
            as: 'region',
            attributes: ['id', 'name', 'nameAmharic', 'nameOromo']
          }]
        });
      }

      return latestWeather;
    } catch (error) {
      throw new Error(`Failed to get current weather: ${error.message}`);
    }
  }

  /**
   * Fetch weather data from external API
   */
  static async fetchAndStoreWeatherData(regionId) {
    try {
      const region = await Region.findByPk(regionId);
      if (!region) {
        throw new Error('Region not found');
      }

      // Use OpenWeatherMap API (you can replace with other weather APIs)
      const apiKey = config.weather.apiKey;
      const baseUrl = config.weather.baseUrl;

      if (!apiKey) {
        throw new Error('Weather API key not configured');
      }

      // Fetch current weather
      const response = await axios.get(`${baseUrl}/weather`, {
        params: {
          lat: region.latitude,
          lon: region.longitude,
          appid: apiKey,
          units: 'metric'
        }
      });

      const weatherData = response.data;

      // Store weather data
      const weatherRecord = await WeatherData.create({
        regionId,
        date: new Date(),
        temperature: weatherData.main.temp,
        minTemperature: weatherData.main.temp_min,
        maxTemperature: weatherData.main.temp_max,
        humidity: weatherData.main.humidity,
        pressure: weatherData.main.pressure,
        windSpeed: weatherData.wind?.speed * 3.6, // Convert m/s to km/h
        windDirection: weatherData.wind?.deg,
        cloudCover: weatherData.clouds?.all,
        weatherCondition: this.mapWeatherCondition(weatherData.weather[0]?.main),
        dataSource: 'api',
        quality: 'good'
      });

      return weatherRecord;
    } catch (error) {
      throw new Error(`Failed to fetch weather data: ${error.message}`);
    }
  }

  /**
   * Map weather condition from API to our enum
   */
  static mapWeatherCondition(condition) {
    const conditionMap = {
      'Clear': 'clear',
      'Clouds': 'cloudy',
      'Rain': 'rain',
      'Drizzle': 'rain',
      'Thunderstorm': 'thunderstorm',
      'Snow': 'rain',
      'Mist': 'mist',
      'Fog': 'fog',
      'Haze': 'haze',
      'Dust': 'dust',
      'Sand': 'sandstorm'
    };

    return conditionMap[condition] || 'clear';
  }

  /**
   * Get weather forecast
   */
  static async getWeatherForecast(regionId, days = 7) {
    try {
      const region = await Region.findByPk(regionId);
      if (!region) {
        throw new Error('Region not found');
      }

      const apiKey = config.weather.apiKey;
      const baseUrl = config.weather.baseUrl;

      if (!apiKey) {
        throw new Error('Weather API key not configured');
      }

      // Fetch forecast data
      const response = await axios.get(`${baseUrl}/forecast`, {
        params: {
          lat: region.latitude,
          lon: region.longitude,
          appid: apiKey,
          units: 'metric',
          cnt: days * 8 // 8 forecasts per day (every 3 hours)
        }
      });

      const forecastData = response.data.list;

      // Process and format forecast data
      const forecast = forecastData.map(item => ({
        date: new Date(item.dt * 1000),
        temperature: item.main.temp,
        minTemperature: item.main.temp_min,
        maxTemperature: item.main.temp_max,
        humidity: item.main.humidity,
        pressure: item.main.pressure,
        windSpeed: item.wind?.speed * 3.6,
        windDirection: item.wind?.deg,
        cloudCover: item.clouds?.all,
        weatherCondition: this.mapWeatherCondition(item.weather[0]?.main),
        description: item.weather[0]?.description
      }));

      return {
        region: {
          id: region.id,
          name: region.name,
          nameAmharic: region.nameAmharic,
          nameOromo: region.nameOromo
        },
        forecast,
        generatedAt: new Date()
      };
    } catch (error) {
      throw new Error(`Failed to get weather forecast: ${error.message}`);
    }
  }

  /**
   * Get weather alerts
   */
  static async getWeatherAlerts(regionId) {
    try {
      const region = await Region.findByPk(regionId);
      if (!region) {
        throw new Error('Region not found');
      }

      // Get recent weather data to analyze for alerts
      const recentWeather = await WeatherData.findAll({
        where: {
          regionId,
          date: {
            [Op.gte]: new Date(Date.now() - 24 * 60 * 60 * 1000) // Last 24 hours
          }
        },
        order: [['date', 'DESC']]
      });

      const alerts = [];

      // Analyze weather data for alerts
      for (const weather of recentWeather) {
        // High temperature alert
        if (weather.temperature > 35) {
          alerts.push({
            type: 'high_temperature',
            severity: 'warning',
            message: `High temperature alert: ${weather.temperature}°C`,
            date: weather.date,
            recommendation: 'Ensure adequate shade and water for livestock and crops'
          });
        }

        // Low temperature alert
        if (weather.temperature < 10) {
          alerts.push({
            type: 'low_temperature',
            severity: 'warning',
            message: `Low temperature alert: ${weather.temperature}°C`,
            date: weather.date,
            recommendation: 'Protect sensitive crops and provide shelter for livestock'
          });
        }

        // High rainfall alert
        if (weather.rainfall > 50) {
          alerts.push({
            type: 'heavy_rainfall',
            severity: 'warning',
            message: `Heavy rainfall alert: ${weather.rainfall}mm`,
            date: weather.date,
            recommendation: 'Ensure proper drainage and protect crops from waterlogging'
          });
        }

        // Drought alert (no rainfall for extended period)
        const noRainfallDays = await WeatherData.count({
          where: {
            regionId,
            date: {
              [Op.gte]: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // Last 30 days
            },
            rainfall: 0
          }
        });

        if (noRainfallDays > 20) {
          alerts.push({
            type: 'drought',
            severity: 'critical',
            message: 'Drought conditions detected',
            date: new Date(),
            recommendation: 'Consider irrigation and water conservation measures'
          });
        }

        // High wind alert
        if (weather.windSpeed > 50) {
          alerts.push({
            type: 'high_wind',
            severity: 'warning',
            message: `High wind alert: ${weather.windSpeed} km/h`,
            date: weather.date,
            recommendation: 'Secure farm equipment and protect crops from wind damage'
          });
        }
      }

      return {
        region: {
          id: region.id,
          name: region.name,
          nameAmharic: region.nameAmharic,
          nameOromo: region.nameOromo
        },
        alerts,
        generatedAt: new Date()
      };
    } catch (error) {
      throw new Error(`Failed to get weather alerts: ${error.message}`);
    }
  }

  /**
   * Get weather statistics
   */
  static async getWeatherStatistics(regionId, options = {}) {
    try {
      const { startDate, endDate } = options;
      const where = { regionId };

      // Add date filters
      if (startDate || endDate) {
        where.date = {};
        if (startDate) where.date[Op.gte] = startDate;
        if (endDate) where.date[Op.lte] = endDate;
      }

      // Get weather statistics
      const stats = await WeatherData.findAll({
        where,
        attributes: [
          [WeatherData.sequelize.fn('AVG', WeatherData.sequelize.col('temperature')), 'avgTemperature'],
          [WeatherData.sequelize.fn('MIN', WeatherData.sequelize.col('temperature')), 'minTemperature'],
          [WeatherData.sequelize.fn('MAX', WeatherData.sequelize.col('temperature')), 'maxTemperature'],
          [WeatherData.sequelize.fn('AVG', WeatherData.sequelize.col('humidity')), 'avgHumidity'],
          [WeatherData.sequelize.fn('SUM', WeatherData.sequelize.col('rainfall')), 'totalRainfall'],
          [WeatherData.sequelize.fn('AVG', WeatherData.sequelize.col('windSpeed')), 'avgWindSpeed'],
          [WeatherData.sequelize.fn('MAX', WeatherData.sequelize.col('windSpeed')), 'maxWindSpeed'],
          [WeatherData.sequelize.fn('COUNT', WeatherData.sequelize.col('id')), 'recordCount']
        ]
      });

      // Get weather condition distribution
      const conditionStats = await WeatherData.findAll({
        where,
        attributes: [
          'weatherCondition',
          [WeatherData.sequelize.fn('COUNT', WeatherData.sequelize.col('id')), 'count']
        ],
        group: ['weatherCondition']
      });

      const region = await Region.findByPk(regionId);

      return {
        region: {
          id: region.id,
          name: region.name,
          nameAmharic: region.nameAmharic,
          nameOromo: region.nameOromo
        },
        statistics: stats[0] || {},
        conditionDistribution: conditionStats,
        period: {
          startDate,
          endDate
        },
        generatedAt: new Date()
      };
    } catch (error) {
      throw new Error(`Failed to get weather statistics: ${error.message}`);
    }
  }

  /**
   * Get climate recommendations
   */
  static async getClimateRecommendations(regionId, farmData = {}) {
    try {
      const region = await Region.findByPk(regionId);
      if (!region) {
        throw new Error('Region not found');
      }

      // Get recent weather data
      const recentWeather = await WeatherData.findAll({
        where: {
          regionId,
          date: {
            [Op.gte]: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000) // Last 30 days
          }
        },
        order: [['date', 'DESC']]
      });

      if (recentWeather.length === 0) {
        throw new Error('No recent weather data available');
      }

      // Calculate averages
      const avgTemperature = recentWeather.reduce((sum, w) => sum + (w.temperature || 0), 0) / recentWeather.length;
      const totalRainfall = recentWeather.reduce((sum, w) => sum + (w.rainfall || 0), 0);
      const avgHumidity = recentWeather.reduce((sum, w) => sum + (w.humidity || 0), 0) / recentWeather.length;

      const recommendations = [];

      // Temperature-based recommendations
      if (avgTemperature > 30) {
        recommendations.push({
          category: 'temperature',
          priority: 'high',
          title: 'High Temperature Management',
          description: 'Average temperature is above 30°C',
          recommendations: [
            'Provide shade for livestock',
            'Increase irrigation frequency',
            'Plant heat-tolerant crop varieties',
            'Use mulching to retain soil moisture'
          ]
        });
      } else if (avgTemperature < 15) {
        recommendations.push({
          category: 'temperature',
          priority: 'medium',
          title: 'Low Temperature Management',
          description: 'Average temperature is below 15°C',
          recommendations: [
            'Provide shelter for livestock',
            'Use cold-tolerant crop varieties',
            'Consider greenhouse cultivation',
            'Protect young plants from frost'
          ]
        });
      }

      // Rainfall-based recommendations
      if (totalRainfall < 50) {
        recommendations.push({
          category: 'rainfall',
          priority: 'high',
          title: 'Drought Management',
          description: 'Low rainfall conditions detected',
          recommendations: [
            'Implement water conservation measures',
            'Use drought-resistant crop varieties',
            'Consider drip irrigation',
            'Mulch soil to retain moisture'
          ]
        });
      } else if (totalRainfall > 200) {
        recommendations.push({
          category: 'rainfall',
          priority: 'medium',
          title: 'High Rainfall Management',
          description: 'High rainfall conditions detected',
          recommendations: [
            'Ensure proper drainage',
            'Prevent soil erosion',
            'Use raised beds for crops',
            'Monitor for waterlogging'
          ]
        });
      }

      // Humidity-based recommendations
      if (avgHumidity > 80) {
        recommendations.push({
          category: 'humidity',
          priority: 'medium',
          title: 'High Humidity Management',
          description: 'High humidity conditions detected',
          recommendations: [
            'Monitor for fungal diseases',
            'Ensure good air circulation',
            'Use disease-resistant varieties',
            'Apply preventive fungicides'
          ]
        });
      }

      // Seasonal recommendations
      const currentMonth = new Date().getMonth() + 1;
      if (currentMonth >= 6 && currentMonth <= 9) {
        recommendations.push({
          category: 'seasonal',
          priority: 'low',
          title: 'Meher Season Recommendations',
          description: 'Main rainy season (Meher)',
          recommendations: [
            'Plant main season crops',
            'Prepare for heavy rainfall',
            'Monitor for pest outbreaks',
            'Plan for harvest in November'
          ]
        });
      } else if (currentMonth >= 2 && currentMonth <= 5) {
        recommendations.push({
          category: 'seasonal',
          priority: 'low',
          title: 'Belg Season Recommendations',
          description: 'Short rainy season (Belg)',
          recommendations: [
            'Plant short-season crops',
            'Prepare for variable rainfall',
            'Use early-maturing varieties',
            'Plan for harvest in July'
          ]
        });
      }

      return {
        region: {
          id: region.id,
          name: region.name,
          nameAmharic: region.nameAmharic,
          nameOromo: region.nameOromo
        },
        weatherSummary: {
          avgTemperature: Math.round(avgTemperature * 10) / 10,
          totalRainfall: Math.round(totalRainfall * 10) / 10,
          avgHumidity: Math.round(avgHumidity * 10) / 10,
          period: 'Last 30 days'
        },
        recommendations,
        generatedAt: new Date()
      };
    } catch (error) {
      throw new Error(`Failed to get climate recommendations: ${error.message}`);
    }
  }

  /**
   * Store manual weather data
   */
  static async storeManualWeatherData(regionId, weatherData, userId) {
    try {
      const region = await Region.findByPk(regionId);
      if (!region) {
        throw new Error('Region not found');
      }

      const weatherRecord = await WeatherData.create({
        ...weatherData,
        regionId,
        dataSource: 'manual',
        quality: 'good'
      });

      return weatherRecord;
    } catch (error) {
      throw new Error(`Failed to store weather data: ${error.message}`);
    }
  }
}

module.exports = WeatherService;

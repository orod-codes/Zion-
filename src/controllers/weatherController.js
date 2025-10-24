const WeatherService = require('../services/weatherService');

class WeatherController {
  /**
   * Get weather data for a region
   */
  static async getWeatherData(req, res) {
    try {
      const { regionId } = req.params;
      const options = {
        startDate: req.query.startDate,
        endDate: req.query.endDate,
        page: req.query.page || 1,
        limit: req.query.limit || 10,
        sortBy: req.query.sortBy || 'date',
        sortOrder: req.query.sortOrder || 'DESC'
      };

      const result = await WeatherService.getWeatherData(regionId, options);
      
      res.json({
        success: true,
        data: result.weatherData,
        pagination: result.pagination,
        message: 'Weather data retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'WEATHER_DATA_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get current weather for a region
   */
  static async getCurrentWeather(req, res) {
    try {
      const { regionId } = req.params;
      const weather = await WeatherService.getCurrentWeather(regionId);
      
      res.json({
        success: true,
        data: weather,
        message: 'Current weather retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'CURRENT_WEATHER_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get weather forecast
   */
  static async getWeatherForecast(req, res) {
    try {
      const { regionId } = req.params;
      const days = parseInt(req.query.days) || 7;
      
      const forecast = await WeatherService.getWeatherForecast(regionId, days);
      
      res.json({
        success: true,
        data: forecast,
        message: 'Weather forecast retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'WEATHER_FORECAST_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get weather alerts
   */
  static async getWeatherAlerts(req, res) {
    try {
      const { regionId } = req.params;
      const alerts = await WeatherService.getWeatherAlerts(regionId);
      
      res.json({
        success: true,
        data: alerts,
        message: 'Weather alerts retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'WEATHER_ALERTS_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get weather statistics
   */
  static async getWeatherStatistics(req, res) {
    try {
      const { regionId } = req.params;
      const options = {
        startDate: req.query.startDate,
        endDate: req.query.endDate
      };

      const statistics = await WeatherService.getWeatherStatistics(regionId, options);
      
      res.json({
        success: true,
        data: statistics,
        message: 'Weather statistics retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'WEATHER_STATISTICS_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get climate recommendations
   */
  static async getClimateRecommendations(req, res) {
    try {
      const { regionId } = req.params;
      const farmData = req.body; // Optional farm data for personalized recommendations
      
      const recommendations = await WeatherService.getClimateRecommendations(regionId, farmData);
      
      res.json({
        success: true,
        data: recommendations,
        message: 'Climate recommendations retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'CLIMATE_RECOMMENDATIONS_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Store manual weather data
   */
  static async storeManualWeatherData(req, res) {
    try {
      const { regionId } = req.params;
      const weatherData = req.body;
      
      const weatherRecord = await WeatherService.storeManualWeatherData(regionId, weatherData, req.user.id);
      
      res.status(201).json({
        success: true,
        data: weatherRecord,
        message: 'Weather data stored successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'WEATHER_DATA_STORAGE_FAILED'
      });
    }
  }

  /**
   * Refresh weather data from external API
   */
  static async refreshWeatherData(req, res) {
    try {
      const { regionId } = req.params;
      
      const weatherRecord = await WeatherService.fetchAndStoreWeatherData(regionId);
      
      res.json({
        success: true,
        data: weatherRecord,
        message: 'Weather data refreshed successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'WEATHER_DATA_REFRESH_FAILED'
      });
    }
  }
}

module.exports = WeatherController;

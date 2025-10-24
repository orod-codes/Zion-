const { 
  Farm, Crop, CropCycle, Livestock, Transaction, MarketPrice, 
  ProductListing, WeatherData, User, Region 
} = require('../models');
const { Op } = require('sequelize');

class AnalyticsService {
  /**
   * Get farm productivity analytics
   */
  static async getFarmProductivityAnalytics(userId, options = {}) {
    try {
      const { farmId, startDate, endDate, cropId } = options;
      const where = { ownerId: userId };
      
      if (farmId) where.id = farmId;

      // Get farms
      const farms = await Farm.findAll({
        where,
        include: [
          {
            model: CropCycle,
            as: 'cropCycles',
            where: {
              ...(startDate || endDate ? {
                sowingDate: {
                  ...(startDate ? { [Op.gte]: startDate } : {}),
                  ...(endDate ? { [Op.lte]: endDate } : {})
                }
              } : {}),
              ...(cropId ? { cropId } : {})
            },
            include: [
              {
                model: Crop,
                as: 'crop',
                attributes: ['id', 'name', 'nameAmharic', 'nameOromo', 'type']
              }
            ]
          }
        ]
      });

      // Calculate productivity metrics
      const productivityData = farms.map(farm => {
        const totalCycles = farm.cropCycles.length;
        const completedCycles = farm.cropCycles.filter(cycle => cycle.actualYield > 0).length;
        const totalYield = farm.cropCycles.reduce((sum, cycle) => sum + (cycle.actualYield || 0), 0);
        const totalArea = farm.cropCycles.reduce((sum, cycle) => sum + (cycle.area || 0), 0);
        const averageYield = totalArea > 0 ? totalYield / totalArea : 0;

        return {
          farmId: farm.id,
          farmName: farm.name,
          totalCycles,
          completedCycles,
          completionRate: totalCycles > 0 ? (completedCycles / totalCycles) * 100 : 0,
          totalYield,
          totalArea,
          averageYield,
          cropBreakdown: farm.cropCycles.reduce((breakdown, cycle) => {
            const cropName = cycle.crop.name;
            if (!breakdown[cropName]) {
              breakdown[cropName] = {
                cycles: 0,
                yield: 0,
                area: 0
              };
            }
            breakdown[cropName].cycles++;
            breakdown[cropName].yield += cycle.actualYield || 0;
            breakdown[cropName].area += cycle.area || 0;
            return breakdown;
          }, {})
        };
      });

      return {
        farms: productivityData,
        summary: {
          totalFarms: farms.length,
          totalCycles: productivityData.reduce((sum, farm) => sum + farm.totalCycles, 0),
          totalYield: productivityData.reduce((sum, farm) => sum + farm.totalYield, 0),
          averageProductivity: productivityData.reduce((sum, farm) => sum + farm.averageYield, 0) / farms.length
        },
        period: { startDate, endDate },
        generatedAt: new Date()
      };
    } catch (error) {
      throw new Error(`Failed to get farm productivity analytics: ${error.message}`);
    }
  }

  /**
   * Get financial analytics
   */
  static async getFinancialAnalytics(userId, options = {}) {
    try {
      const { farmId, startDate, endDate } = options;
      const where = { userId };
      
      if (farmId) where.farmId = farmId;
      if (startDate || endDate) {
        where.date = {};
        if (startDate) where.date[Op.gte] = startDate;
        if (endDate) where.date[Op.lte] = endDate;
      }

      // Get income and expense data
      const incomeData = await Transaction.findAll({
        where: { ...where, type: 'income' },
        include: [
          {
            model: Farm,
            as: 'farm',
            attributes: ['id', 'name']
          }
        ]
      });

      const expenseData = await Transaction.findAll({
        where: { ...where, type: 'expense' },
        include: [
          {
            model: Farm,
            as: 'farm',
            attributes: ['id', 'name']
          }
        ]
      });

      // Calculate financial metrics
      const totalIncome = incomeData.reduce((sum, transaction) => sum + transaction.amount, 0);
      const totalExpenses = expenseData.reduce((sum, transaction) => sum + transaction.amount, 0);
      const netProfit = totalIncome - totalExpenses;

      // Category breakdown
      const incomeByCategory = incomeData.reduce((breakdown, transaction) => {
        const category = transaction.category;
        if (!breakdown[category]) breakdown[category] = 0;
        breakdown[category] += transaction.amount;
        return breakdown;
      }, {});

      const expenseByCategory = expenseData.reduce((breakdown, transaction) => {
        const category = transaction.category;
        if (!breakdown[category]) breakdown[category] = 0;
        breakdown[category] += transaction.amount;
        return breakdown;
      }, {});

      // Monthly trends
      const monthlyData = {};
      [...incomeData, ...expenseData].forEach(transaction => {
        const month = transaction.date.toISOString().substring(0, 7);
        if (!monthlyData[month]) {
          monthlyData[month] = { income: 0, expenses: 0 };
        }
        if (transaction.type === 'income') {
          monthlyData[month].income += transaction.amount;
        } else {
          monthlyData[month].expenses += transaction.amount;
        }
      });

      return {
        summary: {
          totalIncome,
          totalExpenses,
          netProfit,
          profitMargin: totalIncome > 0 ? (netProfit / totalIncome) * 100 : 0
        },
        incomeByCategory,
        expenseByCategory,
        monthlyTrends: Object.entries(monthlyData).map(([month, data]) => ({
          month,
          income: data.income,
          expenses: data.expenses,
          profit: data.income - data.expenses
        })),
        period: { startDate, endDate },
        generatedAt: new Date()
      };
    } catch (error) {
      throw new Error(`Failed to get financial analytics: ${error.message}`);
    }
  }

  /**
   * Get market analytics
   */
  static async getMarketAnalytics(options = {}) {
    try {
      const { regionId, cropId, startDate, endDate } = options;
      const where = {};
      
      if (regionId) where.regionId = regionId;
      if (cropId) where.cropId = cropId;
      if (startDate || endDate) {
        where.date = {};
        if (startDate) where.date[Op.gte] = startDate;
        if (endDate) where.date[Op.lte] = endDate;
      }

      // Get market price data
      const priceData = await MarketPrice.findAll({
        where,
        include: [
          {
            model: Crop,
            as: 'crop',
            attributes: ['id', 'name', 'nameAmharic', 'nameOromo']
          }
        ]
      });

      // Get product listings
      const listings = await ProductListing.findAll({
        where: {
          status: 'active',
          ...(startDate || endDate ? {
            createdAt: {
              ...(startDate ? { [Op.gte]: startDate } : {}),
              ...(endDate ? { [Op.lte]: endDate } : {})
            }
          } : {})
        },
        include: [
          {
            model: Crop,
            as: 'crop',
            attributes: ['id', 'name', 'nameAmharic', 'nameOromo']
          }
        ]
      });

      // Calculate market metrics
      const priceByCrop = priceData.reduce((breakdown, price) => {
        const cropName = price.crop.name;
        if (!breakdown[cropName]) {
          breakdown[cropName] = {
            prices: [],
            avgPrice: 0,
            minPrice: 0,
            maxPrice: 0
          };
        }
        breakdown[cropName].prices.push(price.pricePerUnit);
        return breakdown;
      }, {});

      // Calculate averages, min, max for each crop
      Object.keys(priceByCrop).forEach(cropName => {
        const prices = priceByCrop[cropName].prices;
        priceByCrop[cropName].avgPrice = prices.reduce((sum, price) => sum + price, 0) / prices.length;
        priceByCrop[cropName].minPrice = Math.min(...prices);
        priceByCrop[cropName].maxPrice = Math.max(...prices);
        delete priceByCrop[cropName].prices;
      });

      // Listing statistics
      const listingStats = listings.reduce((stats, listing) => {
        const cropName = listing.crop.name;
        if (!stats[cropName]) {
          stats[cropName] = {
            count: 0,
            totalQuantity: 0,
            avgPrice: 0
          };
        }
        stats[cropName].count++;
        stats[cropName].totalQuantity += listing.availableQuantity;
        return stats;
      }, {});

      return {
        priceAnalytics: priceByCrop,
        listingStatistics: listingStats,
        summary: {
          totalPriceRecords: priceData.length,
          totalListings: listings.length,
          cropsWithPrices: Object.keys(priceByCrop).length,
          cropsWithListings: Object.keys(listingStats).length
        },
        period: { startDate, endDate },
        generatedAt: new Date()
      };
    } catch (error) {
      throw new Error(`Failed to get market analytics: ${error.message}`);
    }
  }

  /**
   * Get weather analytics
   */
  static async getWeatherAnalytics(options = {}) {
    try {
      const { regionId, startDate, endDate } = options;
      const where = {};
      
      if (regionId) where.regionId = regionId;
      if (startDate || endDate) {
        where.date = {};
        if (startDate) where.date[Op.gte] = startDate;
        if (endDate) where.date[Op.lte] = endDate;
      }

      // Get weather data
      const weatherData = await WeatherData.findAll({
        where,
        include: [
          {
            model: Region,
            as: 'region',
            attributes: ['id', 'name', 'nameAmharic', 'nameOromo']
          }
        ]
      });

      if (weatherData.length === 0) {
        return {
          summary: { message: 'No weather data available for the specified period' },
          period: { startDate, endDate },
          generatedAt: new Date()
        };
      }

      // Calculate weather metrics
      const temperatures = weatherData.map(w => w.temperature).filter(t => t !== null);
      const rainfalls = weatherData.map(w => w.rainfall).filter(r => r !== null);
      const humidities = weatherData.map(w => w.humidity).filter(h => h !== null);

      const weatherSummary = {
        averageTemperature: temperatures.length > 0 ? temperatures.reduce((sum, t) => sum + t, 0) / temperatures.length : 0,
        minTemperature: temperatures.length > 0 ? Math.min(...temperatures) : 0,
        maxTemperature: temperatures.length > 0 ? Math.max(...temperatures) : 0,
        totalRainfall: rainfalls.reduce((sum, r) => sum + r, 0),
        averageHumidity: humidities.length > 0 ? humidities.reduce((sum, h) => sum + h, 0) / humidities.length : 0,
        recordCount: weatherData.length
      };

      // Weather condition distribution
      const conditionDistribution = weatherData.reduce((dist, weather) => {
        const condition = weather.weatherCondition || 'unknown';
        dist[condition] = (dist[condition] || 0) + 1;
        return dist;
      }, {});

      // Monthly weather trends
      const monthlyWeather = {};
      weatherData.forEach(weather => {
        const month = weather.date.toISOString().substring(0, 7);
        if (!monthlyWeather[month]) {
          monthlyWeather[month] = {
            temperatures: [],
            rainfalls: [],
            humidities: []
          };
        }
        if (weather.temperature !== null) monthlyWeather[month].temperatures.push(weather.temperature);
        if (weather.rainfall !== null) monthlyWeather[month].rainfalls.push(weather.rainfall);
        if (weather.humidity !== null) monthlyWeather[month].humidities.push(weather.humidity);
      });

      // Calculate monthly averages
      const monthlyTrends = Object.entries(monthlyWeather).map(([month, data]) => ({
        month,
        avgTemperature: data.temperatures.length > 0 ? data.temperatures.reduce((sum, t) => sum + t, 0) / data.temperatures.length : 0,
        totalRainfall: data.rainfalls.reduce((sum, r) => sum + r, 0),
        avgHumidity: data.humidities.length > 0 ? data.humidities.reduce((sum, h) => sum + h, 0) / data.humidities.length : 0
      }));

      return {
        summary: weatherSummary,
        conditionDistribution,
        monthlyTrends,
        period: { startDate, endDate },
        generatedAt: new Date()
      };
    } catch (error) {
      throw new Error(`Failed to get weather analytics: ${error.message}`);
    }
  }

  /**
   * Get livestock analytics
   */
  static async getLivestockAnalytics(userId, options = {}) {
    try {
      const { farmId, startDate, endDate } = options;
      const where = { ownerId: userId };
      
      if (farmId) where.id = farmId;

      // Get farms with livestock
      const farms = await Farm.findAll({
        where,
        include: [
          {
            model: Livestock,
            as: 'livestock',
            where: {
              ...(startDate || endDate ? {
                acquisitionDate: {
                  ...(startDate ? { [Op.gte]: startDate } : {}),
                  ...(endDate ? { [Op.lte]: endDate } : {})
                }
              } : {})
            }
          }
        ]
      });

      // Calculate livestock metrics
      const livestockData = farms.map(farm => {
        const totalLivestock = farm.livestock.length;
        const healthyCount = farm.livestock.filter(l => l.healthStatus === 'healthy').length;
        const sickCount = farm.livestock.filter(l => l.healthStatus === 'sick').length;
        const pregnantCount = farm.livestock.filter(l => l.healthStatus === 'pregnant').length;

        const speciesBreakdown = farm.livestock.reduce((breakdown, animal) => {
          const species = animal.species;
          if (!breakdown[species]) {
            breakdown[species] = {
              count: 0,
              healthy: 0,
              sick: 0,
              pregnant: 0
            };
          }
          breakdown[species].count++;
          if (animal.healthStatus === 'healthy') breakdown[species].healthy++;
          if (animal.healthStatus === 'sick') breakdown[species].sick++;
          if (animal.healthStatus === 'pregnant') breakdown[species].pregnant++;
          return breakdown;
        }, {});

        return {
          farmId: farm.id,
          farmName: farm.name,
          totalLivestock,
          healthyCount,
          sickCount,
          pregnantCount,
          healthRate: totalLivestock > 0 ? (healthyCount / totalLivestock) * 100 : 0,
          speciesBreakdown
        };
      });

      return {
        farms: livestockData,
        summary: {
          totalFarms: farms.length,
          totalLivestock: livestockData.reduce((sum, farm) => sum + farm.totalLivestock, 0),
          totalHealthy: livestockData.reduce((sum, farm) => sum + farm.healthyCount, 0),
          totalSick: livestockData.reduce((sum, farm) => sum + farm.sickCount, 0),
          overallHealthRate: livestockData.reduce((sum, farm) => sum + farm.healthRate, 0) / farms.length
        },
        period: { startDate, endDate },
        generatedAt: new Date()
      };
    } catch (error) {
      throw new Error(`Failed to get livestock analytics: ${error.message}`);
    }
  }

  /**
   * Get comprehensive dashboard data
   */
  static async getDashboardData(userId, options = {}) {
    try {
      const { farmId, startDate, endDate } = options;

      // Get all analytics in parallel
      const [
        productivityAnalytics,
        financialAnalytics,
        livestockAnalytics
      ] = await Promise.all([
        this.getFarmProductivityAnalytics(userId, { farmId, startDate, endDate }),
        this.getFinancialAnalytics(userId, { farmId, startDate, endDate }),
        this.getLivestockAnalytics(userId, { farmId, startDate, endDate })
      ]);

      // Get market and weather analytics (not user-specific)
      const [marketAnalytics, weatherAnalytics] = await Promise.all([
        this.getMarketAnalytics({ startDate, endDate }),
        this.getWeatherAnalytics({ startDate, endDate })
      ]);

      return {
        productivity: productivityAnalytics,
        financial: financialAnalytics,
        livestock: livestockAnalytics,
        market: marketAnalytics,
        weather: weatherAnalytics,
        period: { startDate, endDate },
        generatedAt: new Date()
      };
    } catch (error) {
      throw new Error(`Failed to get dashboard data: ${error.message}`);
    }
  }

  /**
   * Get regional analytics (for government/admin users)
   */
  static async getRegionalAnalytics(options = {}) {
    try {
      const { regionId, startDate, endDate } = options;

      // Get regional data
      const region = await Region.findByPk(regionId, {
        include: [
          {
            model: Farm,
            as: 'farms',
            include: [
              {
                model: User,
                as: 'owner',
                attributes: ['id', 'username', 'email']
              }
            ]
          }
        ]
      });

      if (!region) {
        throw new Error('Region not found');
      }

      // Calculate regional metrics
      const totalFarms = region.farms.length;
      const totalFarmers = new Set(region.farms.map(farm => farm.ownerId)).size;
      const totalArea = region.farms.reduce((sum, farm) => sum + (farm.size || 0), 0);

      // Get regional market data
      const marketData = await MarketPrice.findAll({
        where: {
          regionId,
          ...(startDate || endDate ? {
            date: {
              ...(startDate ? { [Op.gte]: startDate } : {}),
              ...(endDate ? { [Op.lte]: endDate } : {})
            }
          } : {})
        },
        include: [
          {
            model: Crop,
            as: 'crop',
            attributes: ['id', 'name', 'nameAmharic', 'nameOromo']
          }
        ]
      });

      // Get regional weather data
      const weatherData = await WeatherData.findAll({
        where: {
          regionId,
          ...(startDate || endDate ? {
            date: {
              ...(startDate ? { [Op.gte]: startDate } : {}),
              ...(endDate ? { [Op.lte]: endDate } : {})
            }
          } : {})
        }
      });

      return {
        region: {
          id: region.id,
          name: region.name,
          nameAmharic: region.nameAmharic,
          nameOromo: region.nameOromo
        },
        summary: {
          totalFarms,
          totalFarmers,
          totalArea,
          averageFarmSize: totalFarms > 0 ? totalArea / totalFarms : 0
        },
        marketData: marketData.length,
        weatherData: weatherData.length,
        period: { startDate, endDate },
        generatedAt: new Date()
      };
    } catch (error) {
      throw new Error(`Failed to get regional analytics: ${error.message}`);
    }
  }
}

module.exports = AnalyticsService;

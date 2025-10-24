const { Pond, FishStock, WaterQuality, FeedingLog, Farm } = require('../models');
const { Op } = require('sequelize');

class FisheriesService {
  // Pond Management
  async createPond(farmId, pondData) {
    try {
      const pond = await Pond.create({
        farmId,
        ...pondData
      });
      return pond;
    } catch (error) {
      throw new Error(`Failed to create pond: ${error.message}`);
    }
  }

  async getPondsByFarm(farmId, options = {}) {
    try {
      const { page = 1, limit = 10, status } = options;
      const offset = (page - 1) * limit;
      
      const whereClause = { farmId };
      if (status) {
        whereClause.status = status;
      }

      const ponds = await Pond.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: FishStock,
            as: 'fishStocks',
            required: false
          }
        ],
        limit: parseInt(limit),
        offset,
        order: [['createdAt', 'DESC']]
      });

      return {
        ponds: ponds.rows,
        total: ponds.count,
        page: parseInt(page),
        totalPages: Math.ceil(ponds.count / limit)
      };
    } catch (error) {
      throw new Error(`Failed to get ponds: ${error.message}`);
    }
  }

  async getPondById(pondId) {
    try {
      const pond = await Pond.findByPk(pondId, {
        include: [
          {
            model: FishStock,
            as: 'fishStocks',
            include: ['feedingLogs']
          },
          {
            model: WaterQuality,
            as: 'waterQuality',
            limit: 10,
            order: [['measurementDate', 'DESC']]
          }
        ]
      });

      if (!pond) {
        throw new Error('Pond not found');
      }

      return pond;
    } catch (error) {
      throw new Error(`Failed to get pond: ${error.message}`);
    }
  }

  async updatePond(pondId, updateData) {
    try {
      const pond = await Pond.findByPk(pondId);
      if (!pond) {
        throw new Error('Pond not found');
      }

      await pond.update(updateData);
      return pond;
    } catch (error) {
      throw new Error(`Failed to update pond: ${error.message}`);
    }
  }

  async deletePond(pondId) {
    try {
      const pond = await Pond.findByPk(pondId);
      if (!pond) {
        throw new Error('Pond not found');
      }

      await pond.destroy();
      return { message: 'Pond deleted successfully' };
    } catch (error) {
      throw new Error(`Failed to delete pond: ${error.message}`);
    }
  }

  // Fish Stock Management
  async createFishStock(pondId, stockData) {
    try {
      const fishStock = await FishStock.create({
        pondId,
        ...stockData
      });
      return fishStock;
    } catch (error) {
      throw new Error(`Failed to create fish stock: ${error.message}`);
    }
  }

  async getFishStocksByPond(pondId, options = {}) {
    try {
      const { page = 1, limit = 10, healthStatus } = options;
      const offset = (page - 1) * limit;
      
      const whereClause = { pondId };
      if (healthStatus) {
        whereClause.healthStatus = healthStatus;
      }

      const fishStocks = await FishStock.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: Pond,
            as: 'pond',
            attributes: ['name', 'pondType']
          }
        ],
        limit: parseInt(limit),
        offset,
        order: [['stockDate', 'DESC']]
      });

      return {
        fishStocks: fishStocks.rows,
        total: fishStocks.count,
        page: parseInt(page),
        totalPages: Math.ceil(fishStocks.count / limit)
      };
    } catch (error) {
      throw new Error(`Failed to get fish stocks: ${error.message}`);
    }
  }

  async updateFishStock(stockId, updateData) {
    try {
      const fishStock = await FishStock.findByPk(stockId);
      if (!fishStock) {
        throw new Error('Fish stock not found');
      }

      await fishStock.update(updateData);
      return fishStock;
    } catch (error) {
      throw new Error(`Failed to update fish stock: ${error.message}`);
    }
  }

  // Water Quality Management
  async recordWaterQuality(pondId, qualityData) {
    try {
      const waterQuality = await WaterQuality.create({
        pondId,
        ...qualityData
      });

      // Generate recommendations based on water quality
      const recommendations = this.generateWaterQualityRecommendations(qualityData);
      await waterQuality.update({ recommendations });

      return waterQuality;
    } catch (error) {
      throw new Error(`Failed to record water quality: ${error.message}`);
    }
  }

  async getWaterQualityHistory(pondId, options = {}) {
    try {
      const { page = 1, limit = 20, startDate, endDate } = options;
      const offset = (page - 1) * limit;
      
      const whereClause = { pondId };
      if (startDate && endDate) {
        whereClause.measurementDate = {
          [Op.between]: [startDate, endDate]
        };
      }

      const waterQuality = await WaterQuality.findAndCountAll({
        where: whereClause,
        limit: parseInt(limit),
        offset,
        order: [['measurementDate', 'DESC']]
      });

      return {
        waterQuality: waterQuality.rows,
        total: waterQuality.count,
        page: parseInt(page),
        totalPages: Math.ceil(waterQuality.count / limit)
      };
    } catch (error) {
      throw new Error(`Failed to get water quality history: ${error.message}`);
    }
  }

  // Feeding Management
  async recordFeeding(pondId, feedingData) {
    try {
      const feedingLog = await FeedingLog.create({
        pondId,
        ...feedingData
      });
      return feedingLog;
    } catch (error) {
      throw new Error(`Failed to record feeding: ${error.message}`);
    }
  }

  async getFeedingHistory(pondId, options = {}) {
    try {
      const { page = 1, limit = 20, startDate, endDate } = options;
      const offset = (page - 1) * limit;
      
      const whereClause = { pondId };
      if (startDate && endDate) {
        whereClause.feedingDate = {
          [Op.between]: [startDate, endDate]
        };
      }

      const feedingLogs = await FeedingLog.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: FishStock,
            as: 'fishStock',
            attributes: ['fishSpecies', 'currentQuantity']
          }
        ],
        limit: parseInt(limit),
        offset,
        order: [['feedingDate', 'DESC']]
      });

      return {
        feedingLogs: feedingLogs.rows,
        total: feedingLogs.count,
        page: parseInt(page),
        totalPages: Math.ceil(feedingLogs.count / limit)
      };
    } catch (error) {
      throw new Error(`Failed to get feeding history: ${error.message}`);
    }
  }

  // Analytics and Insights
  async getFisheriesAnalytics(farmId) {
    try {
      const ponds = await Pond.findAll({
        where: { farmId },
        include: [
          {
            model: FishStock,
            as: 'fishStocks'
          },
          {
            model: WaterQuality,
            as: 'waterQuality',
            limit: 1,
            order: [['measurementDate', 'DESC']]
          }
        ]
      });

      const analytics = {
        totalPonds: ponds.length,
        activePonds: ponds.filter(p => p.status === 'active').length,
        totalFishStocks: 0,
        totalFishQuantity: 0,
        averageWaterQuality: 'good',
        recentAlerts: [],
        productivityMetrics: {}
      };

      ponds.forEach(pond => {
        analytics.totalFishStocks += pond.fishStocks.length;
        pond.fishStocks.forEach(stock => {
          analytics.totalFishQuantity += stock.currentQuantity || 0;
        });
      });

      return analytics;
    } catch (error) {
      throw new Error(`Failed to get fisheries analytics: ${error.message}`);
    }
  }

  async getHarvestPredictions(pondId) {
    try {
      const fishStocks = await FishStock.findAll({
        where: { pondId },
        order: [['stockDate', 'ASC']]
      });

      const predictions = fishStocks.map(stock => {
        const daysSinceStocking = Math.floor((new Date() - new Date(stock.stockDate)) / (1000 * 60 * 60 * 24));
        const expectedHarvestDate = new Date(stock.stockDate);
        expectedHarvestDate.setDate(expectedHarvestDate.getDate() + (stock.expectedHarvestDate ? 
          Math.floor((new Date(stock.expectedHarvestDate) - new Date(stock.stockDate)) / (1000 * 60 * 60 * 24)) : 120));

        return {
          fishSpecies: stock.fishSpecies,
          currentQuantity: stock.currentQuantity,
          averageWeight: stock.averageWeight,
          daysSinceStocking,
          expectedHarvestDate,
          estimatedYield: stock.currentQuantity * (stock.averageWeight || 0.5),
          readinessScore: Math.min(100, (daysSinceStocking / 120) * 100)
        };
      });

      return predictions;
    } catch (error) {
      throw new Error(`Failed to get harvest predictions: ${error.message}`);
    }
  }

  // Helper Methods
  generateWaterQualityRecommendations(qualityData) {
    const recommendations = [];
    
    if (qualityData.ph && (qualityData.ph < 6.5 || qualityData.ph > 8.5)) {
      recommendations.push('pH level is outside optimal range (6.5-8.5). Consider pH adjustment.');
    }
    
    if (qualityData.dissolvedOxygen && qualityData.dissolvedOxygen < 5) {
      recommendations.push('Low dissolved oxygen levels. Increase aeration or reduce feeding.');
    }
    
    if (qualityData.ammonia && qualityData.ammonia > 0.5) {
      recommendations.push('High ammonia levels detected. Check filtration system and reduce feeding.');
    }
    
    if (qualityData.temperature && (qualityData.temperature < 20 || qualityData.temperature > 30)) {
      recommendations.push('Water temperature outside optimal range for most fish species.');
    }

    return recommendations.join(' ');
  }

  async getFeedingRecommendations(pondId) {
    try {
      const recentFeeding = await FeedingLog.findOne({
        where: { pondId },
        order: [['feedingDate', 'DESC']]
      });

      const fishStocks = await FishStock.findAll({
        where: { pondId }
      });

      const totalFish = fishStocks.reduce((sum, stock) => sum + (stock.currentQuantity || 0), 0);
      const averageWeight = fishStocks.reduce((sum, stock) => sum + (stock.averageWeight || 0.5), 0) / fishStocks.length;

      const recommendations = {
        recommendedFeedAmount: totalFish * averageWeight * 0.03, // 3% of body weight
        feedingFrequency: 2, // times per day
        feedType: 'high_protein_pellets',
        feedingTime: ['08:00', '16:00'],
        notes: 'Adjust feeding based on water temperature and fish activity'
      };

      return recommendations;
    } catch (error) {
      throw new Error(`Failed to get feeding recommendations: ${error.message}`);
    }
  }
}

module.exports = new FisheriesService();

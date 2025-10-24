const { Crop, CropCycle, Farm, User } = require('../models');
const { Op } = require('sequelize');

class CropService {
  /**
   * Get all crops with filtering and pagination
   */
  static async getCrops(options = {}) {
    try {
      const {
        page = 1,
        limit = 10,
        sortBy = 'name',
        sortOrder = 'ASC',
        search,
        category,
        season,
        isActive = true
      } = options;

      const offset = (page - 1) * limit;
      const where = { isActive };

      // Add search filter
      if (search) {
        where[Op.or] = [
          { name: { [Op.iLike]: `%${search}%` } },
          { scientificName: { [Op.iLike]: `%${search}%` } },
          { localName: { [Op.iLike]: `%${search}%` } }
        ];
      }

      // Add category filter
      if (category) {
        where.category = category;
      }

      // Add season filter
      if (season) {
        where.season = season;
      }

      const { count, rows } = await Crop.findAndCountAll({
        where,
        order: [[sortBy, sortOrder]],
        limit: parseInt(limit),
        offset: parseInt(offset)
      });

      return {
        crops: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(count / limit)
        }
      };
    } catch (error) {
      throw new Error(`Failed to get crops: ${error.message}`);
    }
  }

  /**
   * Get crop by ID
   */
  static async getCropById(cropId) {
    try {
      const crop = await Crop.findByPk(cropId);

      if (!crop) {
        throw new Error('Crop not found');
      }

      return crop;
    } catch (error) {
      throw new Error(`Failed to get crop: ${error.message}`);
    }
  }

  /**
   * Create a new crop cycle
   */
  static async createCropCycle(cropCycleData, userId) {
    try {
      // Verify farm ownership
      const farm = await Farm.findByPk(cropCycleData.farmId);
      if (!farm || farm.ownerId !== userId) {
        throw new Error('Farm not found or access denied');
      }

      // Verify crop exists
      const crop = await Crop.findByPk(cropCycleData.cropId);
      if (!crop) {
        throw new Error('Crop not found');
      }

      const cropCycle = await CropCycle.create({
        ...cropCycleData,
        status: 'planned'
      });

      // Load crop cycle with associations
      const cropCycleWithAssociations = await CropCycle.findByPk(cropCycle.id, {
        include: [
          {
            model: Farm,
            as: 'farm',
            attributes: ['id', 'name', 'size', 'sizeUnit']
          },
          {
            model: Crop,
            as: 'crop',
            attributes: ['id', 'name', 'scientificName', 'localName', 'category']
          }
        ]
      });

      return cropCycleWithAssociations;
    } catch (error) {
      throw new Error(`Crop cycle creation failed: ${error.message}`);
    }
  }

  /**
   * Get crop cycles by farm
   */
  static async getCropCyclesByFarm(farmId, userId, options = {}) {
    try {
      // Verify farm ownership
      const farm = await Farm.findByPk(farmId);
      if (!farm || farm.ownerId !== userId) {
        throw new Error('Farm not found or access denied');
      }

      const {
        page = 1,
        limit = 10,
        sortBy = 'createdAt',
        sortOrder = 'DESC',
        status,
        season,
        year
      } = options;

      const offset = (page - 1) * limit;
      const where = { farmId };

      // Add status filter
      if (status) {
        where.status = status;
      }

      // Add season filter
      if (season) {
        where.season = season;
      }

      // Add year filter
      if (year) {
        where.year = year;
      }

      const { count, rows } = await CropCycle.findAndCountAll({
        where,
        include: [{
          model: Crop,
          as: 'crop',
          attributes: ['id', 'name', 'scientificName', 'localName', 'category']
        }],
        order: [[sortBy, sortOrder]],
        limit: parseInt(limit),
        offset: parseInt(offset)
      });

      return {
        cropCycles: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(count / limit)
        }
      };
    } catch (error) {
      throw new Error(`Failed to get crop cycles: ${error.message}`);
    }
  }

  /**
   * Get crop cycle by ID
   */
  static async getCropCycleById(cropCycleId, userId) {
    try {
      const cropCycle = await CropCycle.findByPk(cropCycleId, {
        include: [
          {
            model: Farm,
            as: 'farm',
            attributes: ['id', 'name', 'ownerId']
          },
          {
            model: Crop,
            as: 'crop',
            attributes: ['id', 'name', 'scientificName', 'localName', 'category']
          }
        ]
      });

      if (!cropCycle) {
        throw new Error('Crop cycle not found');
      }

      // Check farm ownership
      if (cropCycle.farm.ownerId !== userId) {
        throw new Error('Access denied');
      }

      return cropCycle;
    } catch (error) {
      throw new Error(`Failed to get crop cycle: ${error.message}`);
    }
  }

  /**
   * Update crop cycle
   */
  static async updateCropCycle(cropCycleId, updateData, userId) {
    try {
      const cropCycle = await CropCycle.findByPk(cropCycleId, {
        include: [{
          model: Farm,
          as: 'farm',
          attributes: ['ownerId']
        }]
      });

      if (!cropCycle) {
        throw new Error('Crop cycle not found');
      }

      // Check farm ownership
      if (cropCycle.farm.ownerId !== userId) {
        throw new Error('Access denied');
      }

      await cropCycle.update(updateData);

      // Return updated crop cycle with associations
      return await this.getCropCycleById(cropCycleId, userId);
    } catch (error) {
      throw new Error(`Crop cycle update failed: ${error.message}`);
    }
  }

  /**
   * Delete crop cycle
   */
  static async deleteCropCycle(cropCycleId, userId) {
    try {
      const cropCycle = await CropCycle.findByPk(cropCycleId, {
        include: [{
          model: Farm,
          as: 'farm',
          attributes: ['ownerId']
        }]
      });

      if (!cropCycle) {
        throw new Error('Crop cycle not found');
      }

      // Check farm ownership
      if (cropCycle.farm.ownerId !== userId) {
        throw new Error('Access denied');
      }

      // Only allow deletion of planned crop cycles
      if (cropCycle.status !== 'planned') {
        throw new Error('Cannot delete crop cycle that has already started');
      }

      await cropCycle.destroy();

      return { message: 'Crop cycle deleted successfully' };
    } catch (error) {
      throw new Error(`Crop cycle deletion failed: ${error.message}`);
    }
  }

  /**
   * Get crop recommendations based on farm conditions
   */
  static async getCropRecommendations(farmId, userId) {
    try {
      const farm = await Farm.findByPk(farmId);

      if (!farm || farm.ownerId !== userId) {
        throw new Error('Farm not found or access denied');
      }

      // Find crops suitable for the farm's conditions
      const where = {
        isActive: true
      };

      // Filter by soil type if available
      if (farm.soilType) {
        where.soilType = farm.soilType;
      }

      // Filter by altitude range if available
      if (farm.altitude) {
        where[Op.and] = [
          { altitudeMin: { [Op.lte]: farm.altitude } },
          { altitudeMax: { [Op.gte]: farm.altitude } }
        ];
      }

      const recommendedCrops = await Crop.findAll({
        where,
        order: [['yieldPerHectare', 'DESC']],
        limit: 20
      });

      // Get current season
      const currentMonth = new Date().getMonth() + 1;
      let currentSeason = 'meher'; // Default to meher season
      
      if (currentMonth >= 2 && currentMonth <= 5) {
        currentSeason = 'belg';
      }

      // Filter crops by current season
      const seasonalCrops = recommendedCrops.filter(crop => 
        crop.season === currentSeason || crop.season === 'year_round'
      );

      return {
        farm: {
          id: farm.id,
          name: farm.name,
          soilType: farm.soilType,
          altitude: farm.altitude
        },
        currentSeason,
        recommendedCrops: seasonalCrops,
        allRecommendedCrops: recommendedCrops
      };
    } catch (error) {
      throw new Error(`Failed to get crop recommendations: ${error.message}`);
    }
  }

  /**
   * Get crop cycle statistics
   */
  static async getCropCycleStatistics(farmId, userId) {
    try {
      const farm = await Farm.findByPk(farmId);

      if (!farm || farm.ownerId !== userId) {
        throw new Error('Farm not found or access denied');
      }

      // Get crop cycle statistics by status
      const statusStats = await CropCycle.findAll({
        where: { farmId },
        attributes: [
          'status',
          [CropCycle.sequelize.fn('COUNT', CropCycle.sequelize.col('id')), 'count']
        ],
        group: ['status']
      });

      // Get crop cycle statistics by season
      const seasonStats = await CropCycle.findAll({
        where: { farmId },
        attributes: [
          'season',
          [CropCycle.sequelize.fn('COUNT', CropCycle.sequelize.col('id')), 'count']
        ],
        group: ['season']
      });

      // Get yield statistics
      const yieldStats = await CropCycle.findAll({
        where: { 
          farmId,
          actualYield: { [Op.gt]: 0 }
        },
        include: [{
          model: Crop,
          as: 'crop',
          attributes: ['name']
        }],
        attributes: [
          'cropId',
          [CropCycle.sequelize.fn('AVG', CropCycle.sequelize.col('yieldPerHectare')), 'avgYield'],
          [CropCycle.sequelize.fn('SUM', CropCycle.sequelize.col('actualYield')), 'totalYield'],
          [CropCycle.sequelize.fn('COUNT', CropCycle.sequelize.col('id')), 'count']
        ],
        group: ['cropId', 'Crop.id', 'Crop.name']
      });

      // Get financial statistics
      const financialStats = await CropCycle.findAll({
        where: { farmId },
        attributes: [
          [CropCycle.sequelize.fn('SUM', CropCycle.sequelize.col('seedCost')), 'totalSeedCost'],
          [CropCycle.sequelize.fn('SUM', CropCycle.sequelize.col('fertilizerCost')), 'totalFertilizerCost'],
          [CropCycle.sequelize.fn('SUM', CropCycle.sequelize.col('pesticideCost')), 'totalPesticideCost'],
          [CropCycle.sequelize.fn('SUM', CropCycle.sequelize.col('laborCost')), 'totalLaborCost'],
          [CropCycle.sequelize.fn('SUM', CropCycle.sequelize.col('totalRevenue')), 'totalRevenue'],
          [CropCycle.sequelize.fn('SUM', CropCycle.sequelize.col('profit')), 'totalProfit']
        ]
      });

      return {
        farm: {
          id: farm.id,
          name: farm.name
        },
        statusStats,
        seasonStats,
        yieldStats,
        financialStats: financialStats[0] || {}
      };
    } catch (error) {
      throw new Error(`Failed to get crop cycle statistics: ${error.message}`);
    }
  }

  /**
   * Get crop cycle timeline
   */
  static async getCropCycleTimeline(farmId, userId) {
    try {
      const farm = await Farm.findByPk(farmId);

      if (!farm || farm.ownerId !== userId) {
        throw new Error('Farm not found or access denied');
      }

      const cropCycles = await CropCycle.findAll({
        where: { farmId },
        include: [{
          model: Crop,
          as: 'crop',
          attributes: ['name', 'localName']
        }],
        order: [['plantingDate', 'ASC']]
      });

      // Group by year and season
      const timeline = {};
      cropCycles.forEach(cycle => {
        const year = cycle.year;
        const season = cycle.season;
        
        if (!timeline[year]) {
          timeline[year] = {};
        }
        
        if (!timeline[year][season]) {
          timeline[year][season] = [];
        }
        
        timeline[year][season].push(cycle);
      });

      return {
        farm: {
          id: farm.id,
          name: farm.name
        },
        timeline
      };
    } catch (error) {
      throw new Error(`Failed to get crop cycle timeline: ${error.message}`);
    }
  }
}

module.exports = CropService;

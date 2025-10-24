const { Farm, User, Kebele, CropCycle, Crop, Livestock } = require('../models');
const { Op } = require('sequelize');

class FarmService {
  /**
   * Create a new farm
   */
  static async createFarm(farmData, ownerId) {
    try {
      const farm = await Farm.create({
        ...farmData,
        ownerId
      });

      // Load farm with associations
      const farmWithAssociations = await Farm.findByPk(farm.id, {
        include: [
          {
            model: User,
            as: 'owner',
            attributes: ['id', 'firstName', 'lastName', 'email', 'phone']
          },
          {
            model: Kebele,
            as: 'kebele',
            attributes: ['id', 'name', 'nameAmharic', 'nameOromo']
          }
        ]
      });

      return farmWithAssociations;
    } catch (error) {
      throw new Error(`Farm creation failed: ${error.message}`);
    }
  }

  /**
   * Get farm by ID
   */
  static async getFarmById(farmId, userId) {
    try {
      const farm = await Farm.findByPk(farmId, {
        include: [
          {
            model: User,
            as: 'owner',
            attributes: ['id', 'firstName', 'lastName', 'email', 'phone']
          },
          {
            model: Kebele,
            as: 'kebele',
            attributes: ['id', 'name', 'nameAmharic', 'nameOromo']
          },
          {
            model: CropCycle,
            as: 'cropCycles',
            include: [{
              model: Crop,
              as: 'crop',
              attributes: ['id', 'name', 'scientificName', 'localName', 'category']
            }],
            order: [['createdAt', 'DESC']]
          },
          {
            model: Livestock,
            as: 'livestock',
            order: [['createdAt', 'DESC']]
          }
        ]
      });

      if (!farm) {
        throw new Error('Farm not found');
      }

      // Check ownership or admin access
      if (farm.ownerId !== userId) {
        // In a real app, you'd check if user has admin role here
        throw new Error('Access denied');
      }

      return farm;
    } catch (error) {
      throw new Error(`Failed to get farm: ${error.message}`);
    }
  }

  /**
   * Get farms by owner
   */
  static async getFarmsByOwner(ownerId, options = {}) {
    try {
      const {
        page = 1,
        limit = 10,
        sortBy = 'createdAt',
        sortOrder = 'DESC',
        search,
        soilType,
        isActive
      } = options;

      const offset = (page - 1) * limit;
      const where = { ownerId };

      // Add search filter
      if (search) {
        where[Op.or] = [
          { name: { [Op.iLike]: `%${search}%` } },
          { description: { [Op.iLike]: `%${search}%` } }
        ];
      }

      // Add soil type filter
      if (soilType) {
        where.soilType = soilType;
      }

      // Add active status filter
      if (isActive !== undefined) {
        where.isActive = isActive;
      }

      const { count, rows } = await Farm.findAndCountAll({
        where,
        include: [
          {
            model: Kebele,
            as: 'kebele',
            attributes: ['id', 'name', 'nameAmharic', 'nameOromo']
          }
        ],
        order: [[sortBy, sortOrder]],
        limit: parseInt(limit),
        offset: parseInt(offset)
      });

      return {
        farms: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(count / limit)
        }
      };
    } catch (error) {
      throw new Error(`Failed to get farms: ${error.message}`);
    }
  }

  /**
   * Update farm
   */
  static async updateFarm(farmId, updateData, userId) {
    try {
      const farm = await Farm.findByPk(farmId);

      if (!farm) {
        throw new Error('Farm not found');
      }

      // Check ownership
      if (farm.ownerId !== userId) {
        throw new Error('Access denied');
      }

      await farm.update(updateData);

      // Return updated farm with associations
      return await this.getFarmById(farmId, userId);
    } catch (error) {
      throw new Error(`Farm update failed: ${error.message}`);
    }
  }

  /**
   * Delete farm
   */
  static async deleteFarm(farmId, userId) {
    try {
      const farm = await Farm.findByPk(farmId);

      if (!farm) {
        throw new Error('Farm not found');
      }

      // Check ownership
      if (farm.ownerId !== userId) {
        throw new Error('Access denied');
      }

      // Check if farm has active crop cycles or livestock
      const activeCropCycles = await CropCycle.count({
        where: { farmId, status: { [Op.in]: ['planned', 'planted', 'growing', 'harvesting'] } }
      });

      const activeLivestock = await Livestock.count({
        where: { farmId, isActive: true }
      });

      if (activeCropCycles > 0 || activeLivestock > 0) {
        throw new Error('Cannot delete farm with active crop cycles or livestock');
      }

      await farm.destroy();

      return { message: 'Farm deleted successfully' };
    } catch (error) {
      throw new Error(`Farm deletion failed: ${error.message}`);
    }
  }

  /**
   * Get farm statistics
   */
  static async getFarmStatistics(farmId, userId) {
    try {
      const farm = await Farm.findByPk(farmId);

      if (!farm) {
        throw new Error('Farm not found');
      }

      // Check ownership
      if (farm.ownerId !== userId) {
        throw new Error('Access denied');
      }

      // Get crop cycle statistics
      const cropCycleStats = await CropCycle.findAll({
        where: { farmId },
        attributes: [
          'status',
          [Farm.sequelize.fn('COUNT', Farm.sequelize.col('id')), 'count']
        ],
        group: ['status']
      });

      // Get livestock statistics
      const livestockStats = await Livestock.findAll({
        where: { farmId },
        attributes: [
          'species',
          [Farm.sequelize.fn('COUNT', Farm.sequelize.col('id')), 'count']
        ],
        group: ['species']
      });

      // Get total area by crop
      const cropAreaStats = await CropCycle.findAll({
        where: { farmId },
        include: [{
          model: Crop,
          as: 'crop',
          attributes: ['name']
        }],
        attributes: [
          [Farm.sequelize.fn('SUM', Farm.sequelize.col('areaPlanted')), 'totalArea']
        ],
        group: ['Crop.id', 'Crop.name']
      });

      return {
        farm: {
          id: farm.id,
          name: farm.name,
          size: farm.size,
          sizeUnit: farm.sizeUnit,
          soilType: farm.soilType
        },
        cropCycles: cropCycleStats,
        livestock: livestockStats,
        cropAreas: cropAreaStats
      };
    } catch (error) {
      throw new Error(`Failed to get farm statistics: ${error.message}`);
    }
  }

  /**
   * Get farms by location
   */
  static async getFarmsByLocation(latitude, longitude, radius = 10) {
    try {
      // Simple bounding box search (for production, use PostGIS)
      const latRange = radius / 111; // Approximate km to degrees
      const lngRange = radius / (111 * Math.cos(latitude * Math.PI / 180));

      const farms = await Farm.findAll({
        where: {
          latitude: {
            [Op.between]: [latitude - latRange, latitude + latRange]
          },
          longitude: {
            [Op.between]: [longitude - lngRange, longitude + lngRange]
          },
          isActive: true
        },
        include: [
          {
            model: User,
            as: 'owner',
            attributes: ['id', 'firstName', 'lastName']
          },
          {
            model: Kebele,
            as: 'kebele',
            attributes: ['id', 'name', 'nameAmharic', 'nameOromo']
          }
        ],
        limit: 50
      });

      return farms;
    } catch (error) {
      throw new Error(`Failed to get farms by location: ${error.message}`);
    }
  }

  /**
   * Get farm recommendations based on location and soil type
   */
  static async getFarmRecommendations(farmId, userId) {
    try {
      const farm = await Farm.findByPk(farmId);

      if (!farm) {
        throw new Error('Farm not found');
      }

      // Check ownership
      if (farm.ownerId !== userId) {
        throw new Error('Access denied');
      }

      // Get similar farms in the area
      const similarFarms = await this.getFarmsByLocation(
        farm.latitude,
        farm.longitude,
        5 // 5km radius
      );

      // Get successful crops from similar farms
      const successfulCrops = await CropCycle.findAll({
        where: {
          farmId: {
            [Op.in]: similarFarms.map(f => f.id)
          },
          status: 'completed',
          actualYield: {
            [Op.gt]: 0
          }
        },
        include: [{
          model: Crop,
          as: 'crop',
          attributes: ['id', 'name', 'scientificName', 'localName', 'category']
        }],
        attributes: [
          'cropId',
          [Farm.sequelize.fn('AVG', Farm.sequelize.col('yieldPerHectare')), 'avgYield'],
          [Farm.sequelize.fn('COUNT', Farm.sequelize.col('id')), 'count']
        ],
        group: ['cropId', 'Crop.id', 'Crop.name', 'Crop.scientificName', 'Crop.localName', 'Crop.category'],
        order: [[Farm.sequelize.literal('avgYield'), 'DESC']],
        limit: 10
      });

      return {
        farm: {
          id: farm.id,
          name: farm.name,
          soilType: farm.soilType,
          location: {
            latitude: farm.latitude,
            longitude: farm.longitude
          }
        },
        recommendations: successfulCrops,
        similarFarmsCount: similarFarms.length
      };
    } catch (error) {
      throw new Error(`Failed to get farm recommendations: ${error.message}`);
    }
  }
}

module.exports = FarmService;

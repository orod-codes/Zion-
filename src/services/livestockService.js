const { Livestock, LivestockHealth, Farm, User } = require('../models');
const { Op } = require('sequelize');

class LivestockService {
  /**
   * Create a new livestock record
   */
  static async createLivestock(livestockData, userId) {
    try {
      // Verify farm ownership
      const farm = await Farm.findByPk(livestockData.farmId);
      if (!farm || farm.ownerId !== userId) {
        throw new Error('Farm not found or access denied');
      }

      const livestock = await Livestock.create({
        ...livestockData,
        healthStatus: 'healthy',
        vaccinationStatus: 'never_vaccinated',
        breedingStatus: 'not_ready'
      });

      // Load livestock with associations
      const livestockWithAssociations = await Livestock.findByPk(livestock.id, {
        include: [
          {
            model: Farm,
            as: 'farm',
            attributes: ['id', 'name', 'size', 'sizeUnit']
          }
        ]
      });

      return livestockWithAssociations;
    } catch (error) {
      throw new Error(`Livestock creation failed: ${error.message}`);
    }
  }

  /**
   * Get livestock by farm
   */
  static async getLivestockByFarm(farmId, userId, options = {}) {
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
        species,
        gender,
        healthStatus,
        purpose
      } = options;

      const offset = (page - 1) * limit;
      const where = { farmId };

      // Add filters
      if (species) where.species = species;
      if (gender) where.gender = gender;
      if (healthStatus) where.healthStatus = healthStatus;
      if (purpose) where.purpose = purpose;

      const { count, rows } = await Livestock.findAndCountAll({
        where,
        include: [
          {
            model: Farm,
            as: 'farm',
            attributes: ['id', 'name']
          }
        ],
        order: [[sortBy, sortOrder]],
        limit: parseInt(limit),
        offset: parseInt(offset)
      });

      return {
        livestock: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(count / limit)
        }
      };
    } catch (error) {
      throw new Error(`Failed to get livestock: ${error.message}`);
    }
  }

  /**
   * Get livestock by ID
   */
  static async getLivestockById(livestockId, userId) {
    try {
      const livestock = await Livestock.findByPk(livestockId, {
        include: [
          {
            model: Farm,
            as: 'farm',
            attributes: ['id', 'name', 'ownerId']
          },
          {
            model: LivestockHealth,
            as: 'healthRecords',
            order: [['recordDate', 'DESC']],
            limit: 10
          }
        ]
      });

      if (!livestock) {
        throw new Error('Livestock not found');
      }

      // Check farm ownership
      if (livestock.farm.ownerId !== userId) {
        throw new Error('Access denied');
      }

      return livestock;
    } catch (error) {
      throw new Error(`Failed to get livestock: ${error.message}`);
    }
  }

  /**
   * Update livestock
   */
  static async updateLivestock(livestockId, updateData, userId) {
    try {
      const livestock = await Livestock.findByPk(livestockId, {
        include: [{
          model: Farm,
          as: 'farm',
          attributes: ['ownerId']
        }]
      });

      if (!livestock) {
        throw new Error('Livestock not found');
      }

      // Check farm ownership
      if (livestock.farm.ownerId !== userId) {
        throw new Error('Access denied');
      }

      await livestock.update(updateData);

      // Return updated livestock with associations
      return await this.getLivestockById(livestockId, userId);
    } catch (error) {
      throw new Error(`Livestock update failed: ${error.message}`);
    }
  }

  /**
   * Delete livestock
   */
  static async deleteLivestock(livestockId, userId) {
    try {
      const livestock = await Livestock.findByPk(livestockId, {
        include: [{
          model: Farm,
          as: 'farm',
          attributes: ['ownerId']
        }]
      });

      if (!livestock) {
        throw new Error('Livestock not found');
      }

      // Check farm ownership
      if (livestock.farm.ownerId !== userId) {
        throw new Error('Access denied');
      }

      await livestock.destroy();

      return { message: 'Livestock deleted successfully' };
    } catch (error) {
      throw new Error(`Livestock deletion failed: ${error.message}`);
    }
  }

  /**
   * Add health record
   */
  static async addHealthRecord(livestockId, healthData, userId) {
    try {
      const livestock = await Livestock.findByPk(livestockId, {
        include: [{
          model: Farm,
          as: 'farm',
          attributes: ['ownerId']
        }]
      });

      if (!livestock) {
        throw new Error('Livestock not found');
      }

      // Check farm ownership
      if (livestock.farm.ownerId !== userId) {
        throw new Error('Access denied');
      }

      const healthRecord = await LivestockHealth.create({
        ...healthData,
        livestockId,
        recordDate: healthData.recordDate || new Date()
      });

      // Update livestock health status if provided
      if (healthData.healthStatus) {
        await livestock.update({ healthStatus: healthData.healthStatus });
      }

      return healthRecord;
    } catch (error) {
      throw new Error(`Health record creation failed: ${error.message}`);
    }
  }

  /**
   * Get health records
   */
  static async getHealthRecords(livestockId, userId, options = {}) {
    try {
      const livestock = await Livestock.findByPk(livestockId, {
        include: [{
          model: Farm,
          as: 'farm',
          attributes: ['ownerId']
        }]
      });

      if (!livestock) {
        throw new Error('Livestock not found');
      }

      // Check farm ownership
      if (livestock.farm.ownerId !== userId) {
        throw new Error('Access denied');
      }

      const {
        page = 1,
        limit = 10,
        sortBy = 'recordDate',
        sortOrder = 'DESC',
        startDate,
        endDate
      } = options;

      const offset = (page - 1) * limit;
      const where = { livestockId };

      // Add date filters
      if (startDate || endDate) {
        where.recordDate = {};
        if (startDate) where.recordDate[Op.gte] = startDate;
        if (endDate) where.recordDate[Op.lte] = endDate;
      }

      const { count, rows } = await LivestockHealth.findAndCountAll({
        where,
        order: [[sortBy, sortOrder]],
        limit: parseInt(limit),
        offset: parseInt(offset)
      });

      return {
        healthRecords: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(count / limit)
        }
      };
    } catch (error) {
      throw new Error(`Failed to get health records: ${error.message}`);
    }
  }

  /**
   * Get livestock statistics
   */
  static async getLivestockStatistics(farmId, userId) {
    try {
      const farm = await Farm.findByPk(farmId);

      if (!farm || farm.ownerId !== userId) {
        throw new Error('Farm not found or access denied');
      }

      // Get livestock statistics by species
      const speciesStats = await Livestock.findAll({
        where: { farmId },
        attributes: [
          'species',
          [Livestock.sequelize.fn('COUNT', Livestock.sequelize.col('id')), 'count']
        ],
        group: ['species']
      });

      // Get livestock statistics by health status
      const healthStats = await Livestock.findAll({
        where: { farmId },
        attributes: [
          'healthStatus',
          [Livestock.sequelize.fn('COUNT', Livestock.sequelize.col('id')), 'count']
        ],
        group: ['healthStatus']
      });

      // Get livestock statistics by purpose
      const purposeStats = await Livestock.findAll({
        where: { farmId },
        attributes: [
          'purpose',
          [Livestock.sequelize.fn('COUNT', Livestock.sequelize.col('id')), 'count']
        ],
        group: ['purpose']
      });

      // Get vaccination statistics
      const vaccinationStats = await Livestock.findAll({
        where: { farmId },
        attributes: [
          'vaccinationStatus',
          [Livestock.sequelize.fn('COUNT', Livestock.sequelize.col('id')), 'count']
        ],
        group: ['vaccinationStatus']
      });

      // Get breeding statistics
      const breedingStats = await Livestock.findAll({
        where: { farmId },
        attributes: [
          'breedingStatus',
          [Livestock.sequelize.fn('COUNT', Livestock.sequelize.col('id')), 'count']
        ],
        group: ['breedingStatus']
      });

      // Get total value estimation
      const totalValue = await Livestock.findAll({
        where: { farmId },
        attributes: [
          [Livestock.sequelize.fn('SUM', Livestock.sequelize.col('acquisitionCost')), 'totalValue']
        ]
      });

      return {
        farm: {
          id: farm.id,
          name: farm.name
        },
        speciesStats,
        healthStats,
        purposeStats,
        vaccinationStats,
        breedingStats,
        totalValue: totalValue[0]?.totalValue || 0
      };
    } catch (error) {
      throw new Error(`Failed to get livestock statistics: ${error.message}`);
    }
  }

  /**
   * Get vaccination reminders
   */
  static async getVaccinationReminders(farmId, userId) {
    try {
      const farm = await Farm.findByPk(farmId);

      if (!farm || farm.ownerId !== userId) {
        throw new Error('Farm not found or access denied');
      }

      const today = new Date();
      const nextWeek = new Date(today.getTime() + 7 * 24 * 60 * 60 * 1000);

      const reminders = await Livestock.findAll({
        where: {
          farmId,
          [Op.or]: [
            { vaccinationStatus: 'overdue' },
            { nextVaccinationDate: { [Op.between]: [today, nextWeek] } }
          ]
        },
        attributes: [
          'id', 'species', 'breed', 'identificationNumber',
          'vaccinationStatus', 'lastVaccinationDate', 'nextVaccinationDate'
        ]
      });

      return reminders;
    } catch (error) {
      throw new Error(`Failed to get vaccination reminders: ${error.message}`);
    }
  }

  /**
   * Get breeding reminders
   */
  static async getBreedingReminders(farmId, userId) {
    try {
      const farm = await Farm.findByPk(farmId);

      if (!farm || farm.ownerId !== userId) {
        throw new Error('Farm not found or access denied');
      }

      const today = new Date();
      const nextMonth = new Date(today.getTime() + 30 * 24 * 60 * 60 * 1000);

      const reminders = await Livestock.findAll({
        where: {
          farmId,
          gender: 'female',
          breedingStatus: 'ready',
          [Op.or]: [
            { expectedDeliveryDate: { [Op.between]: [today, nextMonth] } },
            { lastBreedingDate: { [Op.lt]: new Date(today.getTime() - 365 * 24 * 60 * 60 * 1000) } }
          ]
        },
        attributes: [
          'id', 'species', 'breed', 'identificationNumber',
          'breedingStatus', 'lastBreedingDate', 'expectedDeliveryDate'
        ]
      });

      return reminders;
    } catch (error) {
      throw new Error(`Failed to get breeding reminders: ${error.message}`);
    }
  }

  /**
   * Get productivity analysis
   */
  static async getProductivityAnalysis(farmId, userId, options = {}) {
    try {
      const farm = await Farm.findByPk(farmId);

      if (!farm || farm.ownerId !== userId) {
        throw new Error('Farm not found or access denied');
      }

      const { startDate, endDate } = options;
      const where = { farmId };

      if (startDate || endDate) {
        where.createdAt = {};
        if (startDate) where.createdAt[Op.gte] = startDate;
        if (endDate) where.createdAt[Op.lte] = endDate;
      }

      // Get productivity data by species
      const productivityData = await Livestock.findAll({
        where,
        attributes: [
          'species',
          'purpose',
          [Livestock.sequelize.fn('AVG', Livestock.sequelize.col('weight')), 'avgWeight'],
          [Livestock.sequelize.fn('COUNT', Livestock.sequelize.col('id')), 'count']
        ],
        group: ['species', 'purpose']
      });

      // Get health trends
      const healthTrends = await LivestockHealth.findAll({
        where: {
          livestockId: {
            [Op.in]: await Livestock.findAll({
              where: { farmId },
              attributes: ['id']
            }).then(livestock => livestock.map(l => l.id))
          }
        },
        attributes: [
          'healthStatus',
          [Livestock.sequelize.fn('COUNT', Livestock.sequelize.col('id')), 'count']
        ],
        group: ['healthStatus']
      });

      return {
        farm: {
          id: farm.id,
          name: farm.name
        },
        productivityData,
        healthTrends,
        period: {
          startDate,
          endDate
        }
      };
    } catch (error) {
      throw new Error(`Failed to get productivity analysis: ${error.message}`);
    }
  }
}

module.exports = LivestockService;

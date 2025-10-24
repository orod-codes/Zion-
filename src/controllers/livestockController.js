const LivestockService = require('../services/livestockService');

class LivestockController {
  /**
   * Create a new livestock record
   */
  static async createLivestock(req, res) {
    try {
      const livestock = await LivestockService.createLivestock(req.body, req.user.id);
      
      res.status(201).json({
        success: true,
        data: livestock,
        message: 'Livestock created successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'LIVESTOCK_CREATION_FAILED'
      });
    }
  }

  /**
   * Get livestock by farm
   */
  static async getLivestockByFarm(req, res) {
    try {
      const { farmId } = req.params;
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 10,
        sortBy: req.query.sortBy || 'createdAt',
        sortOrder: req.query.sortOrder || 'DESC',
        species: req.query.species,
        gender: req.query.gender,
        healthStatus: req.query.healthStatus,
        purpose: req.query.purpose
      };

      const result = await LivestockService.getLivestockByFarm(farmId, req.user.id, options);
      
      res.json({
        success: true,
        data: result.livestock,
        pagination: result.pagination,
        message: 'Livestock retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') || error.message.includes('access denied') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'LIVESTOCK_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get livestock by ID
   */
  static async getLivestockById(req, res) {
    try {
      const { id } = req.params;
      const livestock = await LivestockService.getLivestockById(id, req.user.id);
      
      res.json({
        success: true,
        data: livestock,
        message: 'Livestock retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Access denied') ? 403 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'LIVESTOCK_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Update livestock
   */
  static async updateLivestock(req, res) {
    try {
      const { id } = req.params;
      const livestock = await LivestockService.updateLivestock(id, req.body, req.user.id);
      
      res.json({
        success: true,
        data: livestock,
        message: 'Livestock updated successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Access denied') ? 403 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'LIVESTOCK_UPDATE_FAILED'
      });
    }
  }

  /**
   * Delete livestock
   */
  static async deleteLivestock(req, res) {
    try {
      const { id } = req.params;
      const result = await LivestockService.deleteLivestock(id, req.user.id);
      
      res.json({
        success: true,
        data: result,
        message: 'Livestock deleted successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Access denied') ? 403 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'LIVESTOCK_DELETION_FAILED'
      });
    }
  }

  /**
   * Add health record
   */
  static async addHealthRecord(req, res) {
    try {
      const { livestockId } = req.params;
      const healthRecord = await LivestockService.addHealthRecord(livestockId, req.body, req.user.id);
      
      res.status(201).json({
        success: true,
        data: healthRecord,
        message: 'Health record added successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Access denied') ? 403 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'HEALTH_RECORD_CREATION_FAILED'
      });
    }
  }

  /**
   * Get health records
   */
  static async getHealthRecords(req, res) {
    try {
      const { livestockId } = req.params;
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 10,
        sortBy: req.query.sortBy || 'recordDate',
        sortOrder: req.query.sortOrder || 'DESC',
        startDate: req.query.startDate,
        endDate: req.query.endDate
      };

      const result = await LivestockService.getHealthRecords(livestockId, req.user.id, options);
      
      res.json({
        success: true,
        data: result.healthRecords,
        pagination: result.pagination,
        message: 'Health records retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Access denied') ? 403 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'HEALTH_RECORDS_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get livestock statistics
   */
  static async getLivestockStatistics(req, res) {
    try {
      const { farmId } = req.params;
      const statistics = await LivestockService.getLivestockStatistics(farmId, req.user.id);
      
      res.json({
        success: true,
        data: statistics,
        message: 'Livestock statistics retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') || error.message.includes('access denied') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'LIVESTOCK_STATISTICS_FAILED'
      });
    }
  }

  /**
   * Get vaccination reminders
   */
  static async getVaccinationReminders(req, res) {
    try {
      const { farmId } = req.params;
      const reminders = await LivestockService.getVaccinationReminders(farmId, req.user.id);
      
      res.json({
        success: true,
        data: reminders,
        message: 'Vaccination reminders retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') || error.message.includes('access denied') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'VACCINATION_REMINDERS_FAILED'
      });
    }
  }

  /**
   * Get breeding reminders
   */
  static async getBreedingReminders(req, res) {
    try {
      const { farmId } = req.params;
      const reminders = await LivestockService.getBreedingReminders(farmId, req.user.id);
      
      res.json({
        success: true,
        data: reminders,
        message: 'Breeding reminders retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') || error.message.includes('access denied') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'BREEDING_REMINDERS_FAILED'
      });
    }
  }

  /**
   * Get productivity analysis
   */
  static async getProductivityAnalysis(req, res) {
    try {
      const { farmId } = req.params;
      const options = {
        startDate: req.query.startDate,
        endDate: req.query.endDate
      };

      const analysis = await LivestockService.getProductivityAnalysis(farmId, req.user.id, options);
      
      res.json({
        success: true,
        data: analysis,
        message: 'Productivity analysis retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') || error.message.includes('access denied') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'PRODUCTIVITY_ANALYSIS_FAILED'
      });
    }
  }
}

module.exports = LivestockController;

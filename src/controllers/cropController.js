const CropService = require('../services/cropService');

class CropController {
  /**
   * Get all crops
   */
  static async getCrops(req, res) {
    try {
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 10,
        sortBy: req.query.sortBy || 'name',
        sortOrder: req.query.sortOrder || 'ASC',
        search: req.query.search,
        category: req.query.category,
        season: req.query.season,
        isActive: req.query.isActive !== undefined ? req.query.isActive === 'true' : true
      };

      const result = await CropService.getCrops(options);
      
      res.json({
        success: true,
        data: result.crops,
        pagination: result.pagination,
        message: 'Crops retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'CROPS_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get crop by ID
   */
  static async getCropById(req, res) {
    try {
      const { id } = req.params;
      const crop = await CropService.getCropById(id);
      
      res.json({
        success: true,
        data: crop,
        message: 'Crop retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'CROP_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Create a new crop cycle
   */
  static async createCropCycle(req, res) {
    try {
      const cropCycle = await CropService.createCropCycle(req.body, req.user.id);
      
      res.status(201).json({
        success: true,
        data: cropCycle,
        message: 'Crop cycle created successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'CROP_CYCLE_CREATION_FAILED'
      });
    }
  }

  /**
   * Get crop cycles by farm
   */
  static async getCropCyclesByFarm(req, res) {
    try {
      const { farmId } = req.params;
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 10,
        sortBy: req.query.sortBy || 'createdAt',
        sortOrder: req.query.sortOrder || 'DESC',
        status: req.query.status,
        season: req.query.season,
        year: req.query.year ? parseInt(req.query.year) : undefined
      };

      const result = await CropService.getCropCyclesByFarm(farmId, req.user.id, options);
      
      res.json({
        success: true,
        data: result.cropCycles,
        pagination: result.pagination,
        message: 'Crop cycles retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') || error.message.includes('access denied') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'CROP_CYCLES_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get crop cycle by ID
   */
  static async getCropCycleById(req, res) {
    try {
      const { id } = req.params;
      const cropCycle = await CropService.getCropCycleById(id, req.user.id);
      
      res.json({
        success: true,
        data: cropCycle,
        message: 'Crop cycle retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Access denied') ? 403 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'CROP_CYCLE_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Update crop cycle
   */
  static async updateCropCycle(req, res) {
    try {
      const { id } = req.params;
      const cropCycle = await CropService.updateCropCycle(id, req.body, req.user.id);
      
      res.json({
        success: true,
        data: cropCycle,
        message: 'Crop cycle updated successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Access denied') ? 403 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'CROP_CYCLE_UPDATE_FAILED'
      });
    }
  }

  /**
   * Delete crop cycle
   */
  static async deleteCropCycle(req, res) {
    try {
      const { id } = req.params;
      const result = await CropService.deleteCropCycle(id, req.user.id);
      
      res.json({
        success: true,
        data: result,
        message: 'Crop cycle deleted successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Access denied') ? 403 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'CROP_CYCLE_DELETION_FAILED'
      });
    }
  }

  /**
   * Get crop recommendations
   */
  static async getCropRecommendations(req, res) {
    try {
      const { farmId } = req.params;
      const recommendations = await CropService.getCropRecommendations(farmId, req.user.id);
      
      res.json({
        success: true,
        data: recommendations,
        message: 'Crop recommendations retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') || error.message.includes('access denied') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'CROP_RECOMMENDATIONS_FAILED'
      });
    }
  }

  /**
   * Get crop cycle statistics
   */
  static async getCropCycleStatistics(req, res) {
    try {
      const { farmId } = req.params;
      const statistics = await CropService.getCropCycleStatistics(farmId, req.user.id);
      
      res.json({
        success: true,
        data: statistics,
        message: 'Crop cycle statistics retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') || error.message.includes('access denied') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'CROP_CYCLE_STATISTICS_FAILED'
      });
    }
  }

  /**
   * Get crop cycle timeline
   */
  static async getCropCycleTimeline(req, res) {
    try {
      const { farmId } = req.params;
      const timeline = await CropService.getCropCycleTimeline(farmId, req.user.id);
      
      res.json({
        success: true,
        data: timeline,
        message: 'Crop cycle timeline retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') || error.message.includes('access denied') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'CROP_CYCLE_TIMELINE_FAILED'
      });
    }
  }
}

module.exports = CropController;

const FarmService = require('../services/farmService');

class FarmController {
  /**
   * Create a new farm
   */
  static async createFarm(req, res) {
    try {
      const farm = await FarmService.createFarm(req.body, req.user.id);
      
      res.status(201).json({
        success: true,
        data: farm,
        message: 'Farm created successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'FARM_CREATION_FAILED'
      });
    }
  }

  /**
   * Get farm by ID
   */
  static async getFarmById(req, res) {
    try {
      const { id } = req.params;
      const farm = await FarmService.getFarmById(id, req.user.id);
      
      res.json({
        success: true,
        data: farm,
        message: 'Farm retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Access denied') ? 403 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'FARM_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get farms by owner
   */
  static async getFarmsByOwner(req, res) {
    try {
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 10,
        sortBy: req.query.sortBy || 'createdAt',
        sortOrder: req.query.sortOrder || 'DESC',
        search: req.query.search,
        soilType: req.query.soilType,
        isActive: req.query.isActive !== undefined ? req.query.isActive === 'true' : undefined
      };

      const result = await FarmService.getFarmsByOwner(req.user.id, options);
      
      res.json({
        success: true,
        data: result.farms,
        pagination: result.pagination,
        message: 'Farms retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'FARMS_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Update farm
   */
  static async updateFarm(req, res) {
    try {
      const { id } = req.params;
      const farm = await FarmService.updateFarm(id, req.body, req.user.id);
      
      res.json({
        success: true,
        data: farm,
        message: 'Farm updated successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Access denied') ? 403 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'FARM_UPDATE_FAILED'
      });
    }
  }

  /**
   * Delete farm
   */
  static async deleteFarm(req, res) {
    try {
      const { id } = req.params;
      const result = await FarmService.deleteFarm(id, req.user.id);
      
      res.json({
        success: true,
        data: result,
        message: 'Farm deleted successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Access denied') ? 403 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'FARM_DELETION_FAILED'
      });
    }
  }

  /**
   * Get farm statistics
   */
  static async getFarmStatistics(req, res) {
    try {
      const { id } = req.params;
      const statistics = await FarmService.getFarmStatistics(id, req.user.id);
      
      res.json({
        success: true,
        data: statistics,
        message: 'Farm statistics retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Access denied') ? 403 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'FARM_STATISTICS_FAILED'
      });
    }
  }

  /**
   * Get farms by location
   */
  static async getFarmsByLocation(req, res) {
    try {
      const { latitude, longitude, radius } = req.query;
      
      if (!latitude || !longitude) {
        return res.status(400).json({
          success: false,
          message: 'Latitude and longitude are required',
          code: 'LOCATION_REQUIRED'
        });
      }

      const farms = await FarmService.getFarmsByLocation(
        parseFloat(latitude),
        parseFloat(longitude),
        radius ? parseFloat(radius) : 10
      );
      
      res.json({
        success: true,
        data: farms,
        message: 'Farms retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'FARMS_BY_LOCATION_FAILED'
      });
    }
  }

  /**
   * Get farm recommendations
   */
  static async getFarmRecommendations(req, res) {
    try {
      const { id } = req.params;
      const recommendations = await FarmService.getFarmRecommendations(id, req.user.id);
      
      res.json({
        success: true,
        data: recommendations,
        message: 'Farm recommendations retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Access denied') ? 403 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'FARM_RECOMMENDATIONS_FAILED'
      });
    }
  }
}

module.exports = FarmController;

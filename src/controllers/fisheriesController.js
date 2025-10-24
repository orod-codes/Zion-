const fisheriesService = require('../services/fisheriesService');
const { validationResult } = require('express-validator');

class FisheriesController {
  // Pond Management
  async createPond(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { farmId } = req.params;
      const pondData = req.body;

      const pond = await fisheriesService.createPond(farmId, pondData);
      
      res.status(201).json({
        success: true,
        message: 'Pond created successfully',
        data: pond
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getPondsByFarm(req, res) {
    try {
      const { farmId } = req.params;
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 10,
        status: req.query.status
      };

      const result = await fisheriesService.getPondsByFarm(farmId, options);
      
      res.json({
        success: true,
        message: 'Ponds retrieved successfully',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getPondById(req, res) {
    try {
      const { pondId } = req.params;
      const pond = await fisheriesService.getPondById(pondId);
      
      res.json({
        success: true,
        message: 'Pond retrieved successfully',
        data: pond
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async updatePond(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { pondId } = req.params;
      const updateData = req.body;

      const pond = await fisheriesService.updatePond(pondId, updateData);
      
      res.json({
        success: true,
        message: 'Pond updated successfully',
        data: pond
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async deletePond(req, res) {
    try {
      const { pondId } = req.params;
      const result = await fisheriesService.deletePond(pondId);
      
      res.json({
        success: true,
        message: result.message
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Fish Stock Management
  async createFishStock(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { pondId } = req.params;
      const stockData = req.body;

      const fishStock = await fisheriesService.createFishStock(pondId, stockData);
      
      res.status(201).json({
        success: true,
        message: 'Fish stock created successfully',
        data: fishStock
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getFishStocksByPond(req, res) {
    try {
      const { pondId } = req.params;
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 10,
        healthStatus: req.query.healthStatus
      };

      const result = await fisheriesService.getFishStocksByPond(pondId, options);
      
      res.json({
        success: true,
        message: 'Fish stocks retrieved successfully',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async updateFishStock(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { stockId } = req.params;
      const updateData = req.body;

      const fishStock = await fisheriesService.updateFishStock(stockId, updateData);
      
      res.json({
        success: true,
        message: 'Fish stock updated successfully',
        data: fishStock
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Water Quality Management
  async recordWaterQuality(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { pondId } = req.params;
      const qualityData = req.body;

      const waterQuality = await fisheriesService.recordWaterQuality(pondId, qualityData);
      
      res.status(201).json({
        success: true,
        message: 'Water quality recorded successfully',
        data: waterQuality
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getWaterQualityHistory(req, res) {
    try {
      const { pondId } = req.params;
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 20,
        startDate: req.query.startDate,
        endDate: req.query.endDate
      };

      const result = await fisheriesService.getWaterQualityHistory(pondId, options);
      
      res.json({
        success: true,
        message: 'Water quality history retrieved successfully',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Feeding Management
  async recordFeeding(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { pondId } = req.params;
      const feedingData = req.body;

      const feedingLog = await fisheriesService.recordFeeding(pondId, feedingData);
      
      res.status(201).json({
        success: true,
        message: 'Feeding recorded successfully',
        data: feedingLog
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getFeedingHistory(req, res) {
    try {
      const { pondId } = req.params;
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 20,
        startDate: req.query.startDate,
        endDate: req.query.endDate
      };

      const result = await fisheriesService.getFeedingHistory(pondId, options);
      
      res.json({
        success: true,
        message: 'Feeding history retrieved successfully',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Analytics and Insights
  async getFisheriesAnalytics(req, res) {
    try {
      const { farmId } = req.params;
      const analytics = await fisheriesService.getFisheriesAnalytics(farmId);
      
      res.json({
        success: true,
        message: 'Fisheries analytics retrieved successfully',
        data: analytics
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getHarvestPredictions(req, res) {
    try {
      const { pondId } = req.params;
      const predictions = await fisheriesService.getHarvestPredictions(pondId);
      
      res.json({
        success: true,
        message: 'Harvest predictions retrieved successfully',
        data: predictions
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getFeedingRecommendations(req, res) {
    try {
      const { pondId } = req.params;
      const recommendations = await fisheriesService.getFeedingRecommendations(pondId);
      
      res.json({
        success: true,
        message: 'Feeding recommendations retrieved successfully',
        data: recommendations
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = new FisheriesController();

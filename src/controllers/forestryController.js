const forestryService = require('../services/forestryService');
const { validationResult } = require('express-validator');

class ForestryController {
  // Plantation Management
  async createPlantation(req, res) {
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
      const plantationData = req.body;

      const plantation = await forestryService.createPlantation(farmId, plantationData);
      
      res.status(201).json({
        success: true,
        message: 'Plantation created successfully',
        data: plantation
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getPlantationsByFarm(req, res) {
    try {
      const { farmId } = req.params;
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 10,
        plantationType: req.query.plantationType,
        status: req.query.status
      };

      const result = await forestryService.getPlantationsByFarm(farmId, options);
      
      res.json({
        success: true,
        message: 'Plantations retrieved successfully',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getPlantationById(req, res) {
    try {
      const { plantationId } = req.params;
      const plantation = await forestryService.getPlantationById(plantationId);
      
      res.json({
        success: true,
        message: 'Plantation retrieved successfully',
        data: plantation
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async updatePlantation(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { plantationId } = req.params;
      const updateData = req.body;

      const plantation = await forestryService.updatePlantation(plantationId, updateData);
      
      res.json({
        success: true,
        message: 'Plantation updated successfully',
        data: plantation
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async deletePlantation(req, res) {
    try {
      const { plantationId } = req.params;
      const result = await forestryService.deletePlantation(plantationId);
      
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

  // Tree Management
  async createTree(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { plantationId } = req.params;
      const treeData = req.body;

      const tree = await forestryService.createTree(plantationId, treeData);
      
      res.status(201).json({
        success: true,
        message: 'Tree created successfully',
        data: tree
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getTreesByPlantation(req, res) {
    try {
      const { plantationId } = req.params;
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 20,
        treeType: req.query.treeType,
        healthStatus: req.query.healthStatus
      };

      const result = await forestryService.getTreesByPlantation(plantationId, options);
      
      res.json({
        success: true,
        message: 'Trees retrieved successfully',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async updateTree(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { treeId } = req.params;
      const updateData = req.body;

      const tree = await forestryService.updateTree(treeId, updateData);
      
      res.json({
        success: true,
        message: 'Tree updated successfully',
        data: tree
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Forest Product Management
  async recordForestProduct(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const productData = req.body;
      const forestProduct = await forestryService.recordForestProduct(productData);
      
      res.status(201).json({
        success: true,
        message: 'Forest product recorded successfully',
        data: forestProduct
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getForestProducts(req, res) {
    try {
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 20,
        productType: req.query.productType,
        plantationId: req.query.plantationId,
        startDate: req.query.startDate,
        endDate: req.query.endDate
      };

      const result = await forestryService.getForestProducts(options);
      
      res.json({
        success: true,
        message: 'Forest products retrieved successfully',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Environmental Alert Management
  async createEnvironmentalAlert(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const alertData = req.body;
      const alert = await forestryService.createEnvironmentalAlert(alertData);
      
      res.status(201).json({
        success: true,
        message: 'Environmental alert created successfully',
        data: alert
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getEnvironmentalAlerts(req, res) {
    try {
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 20,
        alertType: req.query.alertType,
        severity: req.query.severity,
        status: req.query.status,
        farmId: req.query.farmId
      };

      const result = await forestryService.getEnvironmentalAlerts(options);
      
      res.json({
        success: true,
        message: 'Environmental alerts retrieved successfully',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async updateEnvironmentalAlert(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { alertId } = req.params;
      const updateData = req.body;

      const alert = await forestryService.updateEnvironmentalAlert(alertId, updateData);
      
      res.json({
        success: true,
        message: 'Environmental alert updated successfully',
        data: alert
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Analytics and Insights
  async getForestryAnalytics(req, res) {
    try {
      const { farmId } = req.params;
      const analytics = await forestryService.getForestryAnalytics(farmId);
      
      res.json({
        success: true,
        message: 'Forestry analytics retrieved successfully',
        data: analytics
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getGrowthProjections(req, res) {
    try {
      const { plantationId } = req.params;
      const projections = await forestryService.getGrowthProjections(plantationId);
      
      res.json({
        success: true,
        message: 'Growth projections retrieved successfully',
        data: projections
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getHarvestSchedule(req, res) {
    try {
      const { plantationId } = req.params;
      const schedule = await forestryService.getHarvestSchedule(plantationId);
      
      res.json({
        success: true,
        message: 'Harvest schedule retrieved successfully',
        data: schedule
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getSustainabilityScore(req, res) {
    try {
      const { plantationId } = req.params;
      const score = await forestryService.getSustainabilityScore(plantationId);
      
      res.json({
        success: true,
        message: 'Sustainability score retrieved successfully',
        data: { sustainabilityScore: score }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = new ForestryController();

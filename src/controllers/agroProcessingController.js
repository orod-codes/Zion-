const agroProcessingService = require('../services/agroProcessingService');
const { validationResult } = require('express-validator');

class AgroProcessingController {
  // Processing Facility Management
  async createProcessingFacility(req, res) {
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
      const facilityData = req.body;

      const facility = await agroProcessingService.createProcessingFacility(farmId, facilityData);
      
      res.status(201).json({
        success: true,
        message: 'Processing facility created successfully',
        data: facility
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getProcessingFacilitiesByFarm(req, res) {
    try {
      const { farmId } = req.params;
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 10,
        facilityType: req.query.facilityType,
        status: req.query.status
      };

      const result = await agroProcessingService.getProcessingFacilitiesByFarm(farmId, options);
      
      res.json({
        success: true,
        message: 'Processing facilities retrieved successfully',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getProcessingFacilityById(req, res) {
    try {
      const { facilityId } = req.params;
      const facility = await agroProcessingService.getProcessingFacilityById(facilityId);
      
      res.json({
        success: true,
        message: 'Processing facility retrieved successfully',
        data: facility
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async updateProcessingFacility(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { facilityId } = req.params;
      const updateData = req.body;

      const facility = await agroProcessingService.updateProcessingFacility(facilityId, updateData);
      
      res.json({
        success: true,
        message: 'Processing facility updated successfully',
        data: facility
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Raw Material Management
  async addRawMaterial(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { facilityId } = req.params;
      const materialData = req.body;

      const rawMaterial = await agroProcessingService.addRawMaterial(facilityId, materialData);
      
      res.status(201).json({
        success: true,
        message: 'Raw material added successfully',
        data: rawMaterial
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getRawMaterialsByFacility(req, res) {
    try {
      const { facilityId } = req.params;
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 20,
        materialType: req.query.materialType,
        quality: req.query.quality
      };

      const result = await agroProcessingService.getRawMaterialsByFacility(facilityId, options);
      
      res.json({
        success: true,
        message: 'Raw materials retrieved successfully',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Production Batch Management
  async createProductionBatch(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { facilityId } = req.params;
      const batchData = req.body;

      const batch = await agroProcessingService.createProductionBatch(facilityId, batchData);
      
      res.status(201).json({
        success: true,
        message: 'Production batch created successfully',
        data: batch
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getProductionBatchesByFacility(req, res) {
    try {
      const { facilityId } = req.params;
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 20,
        status: req.query.status,
        startDate: req.query.startDate,
        endDate: req.query.endDate
      };

      const result = await agroProcessingService.getProductionBatchesByFacility(facilityId, options);
      
      res.json({
        success: true,
        message: 'Production batches retrieved successfully',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async updateProductionBatch(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { batchId } = req.params;
      const updateData = req.body;

      const batch = await agroProcessingService.updateProductionBatch(batchId, updateData);
      
      res.json({
        success: true,
        message: 'Production batch updated successfully',
        data: batch
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Quality Check Management
  async performQualityCheck(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { batchId } = req.params;
      const checkData = req.body;

      const qualityCheck = await agroProcessingService.performQualityCheck(batchId, checkData);
      
      res.status(201).json({
        success: true,
        message: 'Quality check performed successfully',
        data: qualityCheck
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getQualityChecksByBatch(req, res) {
    try {
      const { batchId } = req.params;
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 20,
        checkType: req.query.checkType
      };

      const result = await agroProcessingService.getQualityChecksByBatch(batchId, options);
      
      res.json({
        success: true,
        message: 'Quality checks retrieved successfully',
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
  async getAgroProcessingAnalytics(req, res) {
    try {
      const { farmId } = req.params;
      const analytics = await agroProcessingService.getAgroProcessingAnalytics(farmId);
      
      res.json({
        success: true,
        message: 'Agro-processing analytics retrieved successfully',
        data: analytics
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getProductionOptimization(req, res) {
    try {
      const { facilityId } = req.params;
      const optimization = await agroProcessingService.getProductionOptimization(facilityId);
      
      res.json({
        success: true,
        message: 'Production optimization retrieved successfully',
        data: optimization
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getCostAnalysis(req, res) {
    try {
      const { facilityId } = req.params;
      const options = {
        startDate: req.query.startDate,
        endDate: req.query.endDate
      };

      const costAnalysis = await agroProcessingService.getCostAnalysis(facilityId, options);
      
      res.json({
        success: true,
        message: 'Cost analysis retrieved successfully',
        data: costAnalysis
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async calculateProductionEfficiency(req, res) {
    try {
      const { batchId } = req.params;
      const efficiency = await agroProcessingService.calculateProductionEfficiency(batchId);
      
      res.json({
        success: true,
        message: 'Production efficiency calculated successfully',
        data: { efficiency }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async generateProductionSchedule(req, res) {
    try {
      const { facilityId } = req.params;
      const options = {
        startDate: req.query.startDate,
        endDate: req.query.endDate,
        productType: req.query.productType
      };

      const schedule = await agroProcessingService.generateProductionSchedule(facilityId, options);
      
      res.json({
        success: true,
        message: 'Production schedule generated successfully',
        data: schedule
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = new AgroProcessingController();

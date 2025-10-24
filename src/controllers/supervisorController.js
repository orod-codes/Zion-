/**
 * Supervisor Controller
 * Handles HTTP requests for supervisor operations
 */

const supervisorService = require('../services/supervisorService');
const { validationResult } = require('express-validator');

class SupervisorController {
  /**
   * Create a new supervisor (admin only)
   */
  async createSupervisor(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const adminId = req.user.id;
      const supervisorData = req.body;

      const supervisor = await supervisorService.createSupervisor(adminId, supervisorData);

      res.status(201).json({
        success: true,
        message: 'Supervisor created successfully',
        data: supervisor
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Get supervisor by ID
   */
  async getSupervisorById(req, res) {
    try {
      const { supervisorId } = req.params;

      const supervisor = await supervisorService.getSupervisorById(supervisorId);

      res.json({
        success: true,
        message: 'Supervisor retrieved successfully',
        data: supervisor
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Get all supervisors with pagination and filters
   */
  async getSupervisors(req, res) {
    try {
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 20,
        region: req.query.region,
        zone: req.query.zone,
        woreda: req.query.woreda,
        isActive: req.query.isActive,
        adminId: req.query.adminId
      };

      const result = await supervisorService.getSupervisors(options);

      res.json({
        success: true,
        message: 'Supervisors retrieved successfully',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Update supervisor information
   */
  async updateSupervisor(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { supervisorId } = req.params;
      const updateData = req.body;

      const supervisor = await supervisorService.updateSupervisor(supervisorId, updateData);

      res.json({
        success: true,
        message: 'Supervisor updated successfully',
        data: supervisor
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Create farmer account
   */
  async createFarmer(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { supervisorId } = req.params;
      const farmerData = req.body;

      const result = await supervisorService.createFarmer(supervisorId, farmerData);

      res.status(201).json({
        success: true,
        message: 'Farmer created successfully',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Get farmers managed by supervisor
   */
  async getManagedFarmers(req, res) {
    try {
      const { supervisorId } = req.params;
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 20,
        isActive: req.query.isActive
      };

      const result = await supervisorService.getManagedFarmers(supervisorId, options);

      res.json({
        success: true,
        message: 'Managed farmers retrieved successfully',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Create product listing
   */
  async createProduct(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { supervisorId } = req.params;
      const productData = req.body;

      const product = await supervisorService.createProduct(supervisorId, productData);

      res.status(201).json({
        success: true,
        message: 'Product created successfully',
        data: product
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Update product listing
   */
  async updateProduct(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { supervisorId, productId } = req.params;
      const updateData = req.body;

      const product = await supervisorService.updateProduct(productId, supervisorId, updateData);

      res.json({
        success: true,
        message: 'Product updated successfully',
        data: product
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Create land listing
   */
  async createLand(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { supervisorId } = req.params;
      const landData = req.body;

      const land = await supervisorService.createLand(supervisorId, landData);

      res.status(201).json({
        success: true,
        message: 'Land listing created successfully',
        data: land
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Update land listing
   */
  async updateLand(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { supervisorId, landId } = req.params;
      const updateData = req.body;

      const land = await supervisorService.updateLand(landId, supervisorId, updateData);

      res.json({
        success: true,
        message: 'Land listing updated successfully',
        data: land
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Get supervisor dashboard
   */
  async getDashboard(req, res) {
    try {
      const { supervisorId } = req.params;

      const dashboard = await supervisorService.getSupervisorDashboard(supervisorId);

      res.json({
        success: true,
        message: 'Dashboard data retrieved successfully',
        data: dashboard
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Delete supervisor
   */
  async deleteSupervisor(req, res) {
    try {
      const { supervisorId } = req.params;

      const result = await supervisorService.deleteSupervisor(supervisorId);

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
}

module.exports = new SupervisorController();

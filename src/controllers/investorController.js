/**
 * Investor Controller
 * Handles HTTP requests for investor operations
 */

const investorService = require('../services/investorService');
const { validationResult } = require('express-validator');

class InvestorController {
  /**
   * Register a new investor
   */
  async registerInvestor(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const investorData = req.body;

      const result = await investorService.registerInvestor(investorData);

      res.status(201).json({
        success: true,
        message: result.message,
        data: result.user
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Get investor profile
   */
  async getProfile(req, res) {
    try {
      const investorId = req.user.id;

      const profile = await investorService.getInvestorProfile(investorId);

      res.json({
        success: true,
        message: 'Profile retrieved successfully',
        data: profile
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Browse available products
   */
  async browseProducts(req, res) {
    try {
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 20,
        category: req.query.category,
        subcategory: req.query.subcategory,
        minPrice: req.query.minPrice,
        maxPrice: req.query.maxPrice,
        qualityGrade: req.query.qualityGrade,
        organic: req.query.organic,
        certified: req.query.certified,
        region: req.query.region,
        zone: req.query.zone,
        search: req.query.search
      };

      const result = await investorService.browseProducts(options);

      res.json({
        success: true,
        message: 'Products retrieved successfully',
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
   * Browse available lands
   */
  async browseLands(req, res) {
    try {
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 20,
        landType: req.query.landType,
        listingType: req.query.listingType,
        minSize: req.query.minSize,
        maxSize: req.query.maxSize,
        minPrice: req.query.minPrice,
        maxPrice: req.query.maxPrice,
        soilQuality: req.query.soilQuality,
        waterAvailability: req.query.waterAvailability,
        irrigation: req.query.irrigation,
        region: req.query.region,
        zone: req.query.zone,
        search: req.query.search
      };

      const result = await investorService.browseLands(options);

      res.json({
        success: true,
        message: 'Lands retrieved successfully',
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
   * Purchase products
   */
  async purchaseProducts(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const investorId = req.user.id;
      const orderData = req.body;

      const result = await investorService.purchaseProducts(investorId, orderData);

      res.status(201).json({
        success: true,
        message: result.message,
        data: {
          order: result.order,
          payment: result.paymentResult
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Rent land
   */
  async rentLand(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const investorId = req.user.id;
      const { landId } = req.params;
      const rentalData = req.body;

      const result = await investorService.rentLand(investorId, landId, rentalData);

      res.status(201).json({
        success: true,
        message: result.message,
        data: {
          transaction: result.transaction,
          payment: result.paymentResult
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Invest in farm
   */
  async investInFarm(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const investorId = req.user.id;
      const { landId } = req.params;
      const investmentData = req.body;

      const result = await investorService.investInFarm(investorId, landId, investmentData);

      res.status(201).json({
        success: true,
        message: result.message,
        data: {
          transaction: result.transaction,
          payment: result.paymentResult
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Make land inquiry
   */
  async makeLandInquiry(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const investorId = req.user.id;
      const { landId } = req.params;
      const inquiryData = req.body;

      const inquiry = await investorService.makeLandInquiry(investorId, landId, inquiryData);

      res.status(201).json({
        success: true,
        message: 'Land inquiry submitted successfully',
        data: inquiry
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Get investor portfolio
   */
  async getPortfolio(req, res) {
    try {
      const investorId = req.user.id;

      const portfolio = await investorService.getInvestorPortfolio(investorId);

      res.json({
        success: true,
        message: 'Portfolio retrieved successfully',
        data: portfolio
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Get investor dashboard
   */
  async getDashboard(req, res) {
    try {
      const investorId = req.user.id;

      const dashboard = await investorService.getInvestorDashboard(investorId);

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
   * Get purchase history
   */
  async getPurchaseHistory(req, res) {
    try {
      const investorId = req.user.id;
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 20,
        status: req.query.status,
        startDate: req.query.startDate,
        endDate: req.query.endDate
      };

      const result = await investorService.getInvestorPortfolio(investorId);

      res.json({
        success: true,
        message: 'Purchase history retrieved successfully',
        data: {
          purchases: result.purchases,
          rentals: result.rentals,
          investments: result.investments
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = new InvestorController();

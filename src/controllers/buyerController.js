/**
 * Buyer Controller
 * Handles HTTP requests for buyer operations
 */

const buyerService = require('../services/buyerService');
const { validationResult } = require('express-validator');

class BuyerController {
  /**
   * Register a new buyer
   */
  async registerBuyer(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const buyerData = req.body;

      const result = await buyerService.registerBuyer(buyerData);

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
   * Get buyer profile
   */
  async getProfile(req, res) {
    try {
      const buyerId = req.user.id;

      const profile = await buyerService.getBuyerProfile(buyerId);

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

      const result = await buyerService.browseProducts(options);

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
   * Get product details
   */
  async getProductDetails(req, res) {
    try {
      const { productId } = req.params;

      const product = await buyerService.getProductDetails(productId);

      res.json({
        success: true,
        message: 'Product details retrieved successfully',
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

      const buyerId = req.user.id;
      const orderData = req.body;

      const result = await buyerService.purchaseProducts(buyerId, orderData);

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
   * Get order history
   */
  async getOrderHistory(req, res) {
    try {
      const buyerId = req.user.id;
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 20,
        status: req.query.status,
        paymentStatus: req.query.paymentStatus
      };

      const result = await buyerService.getOrderHistory(buyerId, options);

      res.json({
        success: true,
        message: 'Order history retrieved successfully',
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
   * Get order details
   */
  async getOrderDetails(req, res) {
    try {
      const buyerId = req.user.id;
      const { orderId } = req.params;

      const order = await buyerService.getOrderDetails(orderId, buyerId);

      res.json({
        success: true,
        message: 'Order details retrieved successfully',
        data: order
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  /**
   * Cancel order
   */
  async cancelOrder(req, res) {
    try {
      const buyerId = req.user.id;
      const { orderId } = req.params;

      const result = await buyerService.cancelOrder(orderId, buyerId);

      res.json({
        success: true,
        message: result.message,
        data: result.order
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
      const buyerId = req.user.id;
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 20,
        status: req.query.status,
        startDate: req.query.startDate,
        endDate: req.query.endDate
      };

      const result = await buyerService.getPurchaseHistory(buyerId, options);

      res.json({
        success: true,
        message: 'Purchase history retrieved successfully',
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
   * Get buyer dashboard
   */
  async getDashboard(req, res) {
    try {
      const buyerId = req.user.id;

      const dashboard = await buyerService.getBuyerDashboard(buyerId);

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
   * Get available payment methods
   */
  async getPaymentMethods(req, res) {
    try {
      const paymentMethods = await buyerService.getPaymentMethods();

      res.json({
        success: true,
        message: 'Payment methods retrieved successfully',
        data: paymentMethods
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = new BuyerController();

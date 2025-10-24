const MarketService = require('../services/marketService');

class MarketController {
  /**
   * Get market prices
   */
  static async getMarketPrices(req, res) {
    try {
      const options = {
        cropId: req.query.cropId,
        regionId: req.query.regionId,
        startDate: req.query.startDate,
        endDate: req.query.endDate,
        page: req.query.page || 1,
        limit: req.query.limit || 10,
        sortBy: req.query.sortBy || 'date',
        sortOrder: req.query.sortOrder || 'DESC'
      };

      const result = await MarketService.getMarketPrices(options);
      
      res.json({
        success: true,
        data: result.marketPrices,
        pagination: result.pagination,
        message: 'Market prices retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'MARKET_PRICES_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get current market prices
   */
  static async getCurrentMarketPrices(req, res) {
    try {
      const { cropId, regionId } = req.query;
      const prices = await MarketService.getCurrentMarketPrices(cropId, regionId);
      
      res.json({
        success: true,
        data: prices,
        message: 'Current market prices retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'CURRENT_MARKET_PRICES_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Create product listing
   */
  static async createProductListing(req, res) {
    try {
      const listing = await MarketService.createProductListing(req.body, req.user.id);
      
      res.status(201).json({
        success: true,
        data: listing,
        message: 'Product listing created successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') || error.message.includes('access denied') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'PRODUCT_LISTING_CREATION_FAILED'
      });
    }
  }

  /**
   * Get product listings
   */
  static async getProductListings(req, res) {
    try {
      const options = {
        cropId: req.query.cropId,
        regionId: req.query.regionId,
        minPrice: req.query.minPrice,
        maxPrice: req.query.maxPrice,
        quality: req.query.quality,
        page: req.query.page || 1,
        limit: req.query.limit || 10,
        sortBy: req.query.sortBy || 'createdAt',
        sortOrder: req.query.sortOrder || 'DESC'
      };

      const result = await MarketService.getProductListings(options);
      
      res.json({
        success: true,
        data: result.listings,
        pagination: result.pagination,
        message: 'Product listings retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'PRODUCT_LISTINGS_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get product listing by ID
   */
  static async getProductListingById(req, res) {
    try {
      const { id } = req.params;
      const listing = await MarketService.getProductListingById(id);
      
      res.json({
        success: true,
        data: listing,
        message: 'Product listing retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'PRODUCT_LISTING_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Update product listing
   */
  static async updateProductListing(req, res) {
    try {
      const { id } = req.params;
      const listing = await MarketService.updateProductListing(id, req.body, req.user.id);
      
      res.json({
        success: true,
        data: listing,
        message: 'Product listing updated successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Access denied') ? 403 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'PRODUCT_LISTING_UPDATE_FAILED'
      });
    }
  }

  /**
   * Delete product listing
   */
  static async deleteProductListing(req, res) {
    try {
      const { id } = req.params;
      const result = await MarketService.deleteProductListing(id, req.user.id);
      
      res.json({
        success: true,
        data: result,
        message: 'Product listing deleted successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Access denied') ? 403 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'PRODUCT_LISTING_DELETION_FAILED'
      });
    }
  }

  /**
   * Create transaction
   */
  static async createTransaction(req, res) {
    try {
      const transaction = await MarketService.createTransaction(req.body, req.user.id);
      
      res.status(201).json({
        success: true,
        data: transaction,
        message: 'Transaction created successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') || error.message.includes('Insufficient') ? 400 : 500;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'TRANSACTION_CREATION_FAILED'
      });
    }
  }

  /**
   * Get transactions
   */
  static async getTransactions(req, res) {
    try {
      const options = {
        type: req.query.type, // 'buyer' or 'seller'
        status: req.query.status,
        startDate: req.query.startDate,
        endDate: req.query.endDate,
        page: req.query.page || 1,
        limit: req.query.limit || 10,
        sortBy: req.query.sortBy || 'createdAt',
        sortOrder: req.query.sortOrder || 'DESC'
      };

      const result = await MarketService.getTransactions(req.user.id, options);
      
      res.json({
        success: true,
        data: result.transactions,
        pagination: result.pagination,
        message: 'Transactions retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'TRANSACTIONS_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Update transaction status
   */
  static async updateTransactionStatus(req, res) {
    try {
      const { id } = req.params;
      const { status } = req.body;
      
      const transaction = await MarketService.updateTransactionStatus(id, status, req.user.id);
      
      res.json({
        success: true,
        data: transaction,
        message: 'Transaction status updated successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Access denied') ? 403 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'TRANSACTION_STATUS_UPDATE_FAILED'
      });
    }
  }

  /**
   * Get market statistics
   */
  static async getMarketStatistics(req, res) {
    try {
      const options = {
        regionId: req.query.regionId,
        startDate: req.query.startDate,
        endDate: req.query.endDate
      };

      const statistics = await MarketService.getMarketStatistics(options);
      
      res.json({
        success: true,
        data: statistics,
        message: 'Market statistics retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'MARKET_STATISTICS_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get price trends
   */
  static async getPriceTrends(req, res) {
    try {
      const { cropId, regionId } = req.query;
      const days = parseInt(req.query.days) || 30;
      
      const trends = await MarketService.getPriceTrends(cropId, regionId, days);
      
      res.json({
        success: true,
        data: trends,
        message: 'Price trends retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'PRICE_TRENDS_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Store market price data
   */
  static async storeMarketPrice(req, res) {
    try {
      const price = await MarketService.storeMarketPrice(req.body, req.user.id);
      
      res.status(201).json({
        success: true,
        data: price,
        message: 'Market price stored successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'MARKET_PRICE_STORAGE_FAILED'
      });
    }
  }
}

module.exports = MarketController;

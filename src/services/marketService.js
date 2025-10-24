const { MarketPrice, ProductListing, Transaction, User, Farm, Crop, Cooperative } = require('../models');
const { Op } = require('sequelize');

class MarketService {
  /**
   * Get market prices for crops
   */
  static async getMarketPrices(options = {}) {
    try {
      const {
        cropId,
        regionId,
        startDate,
        endDate,
        page = 1,
        limit = 10,
        sortBy = 'date',
        sortOrder = 'DESC'
      } = options;

      const offset = (page - 1) * limit;
      const where = {};

      // Add filters
      if (cropId) where.cropId = cropId;
      if (regionId) where.regionId = regionId;
      if (startDate || endDate) {
        where.date = {};
        if (startDate) where.date[Op.gte] = startDate;
        if (endDate) where.date[Op.lte] = endDate;
      }

      const { count, rows } = await MarketPrice.findAndCountAll({
        where,
        include: [
          {
            model: Crop,
            as: 'crop',
            attributes: ['id', 'name', 'nameAmharic', 'nameOromo', 'type']
          }
        ],
        order: [[sortBy, sortOrder]],
        limit: parseInt(limit),
        offset: parseInt(offset)
      });

      return {
        marketPrices: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(count / limit)
        }
      };
    } catch (error) {
      throw new Error(`Failed to get market prices: ${error.message}`);
    }
  }

  /**
   * Get current market prices
   */
  static async getCurrentMarketPrices(cropId = null, regionId = null) {
    try {
      const where = {};
      if (cropId) where.cropId = cropId;
      if (regionId) where.regionId = regionId;

      // Get latest prices for each crop
      const latestPrices = await MarketPrice.findAll({
        where,
        include: [
          {
            model: Crop,
            as: 'crop',
            attributes: ['id', 'name', 'nameAmharic', 'nameOromo', 'type']
          }
        ],
        order: [['date', 'DESC']]
      });

      // Group by crop and get the latest price for each
      const currentPrices = {};
      latestPrices.forEach(price => {
        const cropKey = price.cropId;
        if (!currentPrices[cropKey] || new Date(price.date) > new Date(currentPrices[cropKey].date)) {
          currentPrices[cropKey] = price;
        }
      });

      return Object.values(currentPrices);
    } catch (error) {
      throw new Error(`Failed to get current market prices: ${error.message}`);
    }
  }

  /**
   * Create product listing
   */
  static async createProductListing(listingData, userId) {
    try {
      // Verify farm ownership
      const farm = await Farm.findByPk(listingData.farmId);
      if (!farm || farm.ownerId !== userId) {
        throw new Error('Farm not found or access denied');
      }

      const listing = await ProductListing.create({
        ...listingData,
        status: 'active',
        isAvailable: true
      });

      // Load listing with associations
      const listingWithAssociations = await ProductListing.findByPk(listing.id, {
        include: [
          {
            model: Farm,
            as: 'farm',
            attributes: ['id', 'name', 'location']
          },
          {
            model: Crop,
            as: 'crop',
            attributes: ['id', 'name', 'nameAmharic', 'nameOromo', 'type']
          },
          {
            model: User,
            as: 'seller',
            attributes: ['id', 'username', 'phone', 'email']
          }
        ]
      });

      return listingWithAssociations;
    } catch (error) {
      throw new Error(`Product listing creation failed: ${error.message}`);
    }
  }

  /**
   * Get product listings
   */
  static async getProductListings(options = {}) {
    try {
      const {
        cropId,
        regionId,
        minPrice,
        maxPrice,
        quality,
        page = 1,
        limit = 10,
        sortBy = 'createdAt',
        sortOrder = 'DESC'
      } = options;

      const offset = (page - 1) * limit;
      const where = {
        status: 'active',
        isAvailable: true
      };

      // Add filters
      if (cropId) where.cropId = cropId;
      if (regionId) where.regionId = regionId;
      if (quality) where.quality = quality;
      if (minPrice || maxPrice) {
        where.pricePerUnit = {};
        if (minPrice) where.pricePerUnit[Op.gte] = minPrice;
        if (maxPrice) where.pricePerUnit[Op.lte] = maxPrice;
      }

      const { count, rows } = await ProductListing.findAndCountAll({
        where,
        include: [
          {
            model: Farm,
            as: 'farm',
            attributes: ['id', 'name', 'location', 'regionId']
          },
          {
            model: Crop,
            as: 'crop',
            attributes: ['id', 'name', 'nameAmharic', 'nameOromo', 'type']
          },
          {
            model: User,
            as: 'seller',
            attributes: ['id', 'username', 'phone', 'email']
          }
        ],
        order: [[sortBy, sortOrder]],
        limit: parseInt(limit),
        offset: parseInt(offset)
      });

      return {
        listings: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(count / limit)
        }
      };
    } catch (error) {
      throw new Error(`Failed to get product listings: ${error.message}`);
    }
  }

  /**
   * Get product listing by ID
   */
  static async getProductListingById(listingId) {
    try {
      const listing = await ProductListing.findByPk(listingId, {
        include: [
          {
            model: Farm,
            as: 'farm',
            attributes: ['id', 'name', 'location', 'regionId']
          },
          {
            model: Crop,
            as: 'crop',
            attributes: ['id', 'name', 'nameAmharic', 'nameOromo', 'type']
          },
          {
            model: User,
            as: 'seller',
            attributes: ['id', 'username', 'phone', 'email']
          }
        ]
      });

      if (!listing) {
        throw new Error('Product listing not found');
      }

      return listing;
    } catch (error) {
      throw new Error(`Failed to get product listing: ${error.message}`);
    }
  }

  /**
   * Update product listing
   */
  static async updateProductListing(listingId, updateData, userId) {
    try {
      const listing = await ProductListing.findByPk(listingId, {
        include: [{
          model: Farm,
          as: 'farm',
          attributes: ['ownerId']
        }]
      });

      if (!listing) {
        throw new Error('Product listing not found');
      }

      // Check ownership
      if (listing.farm.ownerId !== userId) {
        throw new Error('Access denied');
      }

      await listing.update(updateData);

      // Return updated listing with associations
      return await this.getProductListingById(listingId);
    } catch (error) {
      throw new Error(`Product listing update failed: ${error.message}`);
    }
  }

  /**
   * Delete product listing
   */
  static async deleteProductListing(listingId, userId) {
    try {
      const listing = await ProductListing.findByPk(listingId, {
        include: [{
          model: Farm,
          as: 'farm',
          attributes: ['ownerId']
        }]
      });

      if (!listing) {
        throw new Error('Product listing not found');
      }

      // Check ownership
      if (listing.farm.ownerId !== userId) {
        throw new Error('Access denied');
      }

      await listing.destroy();

      return { message: 'Product listing deleted successfully' };
    } catch (error) {
      throw new Error(`Product listing deletion failed: ${error.message}`);
    }
  }

  /**
   * Create transaction
   */
  static async createTransaction(transactionData, buyerId) {
    try {
      // Verify product listing exists and is available
      const listing = await ProductListing.findByPk(transactionData.listingId);
      if (!listing || !listing.isAvailable) {
        throw new Error('Product listing not found or not available');
      }

      // Check if requested quantity is available
      if (transactionData.quantity > listing.availableQuantity) {
        throw new Error('Insufficient quantity available');
      }

      const transaction = await Transaction.create({
        ...transactionData,
        buyerId,
        sellerId: listing.sellerId,
        status: 'pending',
        totalAmount: transactionData.quantity * listing.pricePerUnit
      });

      // Update listing quantity
      await listing.update({
        availableQuantity: listing.availableQuantity - transactionData.quantity,
        isAvailable: (listing.availableQuantity - transactionData.quantity) > 0
      });

      // Load transaction with associations
      const transactionWithAssociations = await Transaction.findByPk(transaction.id, {
        include: [
          {
            model: ProductListing,
            as: 'listing',
            include: [
              {
                model: Crop,
                as: 'crop',
                attributes: ['id', 'name', 'nameAmharic', 'nameOromo']
              }
            ]
          },
          {
            model: User,
            as: 'buyer',
            attributes: ['id', 'username', 'phone', 'email']
          },
          {
            model: User,
            as: 'seller',
            attributes: ['id', 'username', 'phone', 'email']
          }
        ]
      });

      return transactionWithAssociations;
    } catch (error) {
      throw new Error(`Transaction creation failed: ${error.message}`);
    }
  }

  /**
   * Get transactions
   */
  static async getTransactions(userId, options = {}) {
    try {
      const {
        type, // 'buyer' or 'seller'
        status,
        startDate,
        endDate,
        page = 1,
        limit = 10,
        sortBy = 'createdAt',
        sortOrder = 'DESC'
      } = options;

      const offset = (page - 1) * limit;
      const where = {};

      // Add user filter
      if (type === 'buyer') {
        where.buyerId = userId;
      } else if (type === 'seller') {
        where.sellerId = userId;
      } else {
        where[Op.or] = [
          { buyerId: userId },
          { sellerId: userId }
        ];
      }

      // Add other filters
      if (status) where.status = status;
      if (startDate || endDate) {
        where.createdAt = {};
        if (startDate) where.createdAt[Op.gte] = startDate;
        if (endDate) where.createdAt[Op.lte] = endDate;
      }

      const { count, rows } = await Transaction.findAndCountAll({
        where,
        include: [
          {
            model: ProductListing,
            as: 'listing',
            include: [
              {
                model: Crop,
                as: 'crop',
                attributes: ['id', 'name', 'nameAmharic', 'nameOromo']
              }
            ]
          },
          {
            model: User,
            as: 'buyer',
            attributes: ['id', 'username', 'phone', 'email']
          },
          {
            model: User,
            as: 'seller',
            attributes: ['id', 'username', 'phone', 'email']
          }
        ],
        order: [[sortBy, sortOrder]],
        limit: parseInt(limit),
        offset: parseInt(offset)
      });

      return {
        transactions: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(count / limit)
        }
      };
    } catch (error) {
      throw new Error(`Failed to get transactions: ${error.message}`);
    }
  }

  /**
   * Update transaction status
   */
  static async updateTransactionStatus(transactionId, status, userId) {
    try {
      const transaction = await Transaction.findByPk(transactionId);

      if (!transaction) {
        throw new Error('Transaction not found');
      }

      // Check if user is involved in the transaction
      if (transaction.buyerId !== userId && transaction.sellerId !== userId) {
        throw new Error('Access denied');
      }

      await transaction.update({ status });

      // Load updated transaction with associations
      const updatedTransaction = await Transaction.findByPk(transactionId, {
        include: [
          {
            model: ProductListing,
            as: 'listing',
            include: [
              {
                model: Crop,
                as: 'crop',
                attributes: ['id', 'name', 'nameAmharic', 'nameOromo']
              }
            ]
          },
          {
            model: User,
            as: 'buyer',
            attributes: ['id', 'username', 'phone', 'email']
          },
          {
            model: User,
            as: 'seller',
            attributes: ['id', 'username', 'phone', 'email']
          }
        ]
      });

      return updatedTransaction;
    } catch (error) {
      throw new Error(`Transaction status update failed: ${error.message}`);
    }
  }

  /**
   * Get market statistics
   */
  static async getMarketStatistics(options = {}) {
    try {
      const { regionId, startDate, endDate } = options;
      const where = {};

      if (regionId) where.regionId = regionId;
      if (startDate || endDate) {
        where.date = {};
        if (startDate) where.date[Op.gte] = startDate;
        if (endDate) where.date[Op.lte] = endDate;
      }

      // Get price statistics by crop
      const priceStats = await MarketPrice.findAll({
        where,
        include: [
          {
            model: Crop,
            as: 'crop',
            attributes: ['id', 'name', 'nameAmharic', 'nameOromo']
          }
        ],
        attributes: [
          'cropId',
          [MarketPrice.sequelize.fn('AVG', MarketPrice.sequelize.col('pricePerUnit')), 'avgPrice'],
          [MarketPrice.sequelize.fn('MIN', MarketPrice.sequelize.col('pricePerUnit')), 'minPrice'],
          [MarketPrice.sequelize.fn('MAX', MarketPrice.sequelize.col('pricePerUnit')), 'maxPrice'],
          [MarketPrice.sequelize.fn('COUNT', MarketPrice.sequelize.col('id')), 'recordCount']
        ],
        group: ['cropId', 'Crop.id', 'Crop.name', 'Crop.nameAmharic', 'Crop.nameOromo']
      });

      // Get transaction statistics
      const transactionStats = await Transaction.findAll({
        where: {
          ...(startDate || endDate ? {
            createdAt: {
              ...(startDate ? { [Op.gte]: startDate } : {}),
              ...(endDate ? { [Op.lte]: endDate } : {})
            }
          } : {})
        },
        attributes: [
          [Transaction.sequelize.fn('COUNT', Transaction.sequelize.col('id')), 'totalTransactions'],
          [Transaction.sequelize.fn('SUM', Transaction.sequelize.col('totalAmount')), 'totalVolume'],
          [Transaction.sequelize.fn('AVG', Transaction.sequelize.col('totalAmount')), 'avgTransactionValue']
        ]
      });

      // Get listing statistics
      const listingStats = await ProductListing.findAll({
        where: {
          status: 'active',
          ...(startDate || endDate ? {
            createdAt: {
              ...(startDate ? { [Op.gte]: startDate } : {}),
              ...(endDate ? { [Op.lte]: endDate } : {})
            }
          } : {})
        },
        attributes: [
          [ProductListing.sequelize.fn('COUNT', ProductListing.sequelize.col('id')), 'totalListings'],
          [ProductListing.sequelize.fn('SUM', ProductListing.sequelize.col('availableQuantity')), 'totalAvailableQuantity']
        ]
      });

      return {
        priceStatistics: priceStats,
        transactionStatistics: transactionStats[0] || {},
        listingStatistics: listingStats[0] || {},
        period: {
          startDate,
          endDate
        },
        generatedAt: new Date()
      };
    } catch (error) {
      throw new Error(`Failed to get market statistics: ${error.message}`);
    }
  }

  /**
   * Get price trends
   */
  static async getPriceTrends(cropId, regionId, days = 30) {
    try {
      const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
      
      const where = {
        date: {
          [Op.gte]: startDate
        }
      };

      if (cropId) where.cropId = cropId;
      if (regionId) where.regionId = regionId;

      const trends = await MarketPrice.findAll({
        where,
        include: [
          {
            model: Crop,
            as: 'crop',
            attributes: ['id', 'name', 'nameAmharic', 'nameOromo']
          }
        ],
        order: [['date', 'ASC']]
      });

      // Group by date and calculate daily averages
      const dailyTrends = {};
      trends.forEach(price => {
        const date = price.date.toISOString().split('T')[0];
        if (!dailyTrends[date]) {
          dailyTrends[date] = {
            date,
            prices: [],
            avgPrice: 0
          };
        }
        dailyTrends[date].prices.push(price.pricePerUnit);
      });

      // Calculate daily averages
      Object.keys(dailyTrends).forEach(date => {
        const prices = dailyTrends[date].prices;
        dailyTrends[date].avgPrice = prices.reduce((sum, price) => sum + price, 0) / prices.length;
        dailyTrends[date].minPrice = Math.min(...prices);
        dailyTrends[date].maxPrice = Math.max(...prices);
        delete dailyTrends[date].prices;
      });

      return {
        crop: trends[0]?.crop || null,
        trends: Object.values(dailyTrends),
        period: {
          startDate,
          endDate: new Date(),
          days
        },
        generatedAt: new Date()
      };
    } catch (error) {
      throw new Error(`Failed to get price trends: ${error.message}`);
    }
  }

  /**
   * Store market price data
   */
  static async storeMarketPrice(priceData, userId) {
    try {
      const price = await MarketPrice.create({
        ...priceData,
        dataSource: 'manual',
        quality: 'good'
      });

      return price;
    } catch (error) {
      throw new Error(`Failed to store market price: ${error.message}`);
    }
  }
}

module.exports = MarketService;

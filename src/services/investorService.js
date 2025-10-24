/**
 * Investor Service
 * Handles business logic for investor operations
 */

const { User, Farm, Product, Land, Transaction, Order, LandInquiry, Role, UserRole } = require('../models');
const { Op } = require('sequelize');
const bcrypt = require('bcryptjs');
const paymentService = require('./paymentService');

class InvestorService {
  /**
   * Register a new investor
   */
  async registerInvestor(investorData) {
    try {
      // Check if user already exists
      const existingUser = await User.findOne({
        where: {
          [Op.or]: [
            { email: investorData.email },
            { phone: investorData.phone }
          ]
        }
      });

      if (existingUser) {
        throw new Error('User with this email or phone already exists');
      }

      // Create user account
      const hashedPassword = await bcrypt.hash(investorData.password, 12);
      
      const user = await User.create({
        firstName: investorData.firstName,
        lastName: investorData.lastName,
        email: investorData.email,
        phone: investorData.phone,
        password: hashedPassword,
        isActive: true,
        isVerified: false // Will be verified through email/SMS
      });

      // Assign investor role
      const investorRole = await Role.findOne({ where: { name: 'investor' } });
      if (investorRole) {
        await UserRole.create({
          userId: user.id,
          roleId: investorRole.id
        });
      }

      return {
        user: {
          id: user.id,
          firstName: user.firstName,
          lastName: user.lastName,
          email: user.email,
          phone: user.phone,
          isActive: user.isActive,
          isVerified: user.isVerified
        },
        message: 'Investor registered successfully. Please verify your account.'
      };
    } catch (error) {
      throw new Error(`Failed to register investor: ${error.message}`);
    }
  }

  /**
   * Get investor profile
   */
  async getInvestorProfile(investorId) {
    try {
      const user = await User.findByPk(investorId, {
        include: [{
          model: Role,
          as: 'roles',
          where: { name: 'investor' }
        }]
      });

      if (!user) {
        throw new Error('Investor not found');
      }

      return {
        id: user.id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        phone: user.phone,
        isActive: user.isActive,
        isVerified: user.isVerified,
        createdAt: user.createdAt
      };
    } catch (error) {
      throw new Error(`Failed to get investor profile: ${error.message}`);
    }
  }

  /**
   * Browse available products
   */
  async browseProducts(options = {}) {
    try {
      const {
        page = 1,
        limit = 20,
        category,
        subcategory,
        minPrice,
        maxPrice,
        qualityGrade,
        organic,
        certified,
        region,
        zone,
        search
      } = options;

      const offset = (page - 1) * limit;
      const whereClause = {
        isActive: true,
        isAvailable: true
      };

      if (category) whereClause.category = category;
      if (subcategory) whereClause.subcategory = subcategory;
      if (qualityGrade) whereClause.qualityGrade = qualityGrade;
      if (organic !== undefined) whereClause.organic = organic;
      if (certified !== undefined) whereClause.certified = certified;

      if (minPrice || maxPrice) {
        whereClause.pricePerUnit = {};
        if (minPrice) whereClause.pricePerUnit[Op.gte] = minPrice;
        if (maxPrice) whereClause.pricePerUnit[Op.lte] = maxPrice;
      }

      if (search) {
        whereClause[Op.or] = [
          { name: { [Op.iLike]: `%${search}%` } },
          { description: { [Op.iLike]: `%${search}%` } }
        ];
      }

      const products = await Product.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: Farm,
            as: 'farm',
            include: [
              {
                model: User,
                as: 'owner',
                attributes: ['firstName', 'lastName', 'phone']
              }
            ]
          }
        ],
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['createdAt', 'DESC']]
      });

      return {
        products: products.rows,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(products.count / limit),
          totalItems: products.count,
          itemsPerPage: parseInt(limit)
        }
      };
    } catch (error) {
      throw new Error(`Failed to browse products: ${error.message}`);
    }
  }

  /**
   * Browse available lands
   */
  async browseLands(options = {}) {
    try {
      const {
        page = 1,
        limit = 20,
        landType,
        listingType,
        minSize,
        maxSize,
        minPrice,
        maxPrice,
        soilQuality,
        waterAvailability,
        irrigation,
        region,
        zone,
        search
      } = options;

      const offset = (page - 1) * limit;
      const whereClause = {
        isActive: true,
        isAvailable: true
      };

      if (landType) whereClause.landType = landType;
      if (listingType) whereClause.listingType = listingType;
      if (soilQuality) whereClause.soilQuality = soilQuality;
      if (waterAvailability) whereClause.waterAvailability = waterAvailability;
      if (irrigation !== undefined) whereClause.irrigation = irrigation;

      if (minSize || maxSize) {
        whereClause.size = {};
        if (minSize) whereClause.size[Op.gte] = minSize;
        if (maxSize) whereClause.size[Op.lte] = maxSize;
      }

      if (minPrice || maxPrice) {
        if (listingType === 'rental') {
          whereClause.rentalPricePerMonth = {};
          if (minPrice) whereClause.rentalPricePerMonth[Op.gte] = minPrice;
          if (maxPrice) whereClause.rentalPricePerMonth[Op.lte] = maxPrice;
        } else if (listingType === 'sale') {
          whereClause.totalPrice = {};
          if (minPrice) whereClause.totalPrice[Op.gte] = minPrice;
          if (maxPrice) whereClause.totalPrice[Op.lte] = maxPrice;
        } else if (listingType === 'investment') {
          whereClause.investmentAmount = {};
          if (minPrice) whereClause.investmentAmount[Op.gte] = minPrice;
          if (maxPrice) whereClause.investmentAmount[Op.lte] = maxPrice;
        }
      }

      if (search) {
        whereClause[Op.or] = [
          { title: { [Op.iLike]: `%${search}%` } },
          { description: { [Op.iLike]: `%${search}%` } }
        ];
      }

      const lands = await Land.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: Farm,
            as: 'farm',
            include: [
              {
                model: User,
                as: 'owner',
                attributes: ['firstName', 'lastName', 'phone']
              }
            ]
          }
        ],
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['createdAt', 'DESC']]
      });

      return {
        lands: lands.rows,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(lands.count / limit),
          totalItems: lands.count,
          itemsPerPage: parseInt(limit)
        }
      };
    } catch (error) {
      throw new Error(`Failed to browse lands: ${error.message}`);
    }
  }

  /**
   * Purchase products
   */
  async purchaseProducts(investorId, orderData) {
    try {
      const { items, shippingAddress, paymentMethod, phoneNumber } = orderData;

      if (!items || items.length === 0) {
        throw new Error('No items in order');
      }

      // Validate products and calculate totals
      let subtotal = 0;
      const orderItems = [];

      for (const item of items) {
        const product = await Product.findByPk(item.productId, {
          include: [{ model: Farm, as: 'farm' }]
        });

        if (!product) {
          throw new Error(`Product with ID ${item.productId} not found`);
        }

        if (!product.isAvailable || !product.isActive) {
          throw new Error(`Product ${product.name} is not available`);
        }

        if (product.quantity < item.quantity) {
          throw new Error(`Insufficient quantity for product ${product.name}`);
        }

        const itemTotal = product.pricePerUnit * item.quantity;
        subtotal += itemTotal;

        orderItems.push({
          productId: product.id,
          quantity: item.quantity,
          unitPrice: product.pricePerUnit,
          totalPrice: itemTotal,
          farmId: product.farmId
        });
      }

      // Create order
      const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      const order = await Order.create({
        orderNumber,
        buyerId: investorId,
        farmId: orderItems[0].farmId, // Assuming all items from same farm
        status: 'pending',
        subtotal,
        tax: 0, // Calculate tax if needed
        shipping: 0, // Calculate shipping if needed
        total: subtotal,
        paymentMethod,
        paymentStatus: 'pending',
        shippingAddress
      });

      // Create order items
      for (const item of orderItems) {
        await OrderItem.create({
          orderId: order.id,
          ...item
        });
      }

      // Process payment
      const paymentResult = await paymentService.processPayment({
        gateway: paymentMethod,
        amount: order.total,
        currency: 'ETB',
        phoneNumber,
        reference: orderNumber,
        description: `Order ${orderNumber} - Farm Products`
      });

      if (paymentResult.success) {
        await order.update({
          paymentStatus: 'processing',
          status: 'confirmed'
        });

        // Update product quantities
        for (const item of orderItems) {
          const product = await Product.findByPk(item.productId);
          await product.update({
            quantity: product.quantity - item.quantity
          });
        }

        // Create transaction record
        await Transaction.create({
          transactionNumber: paymentResult.transactionId || orderNumber,
          buyerId: investorId,
          sellerId: orderItems[0].farmId, // Get actual seller ID
          farmId: orderItems[0].farmId,
          transactionType: 'product_purchase',
          status: 'processing',
          amount: order.total,
          paymentMethod,
          paymentReference: paymentResult.reference,
          paymentStatus: 'processing',
          deliveryAddress: shippingAddress
        });
      }

      return {
        order,
        paymentResult,
        message: 'Order placed successfully'
      };
    } catch (error) {
      throw new Error(`Failed to purchase products: ${error.message}`);
    }
  }

  /**
   * Rent land
   */
  async rentLand(investorId, landId, rentalData) {
    try {
      const { duration, startDate, paymentMethod, phoneNumber } = rentalData;

      const land = await Land.findByPk(landId, {
        include: [{ model: Farm, as: 'farm' }]
      });

      if (!land) {
        throw new Error('Land not found');
      }

      if (!land.isAvailable || !land.isActive) {
        throw new Error('Land is not available for rental');
      }

      if (land.listingType !== 'rental') {
        throw new Error('Land is not available for rental');
      }

      if (duration < land.minimumRentalPeriod) {
        throw new Error(`Minimum rental period is ${land.minimumRentalPeriod} months`);
      }

      if (land.maximumRentalPeriod && duration > land.maximumRentalPeriod) {
        throw new Error(`Maximum rental period is ${land.maximumRentalPeriod} months`);
      }

      const totalAmount = land.rentalPricePerMonth * duration;
      const endDate = new Date(startDate);
      endDate.setMonth(endDate.getMonth() + duration);

      // Process payment
      const paymentResult = await paymentService.processPayment({
        gateway: paymentMethod,
        amount: totalAmount,
        currency: 'ETB',
        phoneNumber,
        reference: `RENT-${Date.now()}`,
        description: `Land rental - ${land.title}`
      });

      if (paymentResult.success) {
        // Create transaction record
        const transaction = await Transaction.create({
          transactionNumber: paymentResult.transactionId || `RENT-${Date.now()}`,
          buyerId: investorId,
          sellerId: land.farm.ownerId,
          farmId: land.farmId,
          landId: land.id,
          transactionType: 'land_rental',
          status: 'processing',
          amount: totalAmount,
          duration,
          startDate,
          endDate,
          paymentMethod,
          paymentReference: paymentResult.reference,
          paymentStatus: 'processing'
        });

        // Update land availability
        await land.update({ isAvailable: false });

        return {
          transaction,
          paymentResult,
          message: 'Land rental successful'
        };
      } else {
        throw new Error('Payment failed');
      }
    } catch (error) {
      throw new Error(`Failed to rent land: ${error.message}`);
    }
  }

  /**
   * Invest in farm
   */
  async investInFarm(investorId, landId, investmentData) {
    try {
      const { amount, paymentMethod, phoneNumber, terms } = investmentData;

      const land = await Land.findByPk(landId, {
        include: [{ model: Farm, as: 'farm' }]
      });

      if (!land) {
        throw new Error('Land not found');
      }

      if (!land.isAvailable || !land.isActive) {
        throw new Error('Land is not available for investment');
      }

      if (land.listingType !== 'investment') {
        throw new Error('Land is not available for investment');
      }

      if (amount < land.investmentAmount) {
        throw new Error(`Minimum investment amount is ${land.investmentAmount} ETB`);
      }

      // Process payment
      const paymentResult = await paymentService.processPayment({
        gateway: paymentMethod,
        amount: amount,
        currency: 'ETB',
        phoneNumber,
        reference: `INV-${Date.now()}`,
        description: `Farm investment - ${land.title}`
      });

      if (paymentResult.success) {
        // Create transaction record
        const transaction = await Transaction.create({
          transactionNumber: paymentResult.transactionId || `INV-${Date.now()}`,
          buyerId: investorId,
          sellerId: land.farm.ownerId,
          farmId: land.farmId,
          landId: land.id,
          transactionType: 'farm_investment',
          status: 'processing',
          amount: amount,
          paymentMethod,
          paymentReference: paymentResult.reference,
          paymentStatus: 'processing',
          terms: terms
        });

        return {
          transaction,
          paymentResult,
          message: 'Farm investment successful'
        };
      } else {
        throw new Error('Payment failed');
      }
    } catch (error) {
      throw new Error(`Failed to invest in farm: ${error.message}`);
    }
  }

  /**
   * Make land inquiry
   */
  async makeLandInquiry(investorId, landId, inquiryData) {
    try {
      const land = await Land.findByPk(landId);
      if (!land) {
        throw new Error('Land not found');
      }

      const inquiry = await LandInquiry.create({
        landId,
        inquirerId: investorId,
        inquiryType: inquiryData.inquiryType,
        message: inquiryData.message,
        proposedAmount: inquiryData.proposedAmount,
        proposedDuration: inquiryData.proposedDuration,
        contactPreference: inquiryData.contactPreference || 'phone'
      });

      return await LandInquiry.findByPk(inquiry.id, {
        include: [
          {
            model: Land,
            as: 'land',
            include: [{ model: Farm, as: 'farm' }]
          },
          {
            model: User,
            as: 'inquirer',
            attributes: ['firstName', 'lastName', 'email', 'phone']
          }
        ]
      });
    } catch (error) {
      throw new Error(`Failed to make land inquiry: ${error.message}`);
    }
  }

  /**
   * Get investor portfolio
   */
  async getInvestorPortfolio(investorId) {
    try {
      // Get purchase history
      const purchases = await Transaction.findAll({
        where: {
          buyerId: investorId,
          transactionType: 'product_purchase'
        },
        include: [
          {
            model: Product,
            as: 'product',
            attributes: ['name', 'category', 'pricePerUnit']
          },
          {
            model: Farm,
            as: 'farm',
            include: [{ model: User, as: 'owner', attributes: ['firstName', 'lastName'] }]
          }
        ],
        order: [['createdAt', 'DESC']]
      });

      // Get rental history
      const rentals = await Transaction.findAll({
        where: {
          buyerId: investorId,
          transactionType: 'land_rental'
        },
        include: [
          {
            model: Land,
            as: 'land',
            attributes: ['title', 'landType', 'size', 'rentalPricePerMonth']
          },
          {
            model: Farm,
            as: 'farm',
            include: [{ model: User, as: 'owner', attributes: ['firstName', 'lastName'] }]
          }
        ],
        order: [['createdAt', 'DESC']]
      });

      // Get investment history
      const investments = await Transaction.findAll({
        where: {
          buyerId: investorId,
          transactionType: 'farm_investment'
        },
        include: [
          {
            model: Land,
            as: 'land',
            attributes: ['title', 'landType', 'size', 'investmentAmount', 'expectedROI']
          },
          {
            model: Farm,
            as: 'farm',
            include: [{ model: User, as: 'owner', attributes: ['firstName', 'lastName'] }]
          }
        ],
        order: [['createdAt', 'DESC']]
      });

      // Get active inquiries
      const inquiries = await LandInquiry.findAll({
        where: {
          inquirerId: investorId,
          status: { [Op.in]: ['pending', 'responded', 'negotiating'] }
        },
        include: [
          {
            model: Land,
            as: 'land',
            attributes: ['title', 'landType', 'listingType']
          }
        ],
        order: [['createdAt', 'DESC']]
      });

      // Calculate totals
      const totalSpent = await Transaction.sum('amount', {
        where: {
          buyerId: investorId,
          status: 'completed'
        }
      });

      const totalPurchases = purchases.length;
      const totalRentals = rentals.length;
      const totalInvestments = investments.length;

      return {
        summary: {
          totalSpent: totalSpent || 0,
          totalPurchases,
          totalRentals,
          totalInvestments,
          activeInquiries: inquiries.length
        },
        purchases,
        rentals,
        investments,
        inquiries
      };
    } catch (error) {
      throw new Error(`Failed to get investor portfolio: ${error.message}`);
    }
  }

  /**
   * Get investor dashboard
   */
  async getInvestorDashboard(investorId) {
    try {
      const portfolio = await this.getInvestorPortfolio(investorId);

      // Get recent activity
      const recentTransactions = await Transaction.findAll({
        where: { buyerId: investorId },
        include: [
          {
            model: Product,
            as: 'product',
            attributes: ['name', 'category']
          },
          {
            model: Land,
            as: 'land',
            attributes: ['title', 'landType']
          }
        ],
        limit: 5,
        order: [['createdAt', 'DESC']]
      });

      // Get monthly spending
      const currentMonth = new Date();
      currentMonth.setDate(1);
      const monthlySpending = await Transaction.sum('amount', {
        where: {
          buyerId: investorId,
          status: 'completed',
          createdAt: { [Op.gte]: currentMonth }
        }
      });

      return {
        portfolio: portfolio.summary,
        recentTransactions,
        monthlySpending: monthlySpending || 0,
        activeInquiries: portfolio.inquiries
      };
    } catch (error) {
      throw new Error(`Failed to get investor dashboard: ${error.message}`);
    }
  }
}

module.exports = new InvestorService();

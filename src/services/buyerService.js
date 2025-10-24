/**
 * Buyer Service
 * Handles business logic for buyer operations
 */

const { User, Product, Order, OrderItem, Transaction, Role, UserRole } = require('../models');
const { Op } = require('sequelize');
const bcrypt = require('bcryptjs');
const paymentService = require('./paymentService');

class BuyerService {
  /**
   * Register a new buyer
   */
  async registerBuyer(buyerData) {
    try {
      // Check if user already exists
      const existingUser = await User.findOne({
        where: {
          [Op.or]: [
            { email: buyerData.email },
            { phone: buyerData.phone }
          ]
        }
      });

      if (existingUser) {
        throw new Error('User with this email or phone already exists');
      }

      // Create user account
      const hashedPassword = await bcrypt.hash(buyerData.password, 12);
      
      const user = await User.create({
        firstName: buyerData.firstName,
        lastName: buyerData.lastName,
        email: buyerData.email,
        phone: buyerData.phone,
        password: hashedPassword,
        isActive: true,
        isVerified: false // Will be verified through email/SMS
      });

      // Assign buyer role
      const buyerRole = await Role.findOne({ where: { name: 'buyer' } });
      if (buyerRole) {
        await UserRole.create({
          userId: user.id,
          roleId: buyerRole.id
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
        message: 'Buyer registered successfully. Please verify your account.'
      };
    } catch (error) {
      throw new Error(`Failed to register buyer: ${error.message}`);
    }
  }

  /**
   * Get buyer profile
   */
  async getBuyerProfile(buyerId) {
    try {
      const user = await User.findByPk(buyerId, {
        include: [{
          model: Role,
          as: 'roles',
          where: { name: 'buyer' }
        }]
      });

      if (!user) {
        throw new Error('Buyer not found');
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
      throw new Error(`Failed to get buyer profile: ${error.message}`);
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
   * Get product details
   */
  async getProductDetails(productId) {
    try {
      const product = await Product.findByPk(productId, {
        include: [
          {
            model: Farm,
            as: 'farm',
            include: [
              {
                model: User,
                as: 'owner',
                attributes: ['firstName', 'lastName', 'phone', 'email']
              }
            ]
          }
        ]
      });

      if (!product) {
        throw new Error('Product not found');
      }

      if (!product.isActive || !product.isAvailable) {
        throw new Error('Product is not available');
      }

      return product;
    } catch (error) {
      throw new Error(`Failed to get product details: ${error.message}`);
    }
  }

  /**
   * Purchase products
   */
  async purchaseProducts(buyerId, orderData) {
    try {
      const { items, shippingAddress, paymentMethod, phoneNumber } = orderData;

      if (!items || items.length === 0) {
        throw new Error('No items in order');
      }

      // Validate products and calculate totals
      let subtotal = 0;
      const orderItems = [];
      const farmIds = new Set();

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

        if (product.minOrderQuantity && item.quantity < product.minOrderQuantity) {
          throw new Error(`Minimum order quantity for ${product.name} is ${product.minOrderQuantity}`);
        }

        if (product.maxOrderQuantity && item.quantity > product.maxOrderQuantity) {
          throw new Error(`Maximum order quantity for ${product.name} is ${product.maxOrderQuantity}`);
        }

        const itemTotal = product.pricePerUnit * item.quantity;
        subtotal += itemTotal;
        farmIds.add(product.farmId);

        orderItems.push({
          productId: product.id,
          quantity: item.quantity,
          unitPrice: product.pricePerUnit,
          totalPrice: itemTotal,
          farmId: product.farmId
        });
      }

      // Check if all items are from the same farm
      if (farmIds.size > 1) {
        throw new Error('All items must be from the same farm');
      }

      // Create order
      const orderNumber = `ORD-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
      const order = await Order.create({
        orderNumber,
        buyerId: buyerId,
        farmId: Array.from(farmIds)[0],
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
        const farm = await Farm.findByPk(order.farmId);
        await Transaction.create({
          transactionNumber: paymentResult.transactionId || orderNumber,
          buyerId: buyerId,
          sellerId: farm.ownerId,
          farmId: order.farmId,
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
   * Get order history
   */
  async getOrderHistory(buyerId, options = {}) {
    try {
      const {
        page = 1,
        limit = 20,
        status,
        paymentStatus
      } = options;

      const offset = (page - 1) * limit;
      const whereClause = { buyerId: buyerId };

      if (status) whereClause.status = status;
      if (paymentStatus) whereClause.paymentStatus = paymentStatus;

      const orders = await Order.findAndCountAll({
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
          },
          {
            model: OrderItem,
            as: 'items',
            include: [
              {
                model: Product,
                as: 'product',
                attributes: ['name', 'category', 'unit']
              }
            ]
          }
        ],
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['createdAt', 'DESC']]
      });

      return {
        orders: orders.rows,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(orders.count / limit),
          totalItems: orders.count,
          itemsPerPage: parseInt(limit)
        }
      };
    } catch (error) {
      throw new Error(`Failed to get order history: ${error.message}`);
    }
  }

  /**
   * Get order details
   */
  async getOrderDetails(orderId, buyerId) {
    try {
      const order = await Order.findOne({
        where: { id: orderId, buyerId: buyerId },
        include: [
          {
            model: Farm,
            as: 'farm',
            include: [
              {
                model: User,
                as: 'owner',
                attributes: ['firstName', 'lastName', 'phone', 'email']
              }
            ]
          },
          {
            model: OrderItem,
            as: 'items',
            include: [
              {
                model: Product,
                as: 'product',
                attributes: ['name', 'category', 'unit', 'description', 'images']
              }
            ]
          }
        ]
      });

      if (!order) {
        throw new Error('Order not found');
      }

      return order;
    } catch (error) {
      throw new Error(`Failed to get order details: ${error.message}`);
    }
  }

  /**
   * Cancel order
   */
  async cancelOrder(orderId, buyerId) {
    try {
      const order = await Order.findOne({
        where: { id: orderId, buyerId: buyerId }
      });

      if (!order) {
        throw new Error('Order not found');
      }

      if (order.status === 'cancelled') {
        throw new Error('Order is already cancelled');
      }

      if (['shipped', 'delivered'].includes(order.status)) {
        throw new Error('Cannot cancel order that has been shipped or delivered');
      }

      // Update order status
      await order.update({
        status: 'cancelled',
        paymentStatus: 'refunded'
      });

      // Restore product quantities
      const orderItems = await OrderItem.findAll({
        where: { orderId: orderId }
      });

      for (const item of orderItems) {
        const product = await Product.findByPk(item.productId);
        await product.update({
          quantity: product.quantity + item.quantity
        });
      }

      // Update transaction status
      await Transaction.update(
        { status: 'cancelled', paymentStatus: 'refunded' },
        { where: { transactionNumber: order.orderNumber } }
      );

      return {
        order,
        message: 'Order cancelled successfully'
      };
    } catch (error) {
      throw new Error(`Failed to cancel order: ${error.message}`);
    }
  }

  /**
   * Get purchase history
   */
  async getPurchaseHistory(buyerId, options = {}) {
    try {
      const {
        page = 1,
        limit = 20,
        status,
        startDate,
        endDate
      } = options;

      const offset = (page - 1) * limit;
      const whereClause = {
        buyerId: buyerId,
        transactionType: 'product_purchase'
      };

      if (status) whereClause.status = status;
      if (startDate || endDate) {
        whereClause.createdAt = {};
        if (startDate) whereClause.createdAt[Op.gte] = startDate;
        if (endDate) whereClause.createdAt[Op.lte] = endDate;
      }

      const transactions = await Transaction.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: Product,
            as: 'product',
            attributes: ['name', 'category', 'unit']
          },
          {
            model: Farm,
            as: 'farm',
            include: [
              {
                model: User,
                as: 'owner',
                attributes: ['firstName', 'lastName']
              }
            ]
          }
        ],
        limit: parseInt(limit),
        offset: parseInt(offset),
        order: [['createdAt', 'DESC']]
      });

      return {
        transactions: transactions.rows,
        pagination: {
          currentPage: parseInt(page),
          totalPages: Math.ceil(transactions.count / limit),
          totalItems: transactions.count,
          itemsPerPage: parseInt(limit)
        }
      };
    } catch (error) {
      throw new Error(`Failed to get purchase history: ${error.message}`);
    }
  }

  /**
   * Get buyer dashboard
   */
  async getBuyerDashboard(buyerId) {
    try {
      // Get order statistics
      const totalOrders = await Order.count({
        where: { buyerId: buyerId }
      });

      const completedOrders = await Order.count({
        where: { buyerId: buyerId, status: 'delivered' }
      });

      const pendingOrders = await Order.count({
        where: { buyerId: buyerId, status: { [Op.in]: ['pending', 'confirmed', 'processing', 'shipped'] } }
      });

      // Get total spent
      const totalSpent = await Transaction.sum('amount', {
        where: {
          buyerId: buyerId,
          status: 'completed'
        }
      });

      // Get monthly spending
      const currentMonth = new Date();
      currentMonth.setDate(1);
      const monthlySpending = await Transaction.sum('amount', {
        where: {
          buyerId: buyerId,
          status: 'completed',
          createdAt: { [Op.gte]: currentMonth }
        }
      });

      // Get recent orders
      const recentOrders = await Order.findAll({
        where: { buyerId: buyerId },
        include: [
          {
            model: Farm,
            as: 'farm',
            include: [{ model: User, as: 'owner', attributes: ['firstName', 'lastName'] }]
          },
          {
            model: OrderItem,
            as: 'items',
            include: [{ model: Product, as: 'product', attributes: ['name', 'category'] }]
          }
        ],
        limit: 5,
        order: [['createdAt', 'DESC']]
      });

      // Get favorite categories
      const categoryStats = await Transaction.findAll({
        where: {
          buyerId: buyerId,
          status: 'completed'
        },
        include: [
          {
            model: Product,
            as: 'product',
            attributes: ['category']
          }
        ]
      });

      const categoryCounts = {};
      categoryStats.forEach(transaction => {
        if (transaction.product) {
          const category = transaction.product.category;
          categoryCounts[category] = (categoryCounts[category] || 0) + 1;
        }
      });

      const favoriteCategories = Object.entries(categoryCounts)
        .sort(([,a], [,b]) => b - a)
        .slice(0, 3)
        .map(([category, count]) => ({ category, count }));

      return {
        stats: {
          totalOrders,
          completedOrders,
          pendingOrders,
          totalSpent: totalSpent || 0,
          monthlySpending: monthlySpending || 0
        },
        recentOrders,
        favoriteCategories
      };
    } catch (error) {
      throw new Error(`Failed to get buyer dashboard: ${error.message}`);
    }
  }

  /**
   * Get available payment methods
   */
  async getPaymentMethods() {
    try {
      return paymentService.getSupportedPaymentMethods();
    } catch (error) {
      throw new Error(`Failed to get payment methods: ${error.message}`);
    }
  }
}

module.exports = new BuyerService();

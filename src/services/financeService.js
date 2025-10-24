const { Transaction, Subsidy, User, Farm, Crop, Livestock } = require('../models');
const { Op } = require('sequelize');

class FinanceService {
  /**
   * Create a financial transaction
   */
  static async createTransaction(transactionData, userId) {
    try {
      // Verify farm ownership if farmId is provided
      if (transactionData.farmId) {
        const farm = await Farm.findByPk(transactionData.farmId);
        if (!farm || farm.ownerId !== userId) {
          throw new Error('Farm not found or access denied');
        }
      }

      const transaction = await Transaction.create({
        ...transactionData,
        userId,
        status: 'pending'
      });

      // Load transaction with associations
      const transactionWithAssociations = await Transaction.findByPk(transaction.id, {
        include: [
          {
            model: Farm,
            as: 'farm',
            attributes: ['id', 'name', 'location']
          },
          {
            model: User,
            as: 'user',
            attributes: ['id', 'username', 'email']
          }
        ]
      });

      return transactionWithAssociations;
    } catch (error) {
      throw new Error(`Transaction creation failed: ${error.message}`);
    }
  }

  /**
   * Get transactions for a user
   */
  static async getTransactions(userId, options = {}) {
    try {
      const {
        farmId,
        type,
        category,
        startDate,
        endDate,
        page = 1,
        limit = 10,
        sortBy = 'date',
        sortOrder = 'DESC'
      } = options;

      const offset = (page - 1) * limit;
      const where = { userId };

      // Add filters
      if (farmId) where.farmId = farmId;
      if (type) where.type = type;
      if (category) where.category = category;
      if (startDate || endDate) {
        where.date = {};
        if (startDate) where.date[Op.gte] = startDate;
        if (endDate) where.date[Op.lte] = endDate;
      }

      const { count, rows } = await Transaction.findAndCountAll({
        where,
        include: [
          {
            model: Farm,
            as: 'farm',
            attributes: ['id', 'name', 'location']
          },
          {
            model: User,
            as: 'user',
            attributes: ['id', 'username', 'email']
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
   * Get transaction by ID
   */
  static async getTransactionById(transactionId, userId) {
    try {
      const transaction = await Transaction.findByPk(transactionId, {
        include: [
          {
            model: Farm,
            as: 'farm',
            attributes: ['id', 'name', 'location', 'ownerId']
          },
          {
            model: User,
            as: 'user',
            attributes: ['id', 'username', 'email']
          }
        ]
      });

      if (!transaction) {
        throw new Error('Transaction not found');
      }

      // Check ownership
      if (transaction.userId !== userId) {
        throw new Error('Access denied');
      }

      return transaction;
    } catch (error) {
      throw new Error(`Failed to get transaction: ${error.message}`);
    }
  }

  /**
   * Update transaction
   */
  static async updateTransaction(transactionId, updateData, userId) {
    try {
      const transaction = await Transaction.findByPk(transactionId);

      if (!transaction) {
        throw new Error('Transaction not found');
      }

      // Check ownership
      if (transaction.userId !== userId) {
        throw new Error('Access denied');
      }

      await transaction.update(updateData);

      // Return updated transaction with associations
      return await this.getTransactionById(transactionId, userId);
    } catch (error) {
      throw new Error(`Transaction update failed: ${error.message}`);
    }
  }

  /**
   * Delete transaction
   */
  static async deleteTransaction(transactionId, userId) {
    try {
      const transaction = await Transaction.findByPk(transactionId);

      if (!transaction) {
        throw new Error('Transaction not found');
      }

      // Check ownership
      if (transaction.userId !== userId) {
        throw new Error('Access denied');
      }

      await transaction.destroy();

      return { message: 'Transaction deleted successfully' };
    } catch (error) {
      throw new Error(`Transaction deletion failed: ${error.message}`);
    }
  }

  /**
   * Get financial summary
   */
  static async getFinancialSummary(userId, options = {}) {
    try {
      const { farmId, startDate, endDate } = options;
      const where = { userId };

      if (farmId) where.farmId = farmId;
      if (startDate || endDate) {
        where.date = {};
        if (startDate) where.date[Op.gte] = startDate;
        if (endDate) where.date[Op.lte] = endDate;
      }

      // Get income summary
      const incomeSummary = await Transaction.findAll({
        where: {
          ...where,
          type: 'income'
        },
        attributes: [
          [Transaction.sequelize.fn('SUM', Transaction.sequelize.col('amount')), 'totalIncome'],
          [Transaction.sequelize.fn('COUNT', Transaction.sequelize.col('id')), 'incomeCount']
        ]
      });

      // Get expense summary
      const expenseSummary = await Transaction.findAll({
        where: {
          ...where,
          type: 'expense'
        },
        attributes: [
          [Transaction.sequelize.fn('SUM', Transaction.sequelize.col('amount')), 'totalExpenses'],
          [Transaction.sequelize.fn('COUNT', Transaction.sequelize.col('id')), 'expenseCount']
        ]
      });

      // Get category breakdown
      const categoryBreakdown = await Transaction.findAll({
        where,
        attributes: [
          'category',
          'type',
          [Transaction.sequelize.fn('SUM', Transaction.sequelize.col('amount')), 'totalAmount'],
          [Transaction.sequelize.fn('COUNT', Transaction.sequelize.col('id')), 'count']
        ],
        group: ['category', 'type']
      });

      // Get monthly trends
      const monthlyTrends = await Transaction.findAll({
        where,
        attributes: [
          [Transaction.sequelize.fn('DATE_TRUNC', 'month', Transaction.sequelize.col('date')), 'month'],
          'type',
          [Transaction.sequelize.fn('SUM', Transaction.sequelize.col('amount')), 'totalAmount']
        ],
        group: [Transaction.sequelize.fn('DATE_TRUNC', 'month', Transaction.sequelize.col('date')), 'type'],
        order: [[Transaction.sequelize.fn('DATE_TRUNC', 'month', Transaction.sequelize.col('date')), 'ASC']]
      });

      const totalIncome = parseFloat(incomeSummary[0]?.totalIncome || 0);
      const totalExpenses = parseFloat(expenseSummary[0]?.totalExpenses || 0);
      const netProfit = totalIncome - totalExpenses;

      return {
        summary: {
          totalIncome,
          totalExpenses,
          netProfit,
          incomeCount: parseInt(incomeSummary[0]?.incomeCount || 0),
          expenseCount: parseInt(expenseSummary[0]?.expenseCount || 0)
        },
        categoryBreakdown,
        monthlyTrends,
        period: {
          startDate,
          endDate
        },
        generatedAt: new Date()
      };
    } catch (error) {
      throw new Error(`Failed to get financial summary: ${error.message}`);
    }
  }

  /**
   * Get subsidy information
   */
  static async getSubsidies(options = {}) {
    try {
      const {
        type,
        status,
        regionId,
        page = 1,
        limit = 10,
        sortBy = 'createdAt',
        sortOrder = 'DESC'
      } = options;

      const offset = (page - 1) * limit;
      const where = {};

      // Add filters
      if (type) where.type = type;
      if (status) where.status = status;
      if (regionId) where.regionId = regionId;

      const { count, rows } = await Subsidy.findAndCountAll({
        where,
        order: [[sortBy, sortOrder]],
        limit: parseInt(limit),
        offset: parseInt(offset)
      });

      return {
        subsidies: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(count / limit)
        }
      };
    } catch (error) {
      throw new Error(`Failed to get subsidies: ${error.message}`);
    }
  }

  /**
   * Get subsidy by ID
   */
  static async getSubsidyById(subsidyId) {
    try {
      const subsidy = await Subsidy.findByPk(subsidyId);

      if (!subsidy) {
        throw new Error('Subsidy not found');
      }

      return subsidy;
    } catch (error) {
      throw new Error(`Failed to get subsidy: ${error.message}`);
    }
  }

  /**
   * Apply for subsidy
   */
  static async applyForSubsidy(subsidyId, applicationData, userId) {
    try {
      const subsidy = await Subsidy.findByPk(subsidyId);

      if (!subsidy) {
        throw new Error('Subsidy not found');
      }

      if (subsidy.status !== 'active') {
        throw new Error('Subsidy is not currently available');
      }

      // Check if user has already applied
      const existingApplication = await Transaction.findOne({
        where: {
          userId,
          category: 'subsidy',
          description: {
            [Op.like]: `%Subsidy ID: ${subsidyId}%`
          }
        }
      });

      if (existingApplication) {
        throw new Error('You have already applied for this subsidy');
      }

      // Create subsidy application transaction
      const application = await Transaction.create({
        userId,
        type: 'income',
        category: 'subsidy',
        amount: 0, // Will be updated when approved
        description: `Subsidy Application: ${subsidy.title} - Subsidy ID: ${subsidyId}`,
        date: new Date(),
        status: 'pending',
        metadata: {
          subsidyId,
          applicationData,
          appliedAt: new Date()
        }
      });

      return application;
    } catch (error) {
      throw new Error(`Subsidy application failed: ${error.message}`);
    }
  }

  /**
   * Get user's subsidy applications
   */
  static async getUserSubsidyApplications(userId, options = {}) {
    try {
      const {
        status,
        page = 1,
        limit = 10,
        sortBy = 'createdAt',
        sortOrder = 'DESC'
      } = options;

      const offset = (page - 1) * limit;
      const where = {
        userId,
        category: 'subsidy'
      };

      if (status) where.status = status;

      const { count, rows } = await Transaction.findAndCountAll({
        where,
        order: [[sortBy, sortOrder]],
        limit: parseInt(limit),
        offset: parseInt(offset)
      });

      return {
        applications: rows,
        pagination: {
          total: count,
          page: parseInt(page),
          limit: parseInt(limit),
          pages: Math.ceil(count / limit)
        }
      };
    } catch (error) {
      throw new Error(`Failed to get subsidy applications: ${error.message}`);
    }
  }

  /**
   * Get financial reports
   */
  static async getFinancialReports(userId, options = {}) {
    try {
      const { farmId, startDate, endDate, reportType = 'summary' } = options;
      const where = { userId };

      if (farmId) where.farmId = farmId;
      if (startDate || endDate) {
        where.date = {};
        if (startDate) where.date[Op.gte] = startDate;
        if (endDate) where.date[Op.lte] = endDate;
      }

      let report = {};

      switch (reportType) {
        case 'summary':
          report = await this.getFinancialSummary(userId, options);
          break;

        case 'income':
          const incomeTransactions = await Transaction.findAll({
            where: { ...where, type: 'income' },
            include: [
              {
                model: Farm,
                as: 'farm',
                attributes: ['id', 'name', 'location']
              }
            ],
            order: [['date', 'DESC']]
          });
          report = { incomeTransactions };
          break;

        case 'expense':
          const expenseTransactions = await Transaction.findAll({
            where: { ...where, type: 'expense' },
            include: [
              {
                model: Farm,
                as: 'farm',
                attributes: ['id', 'name', 'location']
              }
            ],
            order: [['date', 'DESC']]
          });
          report = { expenseTransactions };
          break;

        case 'profit_loss':
          const profitLossData = await Transaction.findAll({
            where,
            attributes: [
              [Transaction.sequelize.fn('DATE_TRUNC', 'month', Transaction.sequelize.col('date')), 'month'],
              'type',
              [Transaction.sequelize.fn('SUM', Transaction.sequelize.col('amount')), 'totalAmount']
            ],
            group: [Transaction.sequelize.fn('DATE_TRUNC', 'month', Transaction.sequelize.col('date')), 'type'],
            order: [[Transaction.sequelize.fn('DATE_TRUNC', 'month', Transaction.sequelize.col('date')), 'ASC']]
          });
          report = { profitLossData };
          break;

        default:
          throw new Error('Invalid report type');
      }

      return {
        reportType,
        data: report,
        period: {
          startDate,
          endDate
        },
        generatedAt: new Date()
      };
    } catch (error) {
      throw new Error(`Failed to get financial reports: ${error.message}`);
    }
  }

  /**
   * Get budget recommendations
   */
  static async getBudgetRecommendations(userId, farmId = null) {
    try {
      const where = { userId };
      if (farmId) where.farmId = farmId;

      // Get recent expenses to analyze spending patterns
      const recentExpenses = await Transaction.findAll({
        where: {
          ...where,
          type: 'expense',
          date: {
            [Op.gte]: new Date(Date.now() - 90 * 24 * 60 * 60 * 1000) // Last 90 days
          }
        },
        order: [['date', 'DESC']]
      });

      // Analyze spending by category
      const categorySpending = {};
      recentExpenses.forEach(expense => {
        if (!categorySpending[expense.category]) {
          categorySpending[expense.category] = 0;
        }
        categorySpending[expense.category] += expense.amount;
      });

      // Generate recommendations
      const recommendations = [];

      // High spending categories
      const totalSpending = Object.values(categorySpending).reduce((sum, amount) => sum + amount, 0);
      Object.entries(categorySpending).forEach(([category, amount]) => {
        const percentage = (amount / totalSpending) * 100;
        if (percentage > 30) {
          recommendations.push({
            type: 'high_spending',
            category,
            amount,
            percentage: Math.round(percentage),
            recommendation: `Consider reducing spending in ${category} category. It represents ${Math.round(percentage)}% of your total expenses.`
          });
        }
      });

      // Seasonal recommendations
      const currentMonth = new Date().getMonth() + 1;
      if (currentMonth >= 6 && currentMonth <= 9) {
        recommendations.push({
          type: 'seasonal',
          category: 'seasonal',
          recommendation: 'Meher season: Consider investing in irrigation equipment and drought-resistant seeds.',
          priority: 'medium'
        });
      } else if (currentMonth >= 2 && currentMonth <= 5) {
        recommendations.push({
          type: 'seasonal',
          category: 'seasonal',
          recommendation: 'Belg season: Prepare for short-season crops and early harvest planning.',
          priority: 'medium'
        });
      }

      // Subsidy recommendations
      const availableSubsidies = await Subsidy.findAll({
        where: { status: 'active' },
        limit: 5
      });

      if (availableSubsidies.length > 0) {
        recommendations.push({
          type: 'subsidy',
          category: 'subsidy',
          recommendation: 'Consider applying for available government subsidies to reduce costs.',
          availableSubsidies: availableSubsidies.map(s => ({
            id: s.id,
            title: s.title,
            amount: s.amount,
            type: s.type
          })),
          priority: 'high'
        });
      }

      return {
        recommendations,
        spendingAnalysis: {
          totalSpending,
          categorySpending,
          period: 'Last 90 days'
        },
        generatedAt: new Date()
      };
    } catch (error) {
      throw new Error(`Failed to get budget recommendations: ${error.message}`);
    }
  }
}

module.exports = FinanceService;

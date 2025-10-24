const FinanceService = require('../services/financeService');

class FinanceController {
  /**
   * Create a financial transaction
   */
  static async createTransaction(req, res) {
    try {
      const transaction = await FinanceService.createTransaction(req.body, req.user.id);
      
      res.status(201).json({
        success: true,
        data: transaction,
        message: 'Transaction created successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') || error.message.includes('access denied') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'TRANSACTION_CREATION_FAILED'
      });
    }
  }

  /**
   * Get transactions for a user
   */
  static async getTransactions(req, res) {
    try {
      const options = {
        farmId: req.query.farmId,
        type: req.query.type,
        category: req.query.category,
        startDate: req.query.startDate,
        endDate: req.query.endDate,
        page: req.query.page || 1,
        limit: req.query.limit || 10,
        sortBy: req.query.sortBy || 'date',
        sortOrder: req.query.sortOrder || 'DESC'
      };

      const result = await FinanceService.getTransactions(req.user.id, options);
      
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
   * Get transaction by ID
   */
  static async getTransactionById(req, res) {
    try {
      const { id } = req.params;
      const transaction = await FinanceService.getTransactionById(id, req.user.id);
      
      res.json({
        success: true,
        data: transaction,
        message: 'Transaction retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Access denied') ? 403 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'TRANSACTION_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Update transaction
   */
  static async updateTransaction(req, res) {
    try {
      const { id } = req.params;
      const transaction = await FinanceService.updateTransaction(id, req.body, req.user.id);
      
      res.json({
        success: true,
        data: transaction,
        message: 'Transaction updated successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Access denied') ? 403 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'TRANSACTION_UPDATE_FAILED'
      });
    }
  }

  /**
   * Delete transaction
   */
  static async deleteTransaction(req, res) {
    try {
      const { id } = req.params;
      const result = await FinanceService.deleteTransaction(id, req.user.id);
      
      res.json({
        success: true,
        data: result,
        message: 'Transaction deleted successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('Access denied') ? 403 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'TRANSACTION_DELETION_FAILED'
      });
    }
  }

  /**
   * Get financial summary
   */
  static async getFinancialSummary(req, res) {
    try {
      const options = {
        farmId: req.query.farmId,
        startDate: req.query.startDate,
        endDate: req.query.endDate
      };

      const summary = await FinanceService.getFinancialSummary(req.user.id, options);
      
      res.json({
        success: true,
        data: summary,
        message: 'Financial summary retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'FINANCIAL_SUMMARY_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get subsidies
   */
  static async getSubsidies(req, res) {
    try {
      const options = {
        type: req.query.type,
        status: req.query.status,
        regionId: req.query.regionId,
        page: req.query.page || 1,
        limit: req.query.limit || 10,
        sortBy: req.query.sortBy || 'createdAt',
        sortOrder: req.query.sortOrder || 'DESC'
      };

      const result = await FinanceService.getSubsidies(options);
      
      res.json({
        success: true,
        data: result.subsidies,
        pagination: result.pagination,
        message: 'Subsidies retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'SUBSIDIES_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get subsidy by ID
   */
  static async getSubsidyById(req, res) {
    try {
      const { id } = req.params;
      const subsidy = await FinanceService.getSubsidyById(id);
      
      res.json({
        success: true,
        data: subsidy,
        message: 'Subsidy retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'SUBSIDY_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Apply for subsidy
   */
  static async applyForSubsidy(req, res) {
    try {
      const { id } = req.params;
      const application = await FinanceService.applyForSubsidy(id, req.body, req.user.id);
      
      res.status(201).json({
        success: true,
        data: application,
        message: 'Subsidy application submitted successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 
                        error.message.includes('already applied') ? 409 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'SUBSIDY_APPLICATION_FAILED'
      });
    }
  }

  /**
   * Get user's subsidy applications
   */
  static async getUserSubsidyApplications(req, res) {
    try {
      const options = {
        status: req.query.status,
        page: req.query.page || 1,
        limit: req.query.limit || 10,
        sortBy: req.query.sortBy || 'createdAt',
        sortOrder: req.query.sortOrder || 'DESC'
      };

      const result = await FinanceService.getUserSubsidyApplications(req.user.id, options);
      
      res.json({
        success: true,
        data: result.applications,
        pagination: result.pagination,
        message: 'Subsidy applications retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'SUBSIDY_APPLICATIONS_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get financial reports
   */
  static async getFinancialReports(req, res) {
    try {
      const options = {
        farmId: req.query.farmId,
        startDate: req.query.startDate,
        endDate: req.query.endDate,
        reportType: req.query.reportType || 'summary'
      };

      const reports = await FinanceService.getFinancialReports(req.user.id, options);
      
      res.json({
        success: true,
        data: reports,
        message: 'Financial reports retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'FINANCIAL_REPORTS_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get budget recommendations
   */
  static async getBudgetRecommendations(req, res) {
    try {
      const { farmId } = req.query;
      const recommendations = await FinanceService.getBudgetRecommendations(req.user.id, farmId);
      
      res.json({
        success: true,
        data: recommendations,
        message: 'Budget recommendations retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'BUDGET_RECOMMENDATIONS_RETRIEVAL_FAILED'
      });
    }
  }
}

module.exports = FinanceController;

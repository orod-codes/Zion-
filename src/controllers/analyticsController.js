const AnalyticsService = require('../services/analyticsService');

class AnalyticsController {
  /**
   * Get farm productivity analytics
   */
  static async getFarmProductivityAnalytics(req, res) {
    try {
      const options = {
        farmId: req.query.farmId,
        startDate: req.query.startDate,
        endDate: req.query.endDate,
        cropId: req.query.cropId
      };

      const analytics = await AnalyticsService.getFarmProductivityAnalytics(req.user.id, options);
      
      res.json({
        success: true,
        data: analytics,
        message: 'Farm productivity analytics retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'PRODUCTIVITY_ANALYTICS_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get financial analytics
   */
  static async getFinancialAnalytics(req, res) {
    try {
      const options = {
        farmId: req.query.farmId,
        startDate: req.query.startDate,
        endDate: req.query.endDate
      };

      const analytics = await AnalyticsService.getFinancialAnalytics(req.user.id, options);
      
      res.json({
        success: true,
        data: analytics,
        message: 'Financial analytics retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'FINANCIAL_ANALYTICS_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get market analytics
   */
  static async getMarketAnalytics(req, res) {
    try {
      const options = {
        regionId: req.query.regionId,
        cropId: req.query.cropId,
        startDate: req.query.startDate,
        endDate: req.query.endDate
      };

      const analytics = await AnalyticsService.getMarketAnalytics(options);
      
      res.json({
        success: true,
        data: analytics,
        message: 'Market analytics retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'MARKET_ANALYTICS_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get weather analytics
   */
  static async getWeatherAnalytics(req, res) {
    try {
      const options = {
        regionId: req.query.regionId,
        startDate: req.query.startDate,
        endDate: req.query.endDate
      };

      const analytics = await AnalyticsService.getWeatherAnalytics(options);
      
      res.json({
        success: true,
        data: analytics,
        message: 'Weather analytics retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'WEATHER_ANALYTICS_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get livestock analytics
   */
  static async getLivestockAnalytics(req, res) {
    try {
      const options = {
        farmId: req.query.farmId,
        startDate: req.query.startDate,
        endDate: req.query.endDate
      };

      const analytics = await AnalyticsService.getLivestockAnalytics(req.user.id, options);
      
      res.json({
        success: true,
        data: analytics,
        message: 'Livestock analytics retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'LIVESTOCK_ANALYTICS_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get comprehensive dashboard data
   */
  static async getDashboardData(req, res) {
    try {
      const options = {
        farmId: req.query.farmId,
        startDate: req.query.startDate,
        endDate: req.query.endDate
      };

      const dashboardData = await AnalyticsService.getDashboardData(req.user.id, options);
      
      res.json({
        success: true,
        data: dashboardData,
        message: 'Dashboard data retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'DASHBOARD_DATA_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get regional analytics
   */
  static async getRegionalAnalytics(req, res) {
    try {
      const { regionId } = req.params;
      const options = {
        regionId,
        startDate: req.query.startDate,
        endDate: req.query.endDate
      };

      const analytics = await AnalyticsService.getRegionalAnalytics(options);
      
      res.json({
        success: true,
        data: analytics,
        message: 'Regional analytics retrieved successfully'
      });
    } catch (error) {
      const statusCode = error.message.includes('not found') ? 404 : 400;
      
      res.status(statusCode).json({
        success: false,
        message: error.message,
        code: 'REGIONAL_ANALYTICS_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Get analytics summary
   */
  static async getAnalyticsSummary(req, res) {
    try {
      const options = {
        farmId: req.query.farmId,
        startDate: req.query.startDate,
        endDate: req.query.endDate
      };

      // Get key metrics from different analytics
      const [
        productivityAnalytics,
        financialAnalytics,
        livestockAnalytics
      ] = await Promise.all([
        AnalyticsService.getFarmProductivityAnalytics(req.user.id, options),
        AnalyticsService.getFinancialAnalytics(req.user.id, options),
        AnalyticsService.getLivestockAnalytics(req.user.id, options)
      ]);

      const summary = {
        productivity: {
          totalFarms: productivityAnalytics.summary.totalFarms,
          totalCycles: productivityAnalytics.summary.totalCycles,
          averageProductivity: productivityAnalytics.summary.averageProductivity
        },
        financial: {
          totalIncome: financialAnalytics.summary.totalIncome,
          totalExpenses: financialAnalytics.summary.totalExpenses,
          netProfit: financialAnalytics.summary.netProfit,
          profitMargin: financialAnalytics.summary.profitMargin
        },
        livestock: {
          totalLivestock: livestockAnalytics.summary.totalLivestock,
          overallHealthRate: livestockAnalytics.summary.overallHealthRate
        },
        period: options,
        generatedAt: new Date()
      };

      res.json({
        success: true,
        data: summary,
        message: 'Analytics summary retrieved successfully'
      });
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'ANALYTICS_SUMMARY_RETRIEVAL_FAILED'
      });
    }
  }

  /**
   * Export analytics data
   */
  static async exportAnalyticsData(req, res) {
    try {
      const { format = 'json', type = 'dashboard' } = req.query;
      const options = {
        farmId: req.query.farmId,
        startDate: req.query.startDate,
        endDate: req.query.endDate
      };

      let data;
      switch (type) {
        case 'dashboard':
          data = await AnalyticsService.getDashboardData(req.user.id, options);
          break;
        case 'productivity':
          data = await AnalyticsService.getFarmProductivityAnalytics(req.user.id, options);
          break;
        case 'financial':
          data = await AnalyticsService.getFinancialAnalytics(req.user.id, options);
          break;
        case 'livestock':
          data = await AnalyticsService.getLivestockAnalytics(req.user.id, options);
          break;
        default:
          throw new Error('Invalid export type');
      }

      if (format === 'csv') {
        // Convert to CSV format (simplified implementation)
        const csvData = this.convertToCSV(data);
        res.setHeader('Content-Type', 'text/csv');
        res.setHeader('Content-Disposition', `attachment; filename="analytics-${type}-${new Date().toISOString().split('T')[0]}.csv"`);
        res.send(csvData);
      } else {
        res.setHeader('Content-Type', 'application/json');
        res.setHeader('Content-Disposition', `attachment; filename="analytics-${type}-${new Date().toISOString().split('T')[0]}.json"`);
        res.json(data);
      }
    } catch (error) {
      res.status(400).json({
        success: false,
        message: error.message,
        code: 'ANALYTICS_EXPORT_FAILED'
      });
    }
  }

  /**
   * Convert data to CSV format (simplified implementation)
   */
  static convertToCSV(data) {
    // This is a simplified CSV conversion
    // In a real implementation, you would use a proper CSV library
    const headers = ['Metric', 'Value', 'Date'];
    const rows = [headers.join(',')];
    
    // Add some sample data rows
    rows.push(['Total Farms', data.summary?.totalFarms || 0, new Date().toISOString()]);
    rows.push(['Total Income', data.summary?.totalIncome || 0, new Date().toISOString()]);
    rows.push(['Total Expenses', data.summary?.totalExpenses || 0, new Date().toISOString()]);
    
    return rows.join('\n');
  }
}

module.exports = AnalyticsController;

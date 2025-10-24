const aiInsightsService = require('../services/aiInsightsService');
const { validationResult } = require('express-validator');

class AIInsightsController {
  // AI Insight Management
  async createAIInsight(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const insightData = req.body;
      const insight = await aiInsightsService.createAIInsight(insightData);
      
      res.status(201).json({
        success: true,
        message: 'AI insight created successfully',
        data: insight
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getAIInsights(req, res) {
    try {
      const options = {
        page: req.query.page || 1,
        limit: req.query.limit || 20,
        insightType: req.query.insightType,
        sector: req.query.sector,
        priority: req.query.priority,
        status: req.query.status,
        farmId: req.query.farmId
      };

      const result = await aiInsightsService.getAIInsights(options);
      
      res.json({
        success: true,
        message: 'AI insights retrieved successfully',
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getAIInsightById(req, res) {
    try {
      const { insightId } = req.params;
      const insight = await aiInsightsService.getAIInsightById(insightId);
      
      res.json({
        success: true,
        message: 'AI insight retrieved successfully',
        data: insight
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async updateAIInsight(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { insightId } = req.params;
      const updateData = req.body;

      const insight = await aiInsightsService.updateAIInsight(insightId, updateData);
      
      res.json({
        success: true,
        message: 'AI insight updated successfully',
        data: insight
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Disease and Pest Prediction
  async generateDiseasePrediction(req, res) {
    try {
      const { farmId } = req.params;
      const options = {
        sector: req.query.sector,
        timeHorizon: req.query.timeHorizon
      };

      const insight = await aiInsightsService.generateDiseasePrediction(farmId, options);
      
      res.status(201).json({
        success: true,
        message: 'Disease prediction generated successfully',
        data: insight
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async generatePestPrediction(req, res) {
    try {
      const { farmId } = req.params;
      const options = {
        sector: req.query.sector,
        timeHorizon: req.query.timeHorizon
      };

      const insight = await aiInsightsService.generatePestPrediction(farmId, options);
      
      res.status(201).json({
        success: true,
        message: 'Pest prediction generated successfully',
        data: insight
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Productivity Optimization
  async generateProductivityOptimization(req, res) {
    try {
      const { farmId } = req.params;
      const options = {
        sector: req.query.sector,
        focusArea: req.query.focusArea
      };

      const insight = await aiInsightsService.generateProductivityOptimization(farmId, options);
      
      res.status(201).json({
        success: true,
        message: 'Productivity optimization generated successfully',
        data: insight
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Market Price Prediction
  async generateMarketPricePrediction(req, res) {
    try {
      const { farmId } = req.params;
      const options = {
        productType: req.query.productType,
        timeHorizon: req.query.timeHorizon
      };

      const insight = await aiInsightsService.generateMarketPricePrediction(farmId, options);
      
      res.status(201).json({
        success: true,
        message: 'Market price prediction generated successfully',
        data: insight
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Yield Prediction
  async generateYieldPrediction(req, res) {
    try {
      const { farmId } = req.params;
      const options = {
        sector: req.query.sector,
        cropType: req.query.cropType
      };

      const insight = await aiInsightsService.generateYieldPrediction(farmId, options);
      
      res.status(201).json({
        success: true,
        message: 'Yield prediction generated successfully',
        data: insight
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Risk Assessment
  async generateRiskAssessment(req, res) {
    try {
      const { farmId } = req.params;
      const options = {
        sector: req.query.sector,
        riskType: req.query.riskType
      };

      const insight = await aiInsightsService.generateRiskAssessment(farmId, options);
      
      res.status(201).json({
        success: true,
        message: 'Risk assessment generated successfully',
        data: insight
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Analytics and Dashboard
  async getCrossSectorAnalytics(req, res) {
    try {
      const { farmId } = req.params;
      const analytics = await aiInsightsService.getCrossSectorAnalytics(farmId);
      
      res.json({
        success: true,
        message: 'Cross-sector analytics retrieved successfully',
        data: analytics
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getInsightTrends(req, res) {
    try {
      const { farmId } = req.params;
      const options = {
        days: req.query.days
      };

      const trends = await aiInsightsService.getInsightTrends(farmId, options);
      
      res.json({
        success: true,
        message: 'Insight trends retrieved successfully',
        data: trends
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Validation and Feedback
  async validateInsight(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation errors',
          errors: errors.array()
        });
      }

      const { insightId } = req.params;
      const validationData = req.body;

      const insight = await aiInsightsService.validateInsight(insightId, validationData);
      
      res.json({
        success: true,
        message: 'Insight validated successfully',
        data: insight
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Comprehensive Insights Generation
  async generateComprehensiveInsights(req, res) {
    try {
      const { farmId } = req.params;
      const insights = await aiInsightsService.generateComprehensiveInsights(farmId);
      
      res.status(201).json({
        success: true,
        message: 'Comprehensive insights generated successfully',
        data: insights
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  // Dashboard-specific endpoints
  async getDashboardInsights(req, res) {
    try {
      const { farmId } = req.params;
      const { sector } = req.query;

      const options = {
        farmId,
        sector,
        limit: 10,
        status: 'active'
      };

      const result = await aiInsightsService.getAIInsights(options);
      const analytics = await aiInsightsService.getCrossSectorAnalytics(farmId);
      
      res.json({
        success: true,
        message: 'Dashboard insights retrieved successfully',
        data: {
          recentInsights: result.insights,
          analytics,
          summary: {
            totalInsights: result.total,
            criticalAlerts: analytics.criticalAlerts,
            actionableInsights: analytics.actionableInsights
          }
        }
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }

  async getSectorSpecificInsights(req, res) {
    try {
      const { farmId, sector } = req.params;
      const options = {
        farmId,
        sector,
        limit: 20
      };

      const result = await aiInsightsService.getAIInsights(options);
      
      res.json({
        success: true,
        message: `${sector} insights retrieved successfully`,
        data: result
      });
    } catch (error) {
      res.status(500).json({
        success: false,
        message: error.message
      });
    }
  }
}

module.exports = new AIInsightsController();

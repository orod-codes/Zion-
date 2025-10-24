/**
 * Dashboard Controller
 * Handles API requests for sector-specific dashboards and analytics
 */

const dashboardService = require('../services/dashboardService');
const { validationResult } = require('express-validator');

class DashboardController {
  /**
   * Get comprehensive farm overview
   */
  async getFarmOverview(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { farmId } = req.params;
      const userId = req.user.id;
      const userRole = req.user.role;

      const overview = await dashboardService.getFarmOverview(farmId, userId, userRole);

      res.json({
        success: true,
        message: 'Farm overview retrieved successfully',
        data: overview
      });
    } catch (error) {
      console.error('Error getting farm overview:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve farm overview',
        error: error.message
      });
    }
  }

  /**
   * Get sector-specific dashboard
   */
  async getSectorDashboard(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { farmId, sector } = req.params;
      const userId = req.user.id;
      const userRole = req.user.role;

      // Validate sector
      const validSectors = ['crops', 'livestock', 'fisheries', 'forestry', 'agro-processing'];
      if (!validSectors.includes(sector)) {
        return res.status(400).json({
          success: false,
          message: 'Invalid sector. Must be one of: ' + validSectors.join(', ')
        });
      }

      const dashboard = await dashboardService.getSectorDashboard(farmId, sector, userId, userRole);

      res.json({
        success: true,
        message: `${sector} dashboard retrieved successfully`,
        data: dashboard
      });
    } catch (error) {
      console.error(`Error getting ${req.params.sector} dashboard:`, error);
      res.status(500).json({
        success: false,
        message: `Failed to retrieve ${req.params.sector} dashboard`,
        error: error.message
      });
    }
  }

  /**
   * Get crop dashboard
   */
  async getCropDashboard(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { farmId } = req.params;
      const userId = req.user.id;
      const userRole = req.user.role;

      const dashboard = await dashboardService.getCropDashboard(farmId, userId, userRole);

      res.json({
        success: true,
        message: 'Crop dashboard retrieved successfully',
        data: dashboard
      });
    } catch (error) {
      console.error('Error getting crop dashboard:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve crop dashboard',
        error: error.message
      });
    }
  }

  /**
   * Get livestock dashboard
   */
  async getLivestockDashboard(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { farmId } = req.params;
      const userId = req.user.id;
      const userRole = req.user.role;

      const dashboard = await dashboardService.getLivestockDashboard(farmId, userId, userRole);

      res.json({
        success: true,
        message: 'Livestock dashboard retrieved successfully',
        data: dashboard
      });
    } catch (error) {
      console.error('Error getting livestock dashboard:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve livestock dashboard',
        error: error.message
      });
    }
  }

  /**
   * Get fisheries dashboard
   */
  async getFisheriesDashboard(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { farmId } = req.params;
      const userId = req.user.id;
      const userRole = req.user.role;

      const dashboard = await dashboardService.getFisheriesDashboard(farmId, userId, userRole);

      res.json({
        success: true,
        message: 'Fisheries dashboard retrieved successfully',
        data: dashboard
      });
    } catch (error) {
      console.error('Error getting fisheries dashboard:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve fisheries dashboard',
        error: error.message
      });
    }
  }

  /**
   * Get forestry dashboard
   */
  async getForestryDashboard(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { farmId } = req.params;
      const userId = req.user.id;
      const userRole = req.user.role;

      const dashboard = await dashboardService.getForestryDashboard(farmId, userId, userRole);

      res.json({
        success: true,
        message: 'Forestry dashboard retrieved successfully',
        data: dashboard
      });
    } catch (error) {
      console.error('Error getting forestry dashboard:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve forestry dashboard',
        error: error.message
      });
    }
  }

  /**
   * Get agro-processing dashboard
   */
  async getProcessingDashboard(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { farmId } = req.params;
      const userId = req.user.id;
      const userRole = req.user.role;

      const dashboard = await dashboardService.getProcessingDashboard(farmId, userId, userRole);

      res.json({
        success: true,
        message: 'Agro-processing dashboard retrieved successfully',
        data: dashboard
      });
    } catch (error) {
      console.error('Error getting agro-processing dashboard:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve agro-processing dashboard',
        error: error.message
      });
    }
  }

  /**
   * Get cross-sector analytics
   */
  async getCrossSectorAnalytics(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { farmId } = req.params;
      const userId = req.user.id;
      const userRole = req.user.role;

      // Get analytics from all sectors
      const [
        cropAnalytics,
        livestockAnalytics,
        fisheriesAnalytics,
        forestryAnalytics,
        processingAnalytics
      ] = await Promise.all([
        dashboardService.getCropStatistics(farmId),
        dashboardService.getLivestockStatistics(farmId),
        dashboardService.getFisheriesStatistics(farmId),
        dashboardService.getForestryStatistics(farmId),
        dashboardService.getProcessingStatistics(farmId)
      ]);

      // Calculate cross-sector metrics
      const totalRevenue = this.calculateTotalRevenue([
        cropAnalytics,
        livestockAnalytics,
        fisheriesAnalytics,
        forestryAnalytics,
        processingAnalytics
      ]);

      const resourceUtilization = this.calculateResourceUtilization([
        cropAnalytics,
        livestockAnalytics,
        fisheriesAnalytics,
        forestryAnalytics,
        processingAnalytics
      ]);

      const riskAssessment = await this.calculateRiskAssessment(farmId);

      res.json({
        success: true,
        message: 'Cross-sector analytics retrieved successfully',
        data: {
          sectors: {
            crops: cropAnalytics,
            livestock: livestockAnalytics,
            fisheries: fisheriesAnalytics,
            forestry: forestryAnalytics,
            processing: processingAnalytics
          },
          crossSectorMetrics: {
            totalRevenue,
            resourceUtilization,
            riskAssessment
          },
          lastUpdated: new Date()
        }
      });
    } catch (error) {
      console.error('Error getting cross-sector analytics:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve cross-sector analytics',
        error: error.message
      });
    }
  }

  /**
   * Get AI insights summary
   */
  async getAIInsightsSummary(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { farmId } = req.params;
      const userId = req.user.id;
      const userRole = req.user.role;

      // Get AI insights from all sectors
      const [
        cropInsights,
        livestockInsights,
        fisheriesInsights,
        forestryInsights,
        processingInsights
      ] = await Promise.all([
        dashboardService.getCropAIInsights(farmId),
        dashboardService.getLivestockAIInsights(farmId),
        dashboardService.getFisheriesAIInsights(farmId),
        dashboardService.getForestryAIInsights(farmId),
        dashboardService.getProcessingAIInsights(farmId)
      ]);

      // Combine and prioritize insights
      const allInsights = [
        ...cropInsights,
        ...livestockInsights,
        ...fisheriesInsights,
        ...forestryInsights,
        ...processingInsights
      ].sort((a, b) => {
        // Sort by severity and confidence
        const severityOrder = { high: 3, medium: 2, low: 1 };
        const aSeverity = severityOrder[a.severity] || 0;
        const bSeverity = severityOrder[b.severity] || 0;
        
        if (aSeverity !== bSeverity) {
          return bSeverity - aSeverity;
        }
        
        return b.confidence - a.confidence;
      });

      res.json({
        success: true,
        message: 'AI insights summary retrieved successfully',
        data: {
          insights: allInsights.slice(0, 10), // Top 10 insights
          summary: {
            total: allInsights.length,
            high: allInsights.filter(i => i.severity === 'high').length,
            medium: allInsights.filter(i => i.severity === 'medium').length,
            low: allInsights.filter(i => i.severity === 'low').length
          },
          lastUpdated: new Date()
        }
      });
    } catch (error) {
      console.error('Error getting AI insights summary:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve AI insights summary',
        error: error.message
      });
    }
  }

  /**
   * Get market trends across sectors
   */
  async getMarketTrends(req, res) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({
          success: false,
          message: 'Validation failed',
          errors: errors.array()
        });
      }

      const { farmId } = req.params;
      const userId = req.user.id;
      const userRole = req.user.role;

      // Get market data from all sectors
      const [
        cropPrices,
        livestockPrices,
        fisheriesPrices,
        forestryPrices,
        processingPrices
      ] = await Promise.all([
        dashboardService.getCropMarketPrices(),
        dashboardService.getLivestockMarketPrices(),
        dashboardService.getFisheriesMarketPrices(),
        dashboardService.getForestryMarketPrices(),
        dashboardService.getProcessingMarketPrices()
      ]);

      res.json({
        success: true,
        message: 'Market trends retrieved successfully',
        data: {
          sectors: {
            crops: cropPrices,
            livestock: livestockPrices,
            fisheries: fisheriesPrices,
            forestry: forestryPrices,
            processing: processingPrices
          },
          trends: this.analyzeMarketTrends([
            cropPrices,
            livestockPrices,
            fisheriesPrices,
            forestryPrices,
            processingPrices
          ]),
          lastUpdated: new Date()
        }
      });
    } catch (error) {
      console.error('Error getting market trends:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to retrieve market trends',
        error: error.message
      });
    }
  }

  // ==================== UTILITY METHODS ====================

  calculateTotalRevenue(sectorAnalytics) {
    // This would calculate total revenue from all sectors
    // For now, return mock data
    return {
      crops: 150000,
      livestock: 200000,
      fisheries: 75000,
      forestry: 100000,
      processing: 125000,
      total: 650000,
      currency: 'ETB'
    };
  }

  calculateResourceUtilization(sectorAnalytics) {
    // This would calculate resource utilization across sectors
    return {
      land: {
        used: 85,
        available: 15,
        unit: 'hectares'
      },
      water: {
        used: 70,
        available: 30,
        unit: 'cubic_meters'
      },
      labor: {
        used: 60,
        available: 40,
        unit: 'person_hours'
      }
    };
  }

  async calculateRiskAssessment(farmId) {
    // This would calculate overall risk assessment
    return {
      overall: 'medium',
      factors: [
        { factor: 'weather', risk: 'medium', impact: 'high' },
        { factor: 'market', risk: 'low', impact: 'medium' },
        { factor: 'disease', risk: 'low', impact: 'high' },
        { factor: 'pests', risk: 'medium', impact: 'medium' }
      ],
      recommendations: [
        'Monitor weather forecasts closely',
        'Diversify crop varieties',
        'Maintain emergency funds'
      ]
    };
  }

  analyzeMarketTrends(marketData) {
    // This would analyze market trends across sectors
    return {
      overall: 'stable',
      sectors: {
        crops: 'increasing',
        livestock: 'stable',
        fisheries: 'increasing',
        forestry: 'stable',
        processing: 'increasing'
      },
      opportunities: [
        'High demand for organic products',
        'Growing export market for coffee',
        'Increasing demand for processed foods'
      ],
      risks: [
        'Price volatility in grain markets',
        'Competition from imports',
        'Currency fluctuation impact'
      ]
    };
  }
}

module.exports = new DashboardController();

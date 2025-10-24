const { AIInsight, Farm, Crop, Livestock, Pond, Plantation, ProcessingFacility } = require('../models');
const { Op } = require('sequelize');

class AIInsightsService {
  // AI Insight Management
  async createAIInsight(insightData) {
    try {
      const insight = await AIInsight.create(insightData);
      return insight;
    } catch (error) {
      throw new Error(`Failed to create AI insight: ${error.message}`);
    }
  }

  async getAIInsights(options = {}) {
    try {
      const { 
        page = 1, 
        limit = 20, 
        insightType, 
        sector, 
        priority, 
        status, 
        farmId 
      } = options;
      const offset = (page - 1) * limit;
      
      const whereClause = {};
      if (insightType) {
        whereClause.insightType = insightType;
      }
      if (sector) {
        whereClause.sector = sector;
      }
      if (priority) {
        whereClause.priority = priority;
      }
      if (status) {
        whereClause.status = status;
      }
      if (farmId) {
        whereClause.farmId = farmId;
      }

      const insights = await AIInsight.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: Farm,
            as: 'farm',
            attributes: ['name', 'location'],
            required: false
          }
        ],
        limit: parseInt(limit),
        offset,
        order: [['generatedAt', 'DESC']]
      });

      return {
        insights: insights.rows,
        total: insights.count,
        page: parseInt(page),
        totalPages: Math.ceil(insights.count / limit)
      };
    } catch (error) {
      throw new Error(`Failed to get AI insights: ${error.message}`);
    }
  }

  async getAIInsightById(insightId) {
    try {
      const insight = await AIInsight.findByPk(insightId, {
        include: [
          {
            model: Farm,
            as: 'farm',
            attributes: ['name', 'location']
          }
        ]
      });

      if (!insight) {
        throw new Error('AI insight not found');
      }

      return insight;
    } catch (error) {
      throw new Error(`Failed to get AI insight: ${error.message}`);
    }
  }

  async updateAIInsight(insightId, updateData) {
    try {
      const insight = await AIInsight.findByPk(insightId);
      if (!insight) {
        throw new Error('AI insight not found');
      }

      await insight.update(updateData);
      return insight;
    } catch (error) {
      throw new Error(`Failed to update AI insight: ${error.message}`);
    }
  }

  // Cross-Sector Disease and Pest Prediction
  async generateDiseasePrediction(farmId, options = {}) {
    try {
      const { sector, timeHorizon = 'short_term' } = options;
      
      // Simulate AI prediction based on historical data and current conditions
      const prediction = {
        insightType: 'disease_prediction',
        sector: sector || 'cross_sector',
        title: `${sector || 'Cross-Sector'} Disease Risk Assessment`,
        description: `AI analysis indicates potential disease risks in ${sector || 'multiple sectors'} based on current environmental conditions and historical patterns.`,
        confidence: Math.floor(Math.random() * 30) + 70, // 70-100%
        timeHorizon,
        predictedDate: new Date(Date.now() + (timeHorizon === 'immediate' ? 1 : timeHorizon === 'short_term' ? 7 : 30) * 24 * 60 * 60 * 1000),
        impactLevel: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
        recommendations: [
          'Monitor crop health closely',
          'Implement preventive measures',
          'Consider early treatment options',
          'Review irrigation practices'
        ],
        actionItems: [
          'Schedule field inspection',
          'Prepare treatment materials',
          'Notify farm workers',
          'Update monitoring schedule'
        ],
        priority: 'high',
        predictionData: {
          riskFactors: ['high_humidity', 'temperature_stress', 'poor_air_circulation'],
          affectedAreas: ['field_1', 'greenhouse_2'],
          probability: Math.floor(Math.random() * 30) + 60
        }
      };

      const insight = await this.createAIInsight({
        farmId,
        ...prediction
      });

      return insight;
    } catch (error) {
      throw new Error(`Failed to generate disease prediction: ${error.message}`);
    }
  }

  async generatePestPrediction(farmId, options = {}) {
    try {
      const { sector, timeHorizon = 'short_term' } = options;
      
      const prediction = {
        insightType: 'pest_prediction',
        sector: sector || 'cross_sector',
        title: `${sector || 'Cross-Sector'} Pest Infestation Forecast`,
        description: `AI analysis predicts potential pest outbreaks in ${sector || 'multiple sectors'} based on weather patterns and pest lifecycle data.`,
        confidence: Math.floor(Math.random() * 25) + 75, // 75-100%
        timeHorizon,
        predictedDate: new Date(Date.now() + (timeHorizon === 'immediate' ? 1 : timeHorizon === 'short_term' ? 5 : 14) * 24 * 60 * 60 * 1000),
        impactLevel: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
        recommendations: [
          'Implement integrated pest management',
          'Monitor pest traps regularly',
          'Consider biological control methods',
          'Prepare organic pesticides'
        ],
        actionItems: [
          'Set up monitoring traps',
          'Schedule pest control treatment',
          'Train workers on pest identification',
          'Order necessary supplies'
        ],
        priority: 'medium',
        predictionData: {
          pestTypes: ['aphids', 'whiteflies', 'spider_mites'],
          riskLevel: Math.floor(Math.random() * 40) + 40,
          affectedCrops: ['tomatoes', 'peppers', 'cucumbers']
        }
      };

      const insight = await this.createAIInsight({
        farmId,
        ...prediction
      });

      return insight;
    } catch (error) {
      throw new Error(`Failed to generate pest prediction: ${error.message}`);
    }
  }

  // Productivity Optimization
  async generateProductivityOptimization(farmId, options = {}) {
    try {
      const { sector, focusArea } = options;
      
      const optimization = {
        insightType: 'productivity_optimization',
        sector: sector || 'cross_sector',
        title: `${sector || 'Cross-Sector'} Productivity Optimization Recommendations`,
        description: `AI analysis suggests optimization opportunities to improve productivity and efficiency across ${sector || 'multiple sectors'}.`,
        confidence: Math.floor(Math.random() * 20) + 80, // 80-100%
        timeHorizon: 'medium_term',
        impactLevel: 'medium',
        recommendations: [
          'Optimize resource allocation',
          'Implement precision agriculture techniques',
          'Improve workflow efficiency',
          'Adopt automation where beneficial'
        ],
        actionItems: [
          'Conduct resource audit',
          'Develop optimization plan',
          'Train staff on new techniques',
          'Monitor performance metrics'
        ],
        priority: 'medium',
        predictionData: {
          currentEfficiency: Math.floor(Math.random() * 20) + 70,
          potentialImprovement: Math.floor(Math.random() * 15) + 10,
          keyAreas: ['resource_management', 'process_optimization', 'technology_adoption']
        }
      };

      const insight = await this.createAIInsight({
        farmId,
        ...optimization
      });

      return insight;
    } catch (error) {
      throw new Error(`Failed to generate productivity optimization: ${error.message}`);
    }
  }

  // Market Price Prediction
  async generateMarketPricePrediction(farmId, options = {}) {
    try {
      const { productType, timeHorizon = 'medium_term' } = options;
      
      const prediction = {
        insightType: 'price_prediction',
        sector: 'cross_sector',
        title: `Market Price Forecast for ${productType || 'Agricultural Products'}`,
        description: `AI analysis predicts market price trends for ${productType || 'key agricultural products'} based on supply, demand, and market indicators.`,
        confidence: Math.floor(Math.random() * 25) + 70, // 70-95%
        timeHorizon,
        predictedDate: new Date(Date.now() + (timeHorizon === 'short_term' ? 30 : timeHorizon === 'medium_term' ? 90 : 180) * 24 * 60 * 60 * 1000),
        impactLevel: 'medium',
        recommendations: [
          'Monitor market trends closely',
          'Consider timing of sales',
          'Diversify product portfolio',
          'Build strategic partnerships'
        ],
        actionItems: [
          'Review current inventory',
          'Plan harvest timing',
          'Research alternative markets',
          'Update pricing strategy'
        ],
        priority: 'medium',
        predictionData: {
          currentPrice: Math.floor(Math.random() * 50) + 100,
          predictedPrice: Math.floor(Math.random() * 50) + 100,
          priceTrend: ['increasing', 'decreasing', 'stable'][Math.floor(Math.random() * 3)],
          marketFactors: ['supply_demand', 'weather_impact', 'export_demand']
        }
      };

      const insight = await this.createAIInsight({
        farmId,
        ...prediction
      });

      return insight;
    } catch (error) {
      throw new Error(`Failed to generate market price prediction: ${error.message}`);
    }
  }

  // Yield Prediction
  async generateYieldPrediction(farmId, options = {}) {
    try {
      const { sector, cropType } = options;
      
      const prediction = {
        insightType: 'yield_prediction',
        sector: sector || 'crops',
        title: `${cropType || 'Crop'} Yield Forecast`,
        description: `AI analysis predicts yield potential for ${cropType || 'current crops'} based on growth conditions and historical data.`,
        confidence: Math.floor(Math.random() * 20) + 75, // 75-95%
        timeHorizon: 'medium_term',
        predictedDate: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000), // 60 days
        impactLevel: 'medium',
        recommendations: [
          'Optimize irrigation schedule',
          'Apply appropriate fertilizers',
          'Monitor for pests and diseases',
          'Plan harvest logistics'
        ],
        actionItems: [
          'Adjust irrigation system',
          'Schedule fertilizer application',
          'Prepare harvest equipment',
          'Plan storage capacity'
        ],
        priority: 'medium',
        predictionData: {
          expectedYield: Math.floor(Math.random() * 1000) + 2000, // kg/hectare
          confidenceRange: [0.85, 1.15],
          keyFactors: ['soil_health', 'weather_conditions', 'pest_pressure']
        }
      };

      const insight = await this.createAIInsight({
        farmId,
        ...prediction
      });

      return insight;
    } catch (error) {
      throw new Error(`Failed to generate yield prediction: ${error.message}`);
    }
  }

  // Risk Assessment
  async generateRiskAssessment(farmId, options = {}) {
    try {
      const { sector, riskType } = options;
      
      const assessment = {
        insightType: 'risk_assessment',
        sector: sector || 'cross_sector',
        title: `${riskType || 'Comprehensive'} Risk Assessment`,
        description: `AI analysis identifies potential risks and vulnerabilities in ${sector || 'multiple sectors'} and provides mitigation strategies.`,
        confidence: Math.floor(Math.random() * 15) + 80, // 80-95%
        timeHorizon: 'long_term',
        impactLevel: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
        recommendations: [
          'Implement risk mitigation measures',
          'Diversify operations',
          'Improve monitoring systems',
          'Develop contingency plans'
        ],
        actionItems: [
          'Conduct risk audit',
          'Develop mitigation strategies',
          'Train staff on risk management',
          'Update insurance coverage'
        ],
        priority: 'high',
        predictionData: {
          riskLevel: Math.floor(Math.random() * 40) + 30,
          riskCategories: ['weather', 'market', 'pest_disease', 'financial'],
          mitigationCost: Math.floor(Math.random() * 10000) + 5000
        }
      };

      const insight = await this.createAIInsight({
        farmId,
        ...assessment
      });

      return insight;
    } catch (error) {
      throw new Error(`Failed to generate risk assessment: ${error.message}`);
    }
  }

  // Analytics and Dashboard Data
  async getCrossSectorAnalytics(farmId) {
    try {
      const insights = await AIInsight.findAll({
        where: { farmId },
        order: [['generatedAt', 'DESC']]
      });

      const analytics = {
        totalInsights: insights.length,
        insightsByType: {},
        insightsBySector: {},
        insightsByPriority: {},
        averageConfidence: 0,
        recentInsights: insights.slice(0, 5),
        criticalAlerts: insights.filter(i => i.priority === 'urgent' && i.status === 'active').length,
        actionableInsights: insights.filter(i => i.status === 'active' && i.actionItems?.length > 0).length
      };

      let totalConfidence = 0;

      insights.forEach(insight => {
        // Count by type
        analytics.insightsByType[insight.insightType] = (analytics.insightsByType[insight.insightType] || 0) + 1;
        
        // Count by sector
        analytics.insightsBySector[insight.sector] = (analytics.insightsBySector[insight.sector] || 0) + 1;
        
        // Count by priority
        analytics.insightsByPriority[insight.priority] = (analytics.insightsByPriority[insight.priority] || 0) + 1;
        
        // Sum confidence
        totalConfidence += insight.confidence || 0;
      });

      analytics.averageConfidence = insights.length > 0 ? totalConfidence / insights.length : 0;

      return analytics;
    } catch (error) {
      throw new Error(`Failed to get cross-sector analytics: ${error.message}`);
    }
  }

  async getInsightTrends(farmId, options = {}) {
    try {
      const { days = 30 } = options;
      const startDate = new Date(Date.now() - days * 24 * 60 * 60 * 1000);

      const insights = await AIInsight.findAll({
        where: {
          farmId,
          generatedAt: {
            [Op.gte]: startDate
          }
        },
        order: [['generatedAt', 'ASC']]
      });

      const trends = {
        dailyInsights: {},
        typeDistribution: {},
        confidenceTrend: [],
        priorityDistribution: {}
      };

      insights.forEach(insight => {
        const date = insight.generatedAt.toISOString().split('T')[0];
        trends.dailyInsights[date] = (trends.dailyInsights[date] || 0) + 1;
        
        trends.typeDistribution[insight.insightType] = (trends.typeDistribution[insight.insightType] || 0) + 1;
        trends.priorityDistribution[insight.priority] = (trends.priorityDistribution[insight.priority] || 0) + 1;
        
        trends.confidenceTrend.push({
          date: insight.generatedAt,
          confidence: insight.confidence
        });
      });

      return trends;
    } catch (error) {
      throw new Error(`Failed to get insight trends: ${error.message}`);
    }
  }

  // Validation and Feedback
  async validateInsight(insightId, validationData) {
    try {
      const { actualOutcome, accuracy, notes } = validationData;
      
      const insight = await AIInsight.findByPk(insightId);
      if (!insight) {
        throw new Error('AI insight not found');
      }

      const updateData = {
        validationStatus: 'validated',
        actualOutcome,
        accuracy: accuracy || 0,
        notes
      };

      await insight.update(updateData);
      return insight;
    } catch (error) {
      throw new Error(`Failed to validate insight: ${error.message}`);
    }
  }

  // Helper Methods
  async generateComprehensiveInsights(farmId) {
    try {
      const insights = [];

      // Generate insights for each sector
      const sectors = ['crops', 'livestock', 'fisheries', 'forestry', 'agro_processing'];
      
      for (const sector of sectors) {
        // Disease prediction
        const diseaseInsight = await this.generateDiseasePrediction(farmId, { sector });
        insights.push(diseaseInsight);

        // Pest prediction
        const pestInsight = await this.generatePestPrediction(farmId, { sector });
        insights.push(pestInsight);

        // Productivity optimization
        const productivityInsight = await this.generateProductivityOptimization(farmId, { sector });
        insights.push(productivityInsight);
      }

      // Cross-sector insights
      const marketInsight = await this.generateMarketPricePrediction(farmId);
      insights.push(marketInsight);

      const riskInsight = await this.generateRiskAssessment(farmId);
      insights.push(riskInsight);

      return insights;
    } catch (error) {
      throw new Error(`Failed to generate comprehensive insights: ${error.message}`);
    }
  }
}

module.exports = new AIInsightsService();

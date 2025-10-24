/**
 * Cross-Sector AI Microservice
 * Provides AI-powered insights and predictions across all agricultural sectors
 */

const axios = require('axios');
const config = require('../config');

class AIMicroservice {
  constructor() {
    this.baseURL = config.ai?.serviceUrl || 'http://localhost:5000';
    this.timeout = 30000; // 30 seconds timeout
    this.retryAttempts = 3;
  }

  /**
   * Make HTTP request to AI microservice with retry logic
   */
  async makeRequest(endpoint, data = {}, method = 'POST') {
    const url = `${this.baseURL}${endpoint}`;
    
    for (let attempt = 1; attempt <= this.retryAttempts; attempt++) {
      try {
        const response = await axios({
          method,
          url,
          data,
          timeout: this.timeout,
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${config.ai?.apiKey || ''}`
          }
        });
        
        return response.data;
      } catch (error) {
        console.warn(`AI microservice request attempt ${attempt} failed:`, error.message);
        
        if (attempt === this.retryAttempts) {
          // Return mock data if all attempts fail
          return this.getMockResponse(endpoint, data);
        }
        
        // Wait before retry (exponential backoff)
        await new Promise(resolve => setTimeout(resolve, Math.pow(2, attempt) * 1000));
      }
    }
  }

  /**
   * Get mock response when AI microservice is unavailable
   */
  getMockResponse(endpoint, data) {
    const mockResponses = {
      '/predict/crop-disease': {
        prediction: 'low_risk',
        confidence: 0.75,
        recommendations: [
          'Monitor crop health regularly',
          'Apply preventive measures if weather conditions worsen',
          'Maintain proper field hygiene'
        ],
        risk_factors: ['humidity', 'temperature'],
        predicted_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString()
      },
      '/predict/yield': {
        predicted_yield: 2500,
        confidence: 0.82,
        factors: ['weather', 'soil_quality', 'crop_health'],
        recommendations: [
          'Optimize irrigation schedule',
          'Monitor for pest infestations',
          'Apply fertilizer as needed'
        ]
      },
      '/predict/livestock-health': {
        health_status: 'good',
        risk_level: 'low',
        confidence: 0.78,
        recommendations: [
          'Continue current feeding regimen',
          'Monitor for any behavioral changes',
          'Schedule regular health checks'
        ]
      },
      '/predict/market-price': {
        predicted_price: 45.50,
        confidence: 0.65,
        trend: 'stable',
        recommendations: [
          'Monitor market trends closely',
          'Consider timing of sales',
          'Diversify market channels'
        ]
      },
      '/optimize/irrigation': {
        optimal_schedule: {
          frequency: 'every_3_days',
          duration: '2_hours',
          time: 'early_morning'
        },
        water_savings: 0.15,
        confidence: 0.85,
        recommendations: [
          'Implement drip irrigation',
          'Monitor soil moisture levels',
          'Adjust based on weather forecasts'
        ]
      },
      '/predict/pest-infestation': {
        risk_level: 'medium',
        confidence: 0.72,
        predicted_pests: ['aphids', 'whiteflies'],
        recommendations: [
          'Apply biological control agents',
          'Monitor field conditions',
          'Use pheromone traps'
        ]
      },
      '/recommend/fertilizer': {
        recommended_fertilizer: 'NPK 20-20-20',
        application_rate: '50 kg/ha',
        confidence: 0.88,
        recommendations: [
          'Apply in split doses',
          'Test soil after 6 weeks',
          'Consider organic alternatives'
        ]
      },
      '/predict/fish-harvest': {
        predicted_harvest_date: new Date(Date.now() + 60 * 24 * 60 * 60 * 1000).toISOString(),
        estimated_weight: 2.5,
        confidence: 0.79,
        recommendations: [
          'Monitor water quality',
          'Adjust feeding schedule',
          'Prepare harvest equipment'
        ]
      },
      '/predict/tree-growth': {
        growth_rate: 'normal',
        predicted_height: 8.5,
        confidence: 0.76,
        recommendations: [
          'Maintain irrigation schedule',
          'Monitor for diseases',
          'Prune as needed'
        ]
      },
      '/optimize/production': {
        optimal_schedule: {
          start_time: '06:00',
          batch_size: 1000,
          processing_time: '8_hours'
        },
        efficiency_improvement: 0.12,
        confidence: 0.83,
        recommendations: [
          'Optimize equipment usage',
          'Improve quality control',
          'Reduce waste'
        ]
      }
    };

    return mockResponses[endpoint] || {
      prediction: 'unknown',
      confidence: 0.5,
      recommendations: ['Consult with agricultural experts'],
      note: 'AI microservice unavailable, using fallback data'
    };
  }

  // ==================== CROP PREDICTIONS ====================

  /**
   * Predict crop disease risk
   */
  async predictCropDisease(cropData) {
    const endpoint = '/predict/crop-disease';
    const data = {
      crop_type: cropData.cropType,
      growth_stage: cropData.growthStage,
      weather_conditions: cropData.weather,
      soil_conditions: cropData.soil,
      historical_data: cropData.history
    };

    return await this.makeRequest(endpoint, data);
  }

  /**
   * Predict crop yield
   */
  async predictYield(cropData) {
    const endpoint = '/predict/yield';
    const data = {
      crop_type: cropData.cropType,
      planting_date: cropData.plantingDate,
      weather_forecast: cropData.weather,
      soil_quality: cropData.soil,
      management_practices: cropData.practices
    };

    return await this.makeRequest(endpoint, data);
  }

  /**
   * Predict pest infestation
   */
  async predictPestInfestation(cropData) {
    const endpoint = '/predict/pest-infestation';
    const data = {
      crop_type: cropData.cropType,
      location: cropData.location,
      weather_conditions: cropData.weather,
      crop_stage: cropData.stage,
      historical_infestations: cropData.history
    };

    return await this.makeRequest(endpoint, data);
  }

  /**
   * Recommend fertilizer application
   */
  async recommendFertilizer(soilData) {
    const endpoint = '/recommend/fertilizer';
    const data = {
      soil_analysis: soilData.analysis,
      crop_type: soilData.cropType,
      growth_stage: soilData.stage,
      weather_forecast: soilData.weather,
      target_yield: soilData.targetYield
    };

    return await this.makeRequest(endpoint, data);
  }

  /**
   * Optimize irrigation schedule
   */
  async optimizeIrrigation(irrigationData) {
    const endpoint = '/optimize/irrigation';
    const data = {
      crop_type: irrigationData.cropType,
      soil_type: irrigationData.soilType,
      weather_forecast: irrigationData.weather,
      water_availability: irrigationData.waterSupply,
      current_schedule: irrigationData.currentSchedule
    };

    return await this.makeRequest(endpoint, data);
  }

  // ==================== LIVESTOCK PREDICTIONS ====================

  /**
   * Predict livestock health issues
   */
  async predictLivestockHealth(livestockData) {
    const endpoint = '/predict/livestock-health';
    const data = {
      animal_type: livestockData.animalType,
      age: livestockData.age,
      breed: livestockData.breed,
      health_history: livestockData.healthHistory,
      environmental_conditions: livestockData.environment,
      feeding_schedule: livestockData.feeding
    };

    return await this.makeRequest(endpoint, data);
  }

  /**
   * Predict optimal breeding time
   */
  async predictBreedingTime(breedingData) {
    const endpoint = '/predict/breeding-time';
    const data = {
      animal_type: breedingData.animalType,
      age: breedingData.age,
      health_status: breedingData.health,
      seasonal_factors: breedingData.season,
      market_conditions: breedingData.market
    };

    return await this.makeRequest(endpoint, data);
  }

  // ==================== FISHERIES PREDICTIONS ====================

  /**
   * Predict fish harvest time
   */
  async predictFishHarvest(fishData) {
    const endpoint = '/predict/fish-harvest';
    const data = {
      fish_species: fishData.species,
      stocking_date: fishData.stockingDate,
      water_quality: fishData.waterQuality,
      feeding_schedule: fishData.feeding,
      growth_rate: fishData.growthRate
    };

    return await this.makeRequest(endpoint, data);
  }

  /**
   * Optimize feeding schedule for fish
   */
  async optimizeFishFeeding(feedingData) {
    const endpoint = '/optimize/fish-feeding';
    const data = {
      fish_species: feedingData.species,
      water_temperature: feedingData.temperature,
      fish_size: feedingData.size,
      water_quality: feedingData.quality,
      current_feeding: feedingData.currentSchedule
    };

    return await this.makeRequest(endpoint, data);
  }

  // ==================== FORESTRY PREDICTIONS ====================

  /**
   * Predict tree growth and health
   */
  async predictTreeGrowth(treeData) {
    const endpoint = '/predict/tree-growth';
    const data = {
      tree_species: treeData.species,
      age: treeData.age,
      soil_conditions: treeData.soil,
      weather_conditions: treeData.weather,
      management_practices: treeData.practices
    };

    return await this.makeRequest(endpoint, data);
  }

  /**
   * Predict optimal harvest time for timber
   */
  async predictTimberHarvest(timberData) {
    const endpoint = '/predict/timber-harvest';
    const data = {
      tree_species: timberData.species,
      current_size: timberData.size,
      growth_rate: timberData.growthRate,
      market_demand: timberData.market,
      environmental_conditions: timberData.environment
    };

    return await this.makeRequest(endpoint, data);
  }

  // ==================== AGRO-PROCESSING PREDICTIONS ====================

  /**
   * Optimize production schedule
   */
  async optimizeProductionSchedule(productionData) {
    const endpoint = '/optimize/production';
    const data = {
      facility_type: productionData.facilityType,
      raw_materials: productionData.rawMaterials,
      equipment_capacity: productionData.capacity,
      quality_requirements: productionData.quality,
      market_demand: productionData.demand
    };

    return await this.makeRequest(endpoint, data);
  }

  /**
   * Predict product quality
   */
  async predictProductQuality(qualityData) {
    const endpoint = '/predict/product-quality';
    const data = {
      raw_material_quality: qualityData.rawMaterials,
      processing_conditions: qualityData.conditions,
      equipment_status: qualityData.equipment,
      historical_quality: qualityData.history
    };

    return await this.makeRequest(endpoint, data);
  }

  // ==================== MARKET PREDICTIONS ====================

  /**
   * Predict market prices
   */
  async predictMarketPrice(marketData) {
    const endpoint = '/predict/market-price';
    const data = {
      product_type: marketData.productType,
      quality_grade: marketData.quality,
      market_location: marketData.location,
      supply_demand: marketData.supplyDemand,
      seasonal_factors: marketData.season,
      global_trends: marketData.globalTrends
    };

    return await this.makeRequest(endpoint, data);
  }

  /**
   * Predict optimal selling time
   */
  async predictOptimalSellingTime(sellingData) {
    const endpoint = '/predict/optimal-selling';
    const data = {
      product_type: sellingData.productType,
      quantity: sellingData.quantity,
      quality: sellingData.quality,
      storage_capacity: sellingData.storage,
      market_conditions: sellingData.market,
      price_forecast: sellingData.priceForecast
    };

    return await this.makeRequest(endpoint, data);
  }

  // ==================== CROSS-SECTOR INSIGHTS ====================

  /**
   * Generate comprehensive farm insights
   */
  async generateFarmInsights(farmData) {
    const endpoint = '/insights/farm-comprehensive';
    const data = {
      farm_id: farmData.farmId,
      sectors: farmData.sectors,
      historical_data: farmData.history,
      current_conditions: farmData.conditions,
      goals: farmData.goals
    };

    return await this.makeRequest(endpoint, data);
  }

  /**
   * Predict climate adaptation needs
   */
  async predictClimateAdaptation(climateData) {
    const endpoint = '/predict/climate-adaptation';
    const data = {
      location: climateData.location,
      current_practices: climateData.practices,
      climate_projections: climateData.projections,
      vulnerability_assessment: climateData.vulnerability
    };

    return await this.makeRequest(endpoint, data);
  }

  /**
   * Optimize resource allocation across sectors
   */
  async optimizeResourceAllocation(resourceData) {
    const endpoint = '/optimize/resource-allocation';
    const data = {
      available_resources: resourceData.resources,
      sector_requirements: resourceData.requirements,
      priorities: resourceData.priorities,
      constraints: resourceData.constraints
    };

    return await this.makeRequest(endpoint, data);
  }

  // ==================== UTILITY METHODS ====================

  /**
   * Check AI microservice health
   */
  async checkHealth() {
    try {
      const response = await axios.get(`${this.baseURL}/health`, {
        timeout: 5000
      });
      return {
        status: 'healthy',
        response: response.data
      };
    } catch (error) {
      return {
        status: 'unhealthy',
        error: error.message
      };
    }
  }

  /**
   * Get available AI models and capabilities
   */
  async getCapabilities() {
    try {
      const response = await axios.get(`${this.baseURL}/capabilities`, {
        timeout: 5000
      });
      return response.data;
    } catch (error) {
      return {
        models: ['mock_model'],
        capabilities: ['disease_prediction', 'yield_forecast', 'market_analysis'],
        note: 'AI microservice unavailable, showing mock capabilities'
      };
    }
  }
}

module.exports = new AIMicroservice();

/**
 * Sector-Specific Dashboard Service
 * Provides comprehensive analytics and insights for each agricultural sector
 */

const { 
  Farm, Crop, Livestock, Pond, FishStock, Plantation, Tree, 
  ProcessingFacility, ProductionBatch, AIInsight 
} = require('../models');
const aiMicroservice = require('./aiMicroservice');

class DashboardService {
  constructor() {
    this.sectors = ['crops', 'livestock', 'fisheries', 'forestry', 'agro-processing'];
  }

  // ==================== GENERAL DASHBOARD METHODS ====================

  /**
   * Get comprehensive farm overview
   */
  async getFarmOverview(farmId, userId, userRole) {
    try {
      const farm = await Farm.findByPk(farmId);
      if (!farm) {
        throw new Error('Farm not found');
      }

      // Get sector-specific data
      const [cropStats, livestockStats, fisheriesStats, forestryStats, processingStats] = await Promise.all([
        this.getCropStatistics(farmId),
        this.getLivestockStatistics(farmId),
        this.getFisheriesStatistics(farmId),
        this.getForestryStatistics(farmId),
        this.getProcessingStatistics(farmId)
      ]);

      // Get recent AI insights
      const recentInsights = await AIInsight.findAll({
        where: { farmId },
        order: [['createdAt', 'DESC']],
        limit: 5
      });

      // Get weather alerts and market updates
      const alerts = await this.getFarmAlerts(farmId);
      const marketUpdates = await this.getMarketUpdates();

      return {
        farm: {
          id: farm.id,
          name: farm.name,
          location: farm.location,
          size: farm.size,
          establishedDate: farm.establishedDate
        },
        sectors: {
          crops: cropStats,
          livestock: livestockStats,
          fisheries: fisheriesStats,
          forestry: forestryStats,
          processing: processingStats
        },
        insights: recentInsights,
        alerts,
        marketUpdates,
        lastUpdated: new Date()
      };
    } catch (error) {
      console.error('Error getting farm overview:', error);
      throw error;
    }
  }

  /**
   * Get sector-specific dashboard data
   */
  async getSectorDashboard(farmId, sector, userId, userRole) {
    try {
      switch (sector) {
        case 'crops':
          return await this.getCropDashboard(farmId, userId, userRole);
        case 'livestock':
          return await this.getLivestockDashboard(farmId, userId, userRole);
        case 'fisheries':
          return await this.getFisheriesDashboard(farmId, userId, userRole);
        case 'forestry':
          return await this.getForestryDashboard(farmId, userId, userRole);
        case 'agro-processing':
          return await this.getProcessingDashboard(farmId, userId, userRole);
        default:
          throw new Error('Invalid sector specified');
      }
    } catch (error) {
      console.error(`Error getting ${sector} dashboard:`, error);
      throw error;
    }
  }

  // ==================== CROP DASHBOARD ====================

  async getCropDashboard(farmId, userId, userRole) {
    const [
      cropStats,
      recentActivities,
      aiInsights,
      weatherData,
      marketPrices
    ] = await Promise.all([
      this.getCropStatistics(farmId),
      this.getRecentCropActivities(farmId),
      this.getCropAIInsights(farmId),
      this.getWeatherData(farmId),
      this.getCropMarketPrices()
    ]);

    return {
      sector: 'crops',
      statistics: cropStats,
      activities: recentActivities,
      aiInsights,
      weather: weatherData,
      market: marketPrices,
      recommendations: await this.getCropRecommendations(farmId),
      lastUpdated: new Date()
    };
  }

  async getCropStatistics(farmId) {
    const crops = await Crop.findAll({
      where: { farmId },
      include: ['plantings']
    });

    const totalCrops = crops.length;
    const activeCrops = crops.filter(crop => crop.status === 'active').length;
    const totalArea = crops.reduce((sum, crop) => sum + (crop.area || 0), 0);
    
    // Calculate yield estimates
    const estimatedYield = crops.reduce((sum, crop) => {
      return sum + (crop.expectedYield || 0);
    }, 0);

    return {
      totalCrops,
      activeCrops,
      totalArea,
      estimatedYield,
      averageYield: totalCrops > 0 ? estimatedYield / totalCrops : 0,
      cropTypes: [...new Set(crops.map(crop => crop.cropType))],
      healthStatus: this.calculateCropHealthStatus(crops)
    };
  }

  async getRecentCropActivities(farmId) {
    // This would typically come from activity logs
    return [
      {
        id: 1,
        type: 'planting',
        crop: 'Maize',
        date: new Date('2024-11-20'),
        description: 'Planted maize in field A'
      },
      {
        id: 2,
        type: 'fertilization',
        crop: 'Wheat',
        date: new Date('2024-11-18'),
        description: 'Applied NPK fertilizer'
      },
      {
        id: 3,
        type: 'harvest',
        crop: 'Teff',
        date: new Date('2024-11-15'),
        description: 'Harvested teff from field B'
      }
    ];
  }

  async getCropAIInsights(farmId) {
    return await AIInsight.findAll({
      where: { 
        farmId,
        sector: 'crops'
      },
      order: [['createdAt', 'DESC']],
      limit: 5
    });
  }

  async getCropRecommendations(farmId) {
    // Get AI recommendations for crops
    const cropData = await Crop.findAll({ where: { farmId } });
    
    const recommendations = [];
    for (const crop of cropData) {
      try {
        const aiRecommendation = await aiMicroservice.predictCropDisease({
          cropType: crop.cropType,
          growthStage: crop.growthStage,
          weather: await this.getCurrentWeather(farmId),
          soil: await this.getSoilConditions(farmId),
          history: await this.getCropHistory(crop.id)
        });
        
        recommendations.push({
          cropId: crop.id,
          cropType: crop.cropType,
          type: 'disease_prediction',
          recommendation: aiRecommendation
        });
      } catch (error) {
        console.warn('Failed to get AI recommendation for crop:', error.message);
      }
    }

    return recommendations;
  }

  // ==================== LIVESTOCK DASHBOARD ====================

  async getLivestockDashboard(farmId, userId, userRole) {
    const [
      livestockStats,
      recentActivities,
      aiInsights,
      healthAlerts,
      marketPrices
    ] = await Promise.all([
      this.getLivestockStatistics(farmId),
      this.getRecentLivestockActivities(farmId),
      this.getLivestockAIInsights(farmId),
      this.getLivestockHealthAlerts(farmId),
      this.getLivestockMarketPrices()
    ]);

    return {
      sector: 'livestock',
      statistics: livestockStats,
      activities: recentActivities,
      aiInsights,
      healthAlerts,
      market: marketPrices,
      recommendations: await this.getLivestockRecommendations(farmId),
      lastUpdated: new Date()
    };
  }

  async getLivestockStatistics(farmId) {
    const livestock = await Livestock.findAll({
      where: { farmId }
    });

    const totalAnimals = livestock.length;
    const healthyAnimals = livestock.filter(animal => animal.healthStatus === 'healthy').length;
    const breedingAge = livestock.filter(animal => animal.age >= 18 && animal.age <= 60).length;
    
    const totalValue = livestock.reduce((sum, animal) => sum + (animal.estimatedValue || 0), 0);

    return {
      totalAnimals,
      healthyAnimals,
      breedingAge,
      totalValue,
      averageValue: totalAnimals > 0 ? totalValue / totalAnimals : 0,
      animalTypes: [...new Set(livestock.map(animal => animal.animalType))],
      healthStatus: this.calculateLivestockHealthStatus(livestock)
    };
  }

  async getRecentLivestockActivities(farmId) {
    return [
      {
        id: 1,
        type: 'vaccination',
        animal: 'Cattle',
        date: new Date('2024-11-22'),
        description: 'Vaccinated 15 cattle against FMD'
      },
      {
        id: 2,
        type: 'breeding',
        animal: 'Sheep',
        date: new Date('2024-11-20'),
        description: 'Breeding program initiated'
      },
      {
        id: 3,
        type: 'health_check',
        animal: 'Goats',
        date: new Date('2024-11-18'),
        description: 'Routine health check completed'
      }
    ];
  }

  async getLivestockAIInsights(farmId) {
    return await AIInsight.findAll({
      where: { 
        farmId,
        sector: 'livestock'
      },
      order: [['createdAt', 'DESC']],
      limit: 5
    });
  }

  async getLivestockRecommendations(farmId) {
    const livestock = await Livestock.findAll({ where: { farmId } });
    
    const recommendations = [];
    for (const animal of livestock) {
      try {
        const aiRecommendation = await aiMicroservice.predictLivestockHealth({
          animalType: animal.animalType,
          age: animal.age,
          breed: animal.breed,
          healthHistory: await this.getAnimalHealthHistory(animal.id),
          environment: await this.getLivestockEnvironment(farmId),
          feeding: await this.getFeedingSchedule(animal.id)
        });
        
        recommendations.push({
          animalId: animal.id,
          animalType: animal.animalType,
          type: 'health_prediction',
          recommendation: aiRecommendation
        });
      } catch (error) {
        console.warn('Failed to get AI recommendation for livestock:', error.message);
      }
    }

    return recommendations;
  }

  // ==================== FISHERIES DASHBOARD ====================

  async getFisheriesDashboard(farmId, userId, userRole) {
    const [
      fisheriesStats,
      recentActivities,
      aiInsights,
      waterQuality,
      marketPrices
    ] = await Promise.all([
      this.getFisheriesStatistics(farmId),
      this.getRecentFisheriesActivities(farmId),
      this.getFisheriesAIInsights(farmId),
      this.getWaterQualityData(farmId),
      this.getFisheriesMarketPrices()
    ]);

    return {
      sector: 'fisheries',
      statistics: fisheriesStats,
      activities: recentActivities,
      aiInsights,
      waterQuality,
      market: marketPrices,
      recommendations: await this.getFisheriesRecommendations(farmId),
      lastUpdated: new Date()
    };
  }

  async getFisheriesStatistics(farmId) {
    const ponds = await Pond.findAll({
      where: { farmId },
      include: ['fishStocks']
    });

    const totalPonds = ponds.length;
    const activePonds = ponds.filter(pond => pond.status === 'active').length;
    const totalArea = ponds.reduce((sum, pond) => sum + (pond.area || 0), 0);
    
    const totalFish = ponds.reduce((sum, pond) => {
      return sum + pond.fishStocks.reduce((stockSum, stock) => stockSum + (stock.quantity || 0), 0);
    }, 0);

    return {
      totalPonds,
      activePonds,
      totalArea,
      totalFish,
      averageFishPerPond: totalPonds > 0 ? totalFish / totalPonds : 0,
      fishSpecies: [...new Set(ponds.flatMap(pond => 
        pond.fishStocks.map(stock => stock.species)
      ))],
      waterQuality: this.calculateWaterQualityStatus(ponds)
    };
  }

  async getRecentFisheriesActivities(farmId) {
    return [
      {
        id: 1,
        type: 'feeding',
        pond: 'Pond A',
        date: new Date('2024-11-22'),
        description: 'Fed 50kg of fish feed'
      },
      {
        id: 2,
        type: 'water_quality_check',
        pond: 'Pond B',
        date: new Date('2024-11-20'),
        description: 'Water quality parameters checked'
      },
      {
        id: 3,
        type: 'harvest',
        pond: 'Pond C',
        date: new Date('2024-11-18'),
        description: 'Harvested 200kg of tilapia'
      }
    ];
  }

  async getFisheriesAIInsights(farmId) {
    return await AIInsight.findAll({
      where: { 
        farmId,
        sector: 'fisheries'
      },
      order: [['createdAt', 'DESC']],
      limit: 5
    });
  }

  async getFisheriesRecommendations(farmId) {
    const ponds = await Pond.findAll({ 
      where: { farmId },
      include: ['fishStocks']
    });
    
    const recommendations = [];
    for (const pond of ponds) {
      try {
        const aiRecommendation = await aiMicroservice.predictFishHarvest({
          species: pond.fishStocks[0]?.species || 'tilapia',
          stockingDate: pond.fishStocks[0]?.stockingDate,
          waterQuality: await this.getPondWaterQuality(pond.id),
          feeding: await this.getPondFeedingSchedule(pond.id),
          growthRate: await this.getFishGrowthRate(pond.id)
        });
        
        recommendations.push({
          pondId: pond.id,
          pondName: pond.name,
          type: 'harvest_prediction',
          recommendation: aiRecommendation
        });
      } catch (error) {
        console.warn('Failed to get AI recommendation for fisheries:', error.message);
      }
    }

    return recommendations;
  }

  // ==================== FORESTRY DASHBOARD ====================

  async getForestryDashboard(farmId, userId, userRole) {
    const [
      forestryStats,
      recentActivities,
      aiInsights,
      environmentalAlerts,
      marketPrices
    ] = await Promise.all([
      this.getForestryStatistics(farmId),
      this.getRecentForestryActivities(farmId),
      this.getForestryAIInsights(farmId),
      this.getEnvironmentalAlerts(farmId),
      this.getForestryMarketPrices()
    ]);

    return {
      sector: 'forestry',
      statistics: forestryStats,
      activities: recentActivities,
      aiInsights,
      environmentalAlerts,
      market: marketPrices,
      recommendations: await this.getForestryRecommendations(farmId),
      lastUpdated: new Date()
    };
  }

  async getForestryStatistics(farmId) {
    const plantations = await Plantation.findAll({
      where: { farmId },
      include: ['trees', 'forestProducts']
    });

    const totalPlantations = plantations.length;
    const activePlantations = plantations.filter(plantation => plantation.status === 'growing' || plantation.status === 'mature').length;
    const totalArea = plantations.reduce((sum, plantation) => sum + (plantation.area || 0), 0);
    
    const totalTrees = plantations.reduce((sum, plantation) => sum + plantation.trees.length, 0);
    const totalProducts = plantations.reduce((sum, plantation) => sum + plantation.forestProducts.length, 0);

    return {
      totalPlantations,
      activePlantations,
      totalArea,
      totalTrees,
      totalProducts,
      averageTreesPerPlantation: totalPlantations > 0 ? totalTrees / totalPlantations : 0,
      plantationTypes: [...new Set(plantations.map(plantation => plantation.plantationType))],
      environmentalStatus: this.calculateEnvironmentalStatus(plantations)
    };
  }

  async getRecentForestryActivities(farmId) {
    return [
      {
        id: 1,
        type: 'planting',
        plantation: 'Eucalyptus Block A',
        date: new Date('2024-11-20'),
        description: 'Planted 500 eucalyptus seedlings'
      },
      {
        id: 2,
        type: 'harvest',
        plantation: 'Fruit Orchard',
        date: new Date('2024-11-18'),
        description: 'Harvested 200kg of avocados'
      },
      {
        id: 3,
        type: 'environmental_check',
        plantation: 'Bamboo Grove',
        date: new Date('2024-11-15'),
        description: 'Environmental monitoring completed'
      }
    ];
  }

  async getForestryAIInsights(farmId) {
    return await AIInsight.findAll({
      where: { 
        farmId,
        sector: 'forestry'
      },
      order: [['createdAt', 'DESC']],
      limit: 5
    });
  }

  async getForestryRecommendations(farmId) {
    const plantations = await Plantation.findAll({ 
      where: { farmId },
      include: ['trees']
    });
    
    const recommendations = [];
    for (const plantation of plantations) {
      try {
        const aiRecommendation = await aiMicroservice.predictTreeGrowth({
          species: plantation.plantationType,
          age: this.calculatePlantationAge(plantation.plantingDate),
          soil: await this.getPlantationSoilConditions(plantation.id),
          weather: await this.getCurrentWeather(farmId),
          practices: await this.getForestryPractices(plantation.id)
        });
        
        recommendations.push({
          plantationId: plantation.id,
          plantationName: plantation.name,
          type: 'growth_prediction',
          recommendation: aiRecommendation
        });
      } catch (error) {
        console.warn('Failed to get AI recommendation for forestry:', error.message);
      }
    }

    return recommendations;
  }

  // ==================== AGRO-PROCESSING DASHBOARD ====================

  async getProcessingDashboard(farmId, userId, userRole) {
    const [
      processingStats,
      recentActivities,
      aiInsights,
      qualityAlerts,
      marketPrices
    ] = await Promise.all([
      this.getProcessingStatistics(farmId),
      this.getRecentProcessingActivities(farmId),
      this.getProcessingAIInsights(farmId),
      this.getQualityAlerts(farmId),
      this.getProcessingMarketPrices()
    ]);

    return {
      sector: 'agro-processing',
      statistics: processingStats,
      activities: recentActivities,
      aiInsights,
      qualityAlerts,
      market: marketPrices,
      recommendations: await this.getProcessingRecommendations(farmId),
      lastUpdated: new Date()
    };
  }

  async getProcessingStatistics(farmId) {
    const facilities = await ProcessingFacility.findAll({
      where: { farmId },
      include: ['productionBatches']
    });

    const totalFacilities = facilities.length;
    const operationalFacilities = facilities.filter(facility => facility.status === 'operational').length;
    const totalCapacity = facilities.reduce((sum, facility) => sum + (facility.capacity || 0), 0);
    
    const totalBatches = facilities.reduce((sum, facility) => sum + facility.productionBatches.length, 0);
    const completedBatches = facilities.reduce((sum, facility) => 
      sum + facility.productionBatches.filter(batch => batch.status === 'completed').length, 0);

    return {
      totalFacilities,
      operationalFacilities,
      totalCapacity,
      totalBatches,
      completedBatches,
      completionRate: totalBatches > 0 ? (completedBatches / totalBatches) * 100 : 0,
      facilityTypes: [...new Set(facilities.map(facility => facility.facilityType))],
      qualityStatus: this.calculateProcessingQualityStatus(facilities)
    };
  }

  async getRecentProcessingActivities(farmId) {
    return [
      {
        id: 1,
        type: 'production',
        facility: 'Coffee Processing Plant',
        date: new Date('2024-11-22'),
        description: 'Completed batch COFFEE-2024-001'
      },
      {
        id: 2,
        type: 'quality_check',
        facility: 'Grain Milling Center',
        date: new Date('2024-11-20'),
        description: 'Quality check passed for wheat flour'
      },
      {
        id: 3,
        type: 'raw_material',
        facility: 'Dairy Processing Unit',
        date: new Date('2024-11-18'),
        description: 'Received 800L fresh milk'
      }
    ];
  }

  async getProcessingAIInsights(farmId) {
    return await AIInsight.findAll({
      where: { 
        farmId,
        sector: 'agro-processing'
      },
      order: [['createdAt', 'DESC']],
      limit: 5
    });
  }

  async getProcessingRecommendations(farmId) {
    const facilities = await ProcessingFacility.findAll({ 
      where: { farmId },
      include: ['rawMaterials', 'productionBatches']
    });
    
    const recommendations = [];
    for (const facility of facilities) {
      try {
        const aiRecommendation = await aiMicroservice.optimizeProductionSchedule({
          facilityType: facility.facilityType,
          rawMaterials: facility.rawMaterials,
          capacity: facility.capacity,
          quality: await this.getFacilityQualityRequirements(facility.id),
          demand: await this.getMarketDemand(facility.facilityType)
        });
        
        recommendations.push({
          facilityId: facility.id,
          facilityName: facility.name,
          type: 'production_optimization',
          recommendation: aiRecommendation
        });
      } catch (error) {
        console.warn('Failed to get AI recommendation for processing:', error.message);
      }
    }

    return recommendations;
  }

  // ==================== UTILITY METHODS ====================

  calculateCropHealthStatus(crops) {
    const healthy = crops.filter(crop => crop.healthStatus === 'healthy').length;
    const total = crops.length;
    return {
      healthy: healthy,
      total: total,
      percentage: total > 0 ? (healthy / total) * 100 : 0
    };
  }

  calculateLivestockHealthStatus(livestock) {
    const healthy = livestock.filter(animal => animal.healthStatus === 'healthy').length;
    const total = livestock.length;
    return {
      healthy: healthy,
      total: total,
      percentage: total > 0 ? (healthy / total) * 100 : 0
    };
  }

  calculateWaterQualityStatus(ponds) {
    // This would be calculated based on actual water quality measurements
    return {
      good: 2,
      fair: 1,
      poor: 0,
      total: 3
    };
  }

  calculateEnvironmentalStatus(plantations) {
    // This would be calculated based on environmental alerts and conditions
    return {
      stable: 2,
      warning: 1,
      critical: 0,
      total: 3
    };
  }

  calculateProcessingQualityStatus(facilities) {
    // This would be calculated based on quality check results
    return {
      excellent: 1,
      good: 1,
      fair: 1,
      poor: 0,
      total: 3
    };
  }

  // Mock data methods - these would be replaced with actual data sources
  async getWeatherData(farmId) {
    return {
      temperature: 25.5,
      humidity: 65,
      rainfall: 0,
      windSpeed: 12,
      forecast: 'sunny'
    };
  }

  async getCurrentWeather(farmId) {
    return {
      temperature: 25.5,
      humidity: 65,
      rainfall: 0
    };
  }

  async getSoilConditions(farmId) {
    return {
      ph: 6.5,
      moisture: 45,
      nutrients: 'good'
    };
  }

  async getCropHistory(cropId) {
    return [];
  }

  async getAnimalHealthHistory(animalId) {
    return [];
  }

  async getLivestockEnvironment(farmId) {
    return {
      temperature: 25,
      humidity: 60,
      ventilation: 'good'
    };
  }

  async getFeedingSchedule(animalId) {
    return {
      frequency: 'twice_daily',
      amount: '5kg'
    };
  }

  async getPondWaterQuality(pondId) {
    return {
      ph: 7.2,
      temperature: 28,
      oxygen: 6.5
    };
  }

  async getPondFeedingSchedule(pondId) {
    return {
      frequency: 'twice_daily',
      amount: '50kg'
    };
  }

  async getFishGrowthRate(pondId) {
    return 0.5; // kg per month
  }

  async getEnvironmentalAlerts(farmId) {
    return [];
  }

  async getPlantationSoilConditions(plantationId) {
    return {
      ph: 6.8,
      moisture: 50,
      nutrients: 'good'
    };
  }

  async getForestryPractices(plantationId) {
    return {
      irrigation: 'drip',
      pruning: 'regular',
      fertilization: 'seasonal'
    };
  }

  calculatePlantationAge(plantingDate) {
    const now = new Date();
    const age = now.getFullYear() - plantingDate.getFullYear();
    return age;
  }

  async getQualityAlerts(farmId) {
    return [];
  }

  async getFacilityQualityRequirements(facilityId) {
    return {
      standards: ['ISO 22000', 'HACCP'],
      parameters: ['moisture', 'protein', 'ash']
    };
  }

  async getMarketDemand(facilityType) {
    return {
      demand: 'high',
      trend: 'increasing'
    };
  }

  async getFarmAlerts(farmId) {
    return [
      {
        type: 'weather',
        severity: 'medium',
        message: 'Heavy rainfall expected in 3 days',
        date: new Date()
      }
    ];
  }

  async getMarketUpdates() {
    return [
      {
        product: 'Coffee',
        price: 45.50,
        trend: 'increasing',
        change: '+2.5%'
      }
    ];
  }

  async getCropMarketPrices() {
    return [
      { crop: 'Maize', price: 18.50, unit: 'ETB/kg' },
      { crop: 'Wheat', price: 22.00, unit: 'ETB/kg' },
      { crop: 'Teff', price: 35.00, unit: 'ETB/kg' }
    ];
  }

  async getLivestockMarketPrices() {
    return [
      { animal: 'Cattle', price: 25000, unit: 'ETB/head' },
      { animal: 'Sheep', price: 3500, unit: 'ETB/head' },
      { animal: 'Goats', price: 2800, unit: 'ETB/head' }
    ];
  }

  async getFisheriesMarketPrices() {
    return [
      { fish: 'Tilapia', price: 120, unit: 'ETB/kg' },
      { fish: 'Catfish', price: 150, unit: 'ETB/kg' },
      { fish: 'Carp', price: 100, unit: 'ETB/kg' }
    ];
  }

  async getForestryMarketPrices() {
    return [
      { product: 'Timber', price: 2500, unit: 'ETB/m³' },
      { product: 'Fruits', price: 45, unit: 'ETB/kg' },
      { product: 'Bamboo', price: 15, unit: 'ETB/piece' }
    ];
  }

  async getProcessingMarketPrices() {
    return [
      { product: 'Coffee Beans', price: 180, unit: 'ETB/kg' },
      { product: 'Flour', price: 25, unit: 'ETB/kg' },
      { product: 'Dairy Products', price: 35, unit: 'ETB/liter' }
    ];
  }

  async getLivestockHealthAlerts(farmId) {
    return [
      {
        type: 'vaccination_due',
        severity: 'medium',
        message: 'FMD vaccination due for 15 cattle',
        date: new Date()
      }
    ];
  }
}

module.exports = new DashboardService();

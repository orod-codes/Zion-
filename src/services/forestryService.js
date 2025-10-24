const { Plantation, Tree, ForestProduct, EnvironmentalAlert, Farm } = require('../models');
const { Op } = require('sequelize');

class ForestryService {
  // Plantation Management
  async createPlantation(farmId, plantationData) {
    try {
      const plantation = await Plantation.create({
        farmId,
        ...plantationData
      });
      return plantation;
    } catch (error) {
      throw new Error(`Failed to create plantation: ${error.message}`);
    }
  }

  async getPlantationsByFarm(farmId, options = {}) {
    try {
      const { page = 1, limit = 10, plantationType, status } = options;
      const offset = (page - 1) * limit;
      
      const whereClause = { farmId };
      if (plantationType) {
        whereClause.plantationType = plantationType;
      }
      if (status) {
        whereClause.status = status;
      }

      const plantations = await Plantation.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: Tree,
            as: 'trees',
            required: false
          }
        ],
        limit: parseInt(limit),
        offset,
        order: [['establishmentDate', 'DESC']]
      });

      return {
        plantations: plantations.rows,
        total: plantations.count,
        page: parseInt(page),
        totalPages: Math.ceil(plantations.count / limit)
      };
    } catch (error) {
      throw new Error(`Failed to get plantations: ${error.message}`);
    }
  }

  async getPlantationById(plantationId) {
    try {
      const plantation = await Plantation.findByPk(plantationId, {
        include: [
          {
            model: Tree,
            as: 'trees'
          },
          {
            model: ForestProduct,
            as: 'forestProducts',
            limit: 10,
            order: [['harvestDate', 'DESC']]
          },
          {
            model: EnvironmentalAlert,
            as: 'environmentalAlerts',
            limit: 5,
            order: [['detectedDate', 'DESC']]
          }
        ]
      });

      if (!plantation) {
        throw new Error('Plantation not found');
      }

      return plantation;
    } catch (error) {
      throw new Error(`Failed to get plantation: ${error.message}`);
    }
  }

  async updatePlantation(plantationId, updateData) {
    try {
      const plantation = await Plantation.findByPk(plantationId);
      if (!plantation) {
        throw new Error('Plantation not found');
      }

      await plantation.update(updateData);
      return plantation;
    } catch (error) {
      throw new Error(`Failed to update plantation: ${error.message}`);
    }
  }

  async deletePlantation(plantationId) {
    try {
      const plantation = await Plantation.findByPk(plantationId);
      if (!plantation) {
        throw new Error('Plantation not found');
      }

      await plantation.destroy();
      return { message: 'Plantation deleted successfully' };
    } catch (error) {
      throw new Error(`Failed to delete plantation: ${error.message}`);
    }
  }

  // Tree Management
  async createTree(plantationId, treeData) {
    try {
      const tree = await Tree.create({
        plantationId,
        ...treeData
      });
      return tree;
    } catch (error) {
      throw new Error(`Failed to create tree: ${error.message}`);
    }
  }

  async getTreesByPlantation(plantationId, options = {}) {
    try {
      const { page = 1, limit = 20, treeType, healthStatus } = options;
      const offset = (page - 1) * limit;
      
      const whereClause = { plantationId };
      if (treeType) {
        whereClause.treeType = treeType;
      }
      if (healthStatus) {
        whereClause.healthStatus = healthStatus;
      }

      const trees = await Tree.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: Plantation,
            as: 'plantation',
            attributes: ['name', 'plantationType']
          }
        ],
        limit: parseInt(limit),
        offset,
        order: [['plantingDate', 'DESC']]
      });

      return {
        trees: trees.rows,
        total: trees.count,
        page: parseInt(page),
        totalPages: Math.ceil(trees.count / limit)
      };
    } catch (error) {
      throw new Error(`Failed to get trees: ${error.message}`);
    }
  }

  async updateTree(treeId, updateData) {
    try {
      const tree = await Tree.findByPk(treeId);
      if (!tree) {
        throw new Error('Tree not found');
      }

      await tree.update(updateData);
      return tree;
    } catch (error) {
      throw new Error(`Failed to update tree: ${error.message}`);
    }
  }

  // Forest Product Management
  async recordForestProduct(productData) {
    try {
      const forestProduct = await ForestProduct.create(productData);
      return forestProduct;
    } catch (error) {
      throw new Error(`Failed to record forest product: ${error.message}`);
    }
  }

  async getForestProducts(options = {}) {
    try {
      const { page = 1, limit = 20, productType, plantationId, startDate, endDate } = options;
      const offset = (page - 1) * limit;
      
      const whereClause = {};
      if (productType) {
        whereClause.productType = productType;
      }
      if (plantationId) {
        whereClause.plantationId = plantationId;
      }
      if (startDate && endDate) {
        whereClause.harvestDate = {
          [Op.between]: [startDate, endDate]
        };
      }

      const forestProducts = await ForestProduct.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: Plantation,
            as: 'plantation',
            attributes: ['name', 'plantationType']
          },
          {
            model: Tree,
            as: 'tree',
            attributes: ['species', 'treeType'],
            required: false
          }
        ],
        limit: parseInt(limit),
        offset,
        order: [['harvestDate', 'DESC']]
      });

      return {
        forestProducts: forestProducts.rows,
        total: forestProducts.count,
        page: parseInt(page),
        totalPages: Math.ceil(forestProducts.count / limit)
      };
    } catch (error) {
      throw new Error(`Failed to get forest products: ${error.message}`);
    }
  }

  // Environmental Alert Management
  async createEnvironmentalAlert(alertData) {
    try {
      const alert = await EnvironmentalAlert.create(alertData);
      return alert;
    } catch (error) {
      throw new Error(`Failed to create environmental alert: ${error.message}`);
    }
  }

  async getEnvironmentalAlerts(options = {}) {
    try {
      const { page = 1, limit = 20, alertType, severity, status, farmId } = options;
      const offset = (page - 1) * limit;
      
      const whereClause = {};
      if (alertType) {
        whereClause.alertType = alertType;
      }
      if (severity) {
        whereClause.severity = severity;
      }
      if (status) {
        whereClause.status = status;
      }
      if (farmId) {
        whereClause.farmId = farmId;
      }

      const alerts = await EnvironmentalAlert.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: Plantation,
            as: 'plantation',
            attributes: ['name', 'plantationType'],
            required: false
          },
          {
            model: Farm,
            as: 'farm',
            attributes: ['name'],
            required: false
          }
        ],
        limit: parseInt(limit),
        offset,
        order: [['detectedDate', 'DESC']]
      });

      return {
        alerts: alerts.rows,
        total: alerts.count,
        page: parseInt(page),
        totalPages: Math.ceil(alerts.count / limit)
      };
    } catch (error) {
      throw new Error(`Failed to get environmental alerts: ${error.message}`);
    }
  }

  async updateEnvironmentalAlert(alertId, updateData) {
    try {
      const alert = await EnvironmentalAlert.findByPk(alertId);
      if (!alert) {
        throw new Error('Environmental alert not found');
      }

      await alert.update(updateData);
      return alert;
    } catch (error) {
      throw new Error(`Failed to update environmental alert: ${error.message}`);
    }
  }

  // Analytics and Insights
  async getForestryAnalytics(farmId) {
    try {
      const plantations = await Plantation.findAll({
        where: { farmId },
        include: [
          {
            model: Tree,
            as: 'trees'
          },
          {
            model: ForestProduct,
            as: 'forestProducts'
          }
        ]
      });

      const analytics = {
        totalPlantations: plantations.length,
        totalArea: plantations.reduce((sum, p) => sum + (p.area || 0), 0),
        totalTrees: 0,
        treeTypes: {},
        healthStatus: {},
        recentHarvests: 0,
        totalValue: 0,
        carbonSequestration: 0,
        environmentalAlerts: 0
      };

      plantations.forEach(plantation => {
        analytics.totalTrees += plantation.trees.length;
        analytics.recentHarvests += plantation.forestProducts.length;
        
        plantation.trees.forEach(tree => {
          // Count by tree type
          analytics.treeTypes[tree.treeType] = (analytics.treeTypes[tree.treeType] || 0) + 1;
          
          // Count by health status
          analytics.healthStatus[tree.healthStatus] = (analytics.healthStatus[tree.healthStatus] || 0) + 1;
          
          // Sum carbon sequestration
          analytics.carbonSequestration += tree.carbonSequestration || 0;
        });

        plantation.forestProducts.forEach(product => {
          analytics.totalValue += product.totalValue || 0;
        });
      });

      return analytics;
    } catch (error) {
      throw new Error(`Failed to get forestry analytics: ${error.message}`);
    }
  }

  async getGrowthProjections(plantationId) {
    try {
      const trees = await Tree.findAll({
        where: { plantationId },
        order: [['plantingDate', 'ASC']]
      });

      const projections = trees.map(tree => {
        const ageInYears = (new Date() - new Date(tree.plantingDate)) / (1000 * 60 * 60 * 24 * 365);
        const expectedMaturityAge = tree.expectedMaturityAge || 10;
        const maturityProgress = Math.min(100, (ageInYears / expectedMaturityAge) * 100);

        return {
          species: tree.species,
          currentHeight: tree.height,
          currentDiameter: tree.diameter,
          ageInYears: Math.round(ageInYears * 100) / 100,
          maturityProgress,
          expectedMaturityAge,
          yearsToMaturity: Math.max(0, expectedMaturityAge - ageInYears),
          estimatedValue: tree.economicValue,
          carbonSequestration: tree.carbonSequestration
        };
      });

      return projections;
    } catch (error) {
      throw new Error(`Failed to get growth projections: ${error.message}`);
    }
  }

  async getHarvestSchedule(plantationId) {
    try {
      const trees = await Tree.findAll({
        where: { plantationId },
        order: [['plantingDate', 'ASC']]
      });

      const harvestSchedule = trees.map(tree => {
        const plantingDate = new Date(tree.plantingDate);
        const expectedMaturityAge = tree.expectedMaturityAge || 10;
        const expectedHarvestDate = new Date(plantingDate);
        expectedHarvestDate.setFullYear(expectedHarvestDate.getFullYear() + expectedMaturityAge);

        return {
          species: tree.species,
          treeType: tree.treeType,
          plantingDate,
          expectedHarvestDate,
          currentAge: Math.floor((new Date() - plantingDate) / (1000 * 60 * 60 * 24 * 365)),
          expectedMaturityAge,
          readinessScore: Math.min(100, ((new Date() - plantingDate) / (1000 * 60 * 60 * 24 * 365)) / expectedMaturityAge * 100),
          estimatedYield: this.estimateYield(tree),
          estimatedValue: tree.economicValue
        };
      }).sort((a, b) => new Date(a.expectedHarvestDate) - new Date(b.expectedHarvestDate));

      return harvestSchedule;
    } catch (error) {
      throw new Error(`Failed to get harvest schedule: ${error.message}`);
    }
  }

  // Helper Methods
  estimateYield(tree) {
    // Simple yield estimation based on tree type and size
    const baseYield = {
      'timber': tree.diameter * 0.1, // cubic meters
      'fruit': tree.height * 2, // kg
      'nut': tree.height * 1.5, // kg
      'medicinal': tree.height * 0.5, // kg
      'fuel': tree.diameter * 0.05, // cubic meters
      'fodder': tree.height * 3, // kg
      'mixed': tree.height * 1 // kg
    };

    return baseYield[tree.treeType] || 0;
  }

  async getSustainabilityScore(plantationId) {
    try {
      const plantation = await Plantation.findByPk(plantationId, {
        include: [
          {
            model: Tree,
            as: 'trees'
          },
          {
            model: EnvironmentalAlert,
            as: 'environmentalAlerts'
          }
        ]
      });

      if (!plantation) {
        throw new Error('Plantation not found');
      }

      let score = 100; // Start with perfect score

      // Deduct points for environmental alerts
      const criticalAlerts = plantation.environmentalAlerts.filter(alert => alert.severity === 'critical').length;
      const highAlerts = plantation.environmentalAlerts.filter(alert => alert.severity === 'high').length;
      score -= (criticalAlerts * 20) + (highAlerts * 10);

      // Deduct points for poor tree health
      const poorHealthTrees = plantation.trees.filter(tree => tree.healthStatus === 'poor').length;
      const deadTrees = plantation.trees.filter(tree => tree.healthStatus === 'dead').length;
      score -= (poorHealthTrees * 5) + (deadTrees * 15);

      // Bonus points for good practices
      if (plantation.fertilizerApplication) score += 5;
      if (plantation.pestControl) score += 5;
      if (plantation.irrigationSystem !== 'none') score += 10;

      return Math.max(0, Math.min(100, score));
    } catch (error) {
      throw new Error(`Failed to calculate sustainability score: ${error.message}`);
    }
  }
}

module.exports = new ForestryService();

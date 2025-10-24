const { ProcessingFacility, RawMaterial, ProductionBatch, QualityCheck, Farm } = require('../models');
const { Op } = require('sequelize');

class AgroProcessingService {
  // Processing Facility Management
  async createProcessingFacility(farmId, facilityData) {
    try {
      const facility = await ProcessingFacility.create({
        farmId,
        ...facilityData
      });
      return facility;
    } catch (error) {
      throw new Error(`Failed to create processing facility: ${error.message}`);
    }
  }

  async getProcessingFacilitiesByFarm(farmId, options = {}) {
    try {
      const { page = 1, limit = 10, facilityType, status } = options;
      const offset = (page - 1) * limit;
      
      const whereClause = { farmId };
      if (facilityType) {
        whereClause.facilityType = facilityType;
      }
      if (status) {
        whereClause.status = status;
      }

      const facilities = await ProcessingFacility.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: ProductionBatch,
            as: 'productionBatches',
            required: false,
            limit: 5,
            order: [['productionDate', 'DESC']]
          }
        ],
        limit: parseInt(limit),
        offset,
        order: [['establishmentDate', 'DESC']]
      });

      return {
        facilities: facilities.rows,
        total: facilities.count,
        page: parseInt(page),
        totalPages: Math.ceil(facilities.count / limit)
      };
    } catch (error) {
      throw new Error(`Failed to get processing facilities: ${error.message}`);
    }
  }

  async getProcessingFacilityById(facilityId) {
    try {
      const facility = await ProcessingFacility.findByPk(facilityId, {
        include: [
          {
            model: RawMaterial,
            as: 'rawMaterials',
            limit: 10,
            order: [['purchaseDate', 'DESC']]
          },
          {
            model: ProductionBatch,
            as: 'productionBatches',
            limit: 10,
            order: [['productionDate', 'DESC']]
          }
        ]
      });

      if (!facility) {
        throw new Error('Processing facility not found');
      }

      return facility;
    } catch (error) {
      throw new Error(`Failed to get processing facility: ${error.message}`);
    }
  }

  async updateProcessingFacility(facilityId, updateData) {
    try {
      const facility = await ProcessingFacility.findByPk(facilityId);
      if (!facility) {
        throw new Error('Processing facility not found');
      }

      await facility.update(updateData);
      return facility;
    } catch (error) {
      throw new Error(`Failed to update processing facility: ${error.message}`);
    }
  }

  // Raw Material Management
  async addRawMaterial(facilityId, materialData) {
    try {
      const rawMaterial = await RawMaterial.create({
        processingFacilityId: facilityId,
        ...materialData
      });
      return rawMaterial;
    } catch (error) {
      throw new Error(`Failed to add raw material: ${error.message}`);
    }
  }

  async getRawMaterialsByFacility(facilityId, options = {}) {
    try {
      const { page = 1, limit = 20, materialType, quality } = options;
      const offset = (page - 1) * limit;
      
      const whereClause = { processingFacilityId: facilityId };
      if (materialType) {
        whereClause.materialType = materialType;
      }
      if (quality) {
        whereClause.quality = quality;
      }

      const rawMaterials = await RawMaterial.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: ProcessingFacility,
            as: 'processingFacility',
            attributes: ['name', 'facilityType']
          }
        ],
        limit: parseInt(limit),
        offset,
        order: [['purchaseDate', 'DESC']]
      });

      return {
        rawMaterials: rawMaterials.rows,
        total: rawMaterials.count,
        page: parseInt(page),
        totalPages: Math.ceil(rawMaterials.count / limit)
      };
    } catch (error) {
      throw new Error(`Failed to get raw materials: ${error.message}`);
    }
  }

  // Production Batch Management
  async createProductionBatch(facilityId, batchData) {
    try {
      const batch = await ProductionBatch.create({
        processingFacilityId: facilityId,
        ...batchData
      });
      return batch;
    } catch (error) {
      throw new Error(`Failed to create production batch: ${error.message}`);
    }
  }

  async getProductionBatchesByFacility(facilityId, options = {}) {
    try {
      const { page = 1, limit = 20, status, startDate, endDate } = options;
      const offset = (page - 1) * limit;
      
      const whereClause = { processingFacilityId: facilityId };
      if (status) {
        whereClause.status = status;
      }
      if (startDate && endDate) {
        whereClause.productionDate = {
          [Op.between]: [startDate, endDate]
        };
      }

      const batches = await ProductionBatch.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: ProcessingFacility,
            as: 'processingFacility',
            attributes: ['name', 'facilityType']
          },
          {
            model: QualityCheck,
            as: 'qualityChecks',
            required: false
          }
        ],
        limit: parseInt(limit),
        offset,
        order: [['productionDate', 'DESC']]
      });

      return {
        batches: batches.rows,
        total: batches.count,
        page: parseInt(page),
        totalPages: Math.ceil(batches.count / limit)
      };
    } catch (error) {
      throw new Error(`Failed to get production batches: ${error.message}`);
    }
  }

  async updateProductionBatch(batchId, updateData) {
    try {
      const batch = await ProductionBatch.findByPk(batchId);
      if (!batch) {
        throw new Error('Production batch not found');
      }

      await batch.update(updateData);
      return batch;
    } catch (error) {
      throw new Error(`Failed to update production batch: ${error.message}`);
    }
  }

  // Quality Check Management
  async performQualityCheck(batchId, checkData) {
    try {
      const qualityCheck = await QualityCheck.create({
        productionBatchId: batchId,
        ...checkData
      });

      // Update batch status based on quality check results
      const batch = await ProductionBatch.findByPk(batchId);
      if (qualityCheck.compliance === 'non_compliant') {
        await batch.update({ status: 'quality_check' });
      } else if (qualityCheck.compliance === 'compliant') {
        await batch.update({ status: 'completed' });
      }

      return qualityCheck;
    } catch (error) {
      throw new Error(`Failed to perform quality check: ${error.message}`);
    }
  }

  async getQualityChecksByBatch(batchId, options = {}) {
    try {
      const { page = 1, limit = 20, checkType } = options;
      const offset = (page - 1) * limit;
      
      const whereClause = { productionBatchId: batchId };
      if (checkType) {
        whereClause.checkType = checkType;
      }

      const qualityChecks = await QualityCheck.findAndCountAll({
        where: whereClause,
        include: [
          {
            model: ProductionBatch,
            as: 'productionBatch',
            attributes: ['batchNumber', 'productName']
          }
        ],
        limit: parseInt(limit),
        offset,
        order: [['checkDate', 'DESC']]
      });

      return {
        qualityChecks: qualityChecks.rows,
        total: qualityChecks.count,
        page: parseInt(page),
        totalPages: Math.ceil(qualityChecks.count / limit)
      };
    } catch (error) {
      throw new Error(`Failed to get quality checks: ${error.message}`);
    }
  }

  // Analytics and Insights
  async getAgroProcessingAnalytics(farmId) {
    try {
      const facilities = await ProcessingFacility.findAll({
        where: { farmId },
        include: [
          {
            model: RawMaterial,
            as: 'rawMaterials'
          },
          {
            model: ProductionBatch,
            as: 'productionBatches'
          }
        ]
      });

      const analytics = {
        totalFacilities: facilities.length,
        activeFacilities: facilities.filter(f => f.status === 'operational').length,
        totalRawMaterials: 0,
        totalProductionBatches: 0,
        totalOutput: 0,
        totalValue: 0,
        averageEfficiency: 0,
        qualityCompliance: 0,
        recentProduction: 0
      };

      let totalEfficiency = 0;
      let totalCompliance = 0;
      let complianceCount = 0;

      facilities.forEach(facility => {
        analytics.totalRawMaterials += facility.rawMaterials.length;
        analytics.totalProductionBatches += facility.productionBatches.length;
        
        facility.productionBatches.forEach(batch => {
          analytics.totalOutput += batch.outputQuantity || 0;
          analytics.totalValue += batch.totalProductionCost || 0;
          analytics.recentProduction += 1;
          
          if (batch.efficiency) {
            totalEfficiency += batch.efficiency;
          }
        });
      });

      analytics.averageEfficiency = facilities.length > 0 ? totalEfficiency / facilities.length : 0;
      analytics.qualityCompliance = complianceCount > 0 ? (totalCompliance / complianceCount) * 100 : 0;

      return analytics;
    } catch (error) {
      throw new Error(`Failed to get agro-processing analytics: ${error.message}`);
    }
  }

  async getProductionOptimization(facilityId) {
    try {
      const recentBatches = await ProductionBatch.findAll({
        where: { 
          processingFacilityId: facilityId,
          status: 'completed'
        },
        order: [['productionDate', 'DESC']],
        limit: 10
      });

      const optimization = {
        averageEfficiency: 0,
        recommendedImprovements: [],
        resourceUtilization: {},
        costOptimization: {},
        qualityTrends: {}
      };

      if (recentBatches.length > 0) {
        const totalEfficiency = recentBatches.reduce((sum, batch) => sum + (batch.efficiency || 0), 0);
        optimization.averageEfficiency = totalEfficiency / recentBatches.length;

        // Generate recommendations based on performance
        if (optimization.averageEfficiency < 70) {
          optimization.recommendedImprovements.push('Consider upgrading equipment for better efficiency');
        }
        if (optimization.averageEfficiency < 80) {
          optimization.recommendedImprovements.push('Review production processes for bottlenecks');
        }
        if (optimization.averageEfficiency > 90) {
          optimization.recommendedImprovements.push('Excellent efficiency - consider scaling up production');
        }
      }

      return optimization;
    } catch (error) {
      throw new Error(`Failed to get production optimization: ${error.message}`);
    }
  }

  async getCostAnalysis(facilityId, options = {}) {
    try {
      const { startDate, endDate } = options;
      
      const whereClause = { processingFacilityId: facilityId };
      if (startDate && endDate) {
        whereClause.productionDate = {
          [Op.between]: [startDate, endDate]
        };
      }

      const batches = await ProductionBatch.findAll({
        where: whereClause,
        order: [['productionDate', 'DESC']]
      });

      const costAnalysis = {
        totalProductionCost: 0,
        totalRawMaterialCost: 0,
        totalLaborCost: 0,
        totalEnergyCost: 0,
        totalPackagingCost: 0,
        totalWasteDisposalCost: 0,
        averageUnitCost: 0,
        costBreakdown: {},
        trends: []
      };

      batches.forEach(batch => {
        costAnalysis.totalProductionCost += batch.totalProductionCost || 0;
        costAnalysis.totalRawMaterialCost += batch.totalRawMaterialCost || 0;
        costAnalysis.totalLaborCost += batch.laborCost || 0;
        costAnalysis.totalEnergyCost += batch.energyCost || 0;
        costAnalysis.totalPackagingCost += batch.packagingCost || 0;
        costAnalysis.totalWasteDisposalCost += batch.wasteDisposalCost || 0;
      });

      const totalOutput = batches.reduce((sum, batch) => sum + (batch.outputQuantity || 0), 0);
      costAnalysis.averageUnitCost = totalOutput > 0 ? costAnalysis.totalProductionCost / totalOutput : 0;

      costAnalysis.costBreakdown = {
        rawMaterials: (costAnalysis.totalRawMaterialCost / costAnalysis.totalProductionCost) * 100,
        labor: (costAnalysis.totalLaborCost / costAnalysis.totalProductionCost) * 100,
        energy: (costAnalysis.totalEnergyCost / costAnalysis.totalProductionCost) * 100,
        packaging: (costAnalysis.totalPackagingCost / costAnalysis.totalProductionCost) * 100,
        waste: (costAnalysis.totalWasteDisposalCost / costAnalysis.totalProductionCost) * 100
      };

      return costAnalysis;
    } catch (error) {
      throw new Error(`Failed to get cost analysis: ${error.message}`);
    }
  }

  // Helper Methods
  async calculateProductionEfficiency(batchId) {
    try {
      const batch = await ProductionBatch.findByPk(batchId);
      if (!batch) {
        throw new Error('Production batch not found');
      }

      const expectedOutput = batch.expectedOutput || batch.outputQuantity;
      const actualOutput = batch.outputQuantity;
      
      const efficiency = expectedOutput > 0 ? (actualOutput / expectedOutput) * 100 : 0;
      
      await batch.update({ efficiency });
      return efficiency;
    } catch (error) {
      throw new Error(`Failed to calculate production efficiency: ${error.message}`);
    }
  }

  async generateProductionSchedule(facilityId, options = {}) {
    try {
      const { startDate, endDate, productType } = options;
      
      const whereClause = { processingFacilityId: facilityId };
      if (productType) {
        whereClause.productType = productType;
      }

      const recentBatches = await ProductionBatch.findAll({
        where: whereClause,
        order: [['productionDate', 'DESC']],
        limit: 20
      });

      const schedule = {
        recommendedSchedule: [],
        resourceRequirements: {},
        capacityUtilization: 0,
        bottlenecks: []
      };

      // Analyze production patterns
      const avgDuration = recentBatches.reduce((sum, batch) => sum + (batch.productionDuration || 0), 0) / recentBatches.length;
      const avgOutput = recentBatches.reduce((sum, batch) => sum + (batch.outputQuantity || 0), 0) / recentBatches.length;

      schedule.recommendedSchedule = [
        {
          date: new Date(),
          productType: productType || 'mixed',
          expectedOutput: avgOutput,
          estimatedDuration: avgDuration,
          resourceNeeds: {
            rawMaterials: avgOutput * 1.2, // 20% buffer
            labor: Math.ceil(avgDuration / 480), // 8-hour shifts
            energy: avgOutput * 0.1 // kWh per unit
          }
        }
      ];

      return schedule;
    } catch (error) {
      throw new Error(`Failed to generate production schedule: ${error.message}`);
    }
  }
}

module.exports = new AgroProcessingService();

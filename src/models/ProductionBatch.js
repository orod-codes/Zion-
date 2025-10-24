module.exports = (sequelize, DataTypes) => {
  const ProductionBatch = sequelize.define('ProductionBatch', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    processingFacilityId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: 'ProcessingFacilities',
        key: 'id'
      }
    },
    batchNumber: {
      type: DataTypes.STRING(50),
      allowNull: false,
      unique: true,
      validate: {
        notEmpty: true
      }
    },
    productName: {
      type: DataTypes.STRING(100),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [2, 100]
      }
    },
    productType: {
      type: DataTypes.ENUM('food', 'beverage', 'textile', 'biofuel', 'fertilizer', 'feed', 'cosmetic', 'pharmaceutical', 'other'),
      allowNull: false
    },
    productionDate: {
      type: DataTypes.DATE,
      allowNull: false
    },
    startTime: {
      type: DataTypes.TIME,
      allowNull: true
    },
    endTime: {
      type: DataTypes.TIME,
      allowNull: true
    },
    productionDuration: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Production duration in minutes'
    },
    rawMaterialsUsed: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Array of raw materials with quantities'
    },
    totalRawMaterialCost: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
      comment: 'Total cost of raw materials in ETB'
    },
    outputQuantity: {
      type: DataTypes.DECIMAL(10, 3),
      allowNull: false,
      comment: 'Quantity of finished product'
    },
    outputUnit: {
      type: DataTypes.ENUM('kg', 'tons', 'liters', 'pieces', 'bags', 'bottles', 'crates'),
      allowNull: false
    },
    expectedOutput: {
      type: DataTypes.DECIMAL(10, 3),
      allowNull: true,
      comment: 'Expected output quantity'
    },
    efficiency: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Production efficiency percentage'
    },
    qualityGrade: {
      type: DataTypes.ENUM('premium', 'grade_a', 'grade_b', 'grade_c', 'reject'),
      allowNull: true
    },
    qualityTests: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Quality test results'
    },
    packagingType: {
      type: DataTypes.STRING(100),
      allowNull: true
    },
    packagingQuantity: {
      type: DataTypes.INTEGER,
      allowNull: true,
      comment: 'Number of packages'
    },
    packagingCost: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Packaging cost in ETB'
    },
    laborCost: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Labor cost in ETB'
    },
    energyCost: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Energy cost in ETB'
    },
    totalProductionCost: {
      type: DataTypes.DECIMAL(12, 2),
      allowNull: true,
      comment: 'Total production cost in ETB'
    },
    unitProductionCost: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Cost per unit in ETB'
    },
    wasteGenerated: {
      type: DataTypes.DECIMAL(8, 3),
      allowNull: true,
      comment: 'Waste generated in kg'
    },
    wasteDisposalMethod: {
      type: DataTypes.ENUM('composting', 'biogas', 'recycling', 'disposal', 'reuse'),
      allowNull: true
    },
    wasteDisposalCost: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: true,
      comment: 'Waste disposal cost in ETB'
    },
    status: {
      type: DataTypes.ENUM('planning', 'in_progress', 'completed', 'quality_check', 'packaged', 'shipped'),
      defaultValue: 'planning'
    },
    supervisor: {
      type: DataTypes.STRING(100),
      allowNull: true,
      comment: 'Production supervisor name'
    },
    notes: {
      type: DataTypes.TEXT,
      allowNull: true
    },
    isActive: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    tableName: 'ProductionBatches',
    timestamps: true,
    indexes: [
      {
        fields: ['processingFacilityId']
      },
      {
        fields: ['batchNumber']
      },
      {
        fields: ['productType']
      },
      {
        fields: ['productionDate']
      },
      {
        fields: ['status']
      }
    ]
  });

  return ProductionBatch;
};

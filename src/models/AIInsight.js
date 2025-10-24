module.exports = (sequelize, DataTypes) => {
  const AIInsight = sequelize.define('AIInsight', {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true
    },
    farmId: {
      type: DataTypes.UUID,
      allowNull: true,
      references: {
        model: 'Farms',
        key: 'id'
      }
    },
    insightType: {
      type: DataTypes.ENUM('disease_prediction', 'pest_prediction', 'yield_prediction', 'price_prediction', 'productivity_optimization', 'resource_allocation', 'market_analysis', 'climate_impact', 'sustainability_score', 'risk_assessment'),
      allowNull: false
    },
    sector: {
      type: DataTypes.ENUM('crops', 'livestock', 'fisheries', 'forestry', 'agro_processing', 'cross_sector'),
      allowNull: false
    },
    title: {
      type: DataTypes.STRING(200),
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [5, 200]
      }
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    predictionData: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Raw prediction data from AI model'
    },
    confidence: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'AI confidence score (0-100)'
    },
    accuracy: {
      type: DataTypes.DECIMAL(5, 2),
      allowNull: true,
      comment: 'Prediction accuracy (0-100)'
    },
    timeHorizon: {
      type: DataTypes.ENUM('immediate', 'short_term', 'medium_term', 'long_term'),
      allowNull: true,
      comment: 'Prediction time horizon'
    },
    predictedDate: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: 'Date when prediction is expected to occur'
    },
    impactLevel: {
      type: DataTypes.ENUM('low', 'medium', 'high', 'critical'),
      allowNull: true
    },
    estimatedImpact: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Estimated impact details (financial, production, etc.)'
    },
    recommendations: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'AI-generated recommendations'
    },
    actionItems: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Specific action items to take'
    },
    priority: {
      type: DataTypes.ENUM('low', 'medium', 'high', 'urgent'),
      defaultValue: 'medium'
    },
    status: {
      type: DataTypes.ENUM('active', 'in_progress', 'completed', 'cancelled', 'expired'),
      defaultValue: 'active'
    },
    validationStatus: {
      type: DataTypes.ENUM('pending', 'validated', 'invalidated', 'partially_validated'),
      defaultValue: 'pending'
    },
    actualOutcome: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Actual outcome for validation'
    },
    modelVersion: {
      type: DataTypes.STRING(50),
      allowNull: true,
      comment: 'AI model version used'
    },
    dataSource: {
      type: DataTypes.JSON,
      allowNull: true,
      comment: 'Data sources used for prediction'
    },
    generatedAt: {
      type: DataTypes.DATE,
      allowNull: false,
      defaultValue: DataTypes.NOW
    },
    expiresAt: {
      type: DataTypes.DATE,
      allowNull: true,
      comment: 'When this insight expires'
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
    tableName: 'AIInsights',
    timestamps: true,
    indexes: [
      {
        fields: ['farmId']
      },
      {
        fields: ['insightType']
      },
      {
        fields: ['sector']
      },
      {
        fields: ['priority']
      },
      {
        fields: ['status']
      },
      {
        fields: ['generatedAt']
      },
      {
        fields: ['predictedDate']
      }
    ]
  });

  return AIInsight;
};

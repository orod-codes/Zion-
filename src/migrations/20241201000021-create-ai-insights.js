'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('AIInsights', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      farmId: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'Farms',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },
      insightType: {
        type: Sequelize.ENUM('disease_prediction', 'pest_prediction', 'yield_prediction', 'price_prediction', 'productivity_optimization', 'resource_allocation', 'market_analysis', 'climate_impact', 'sustainability_score', 'risk_assessment'),
        allowNull: false
      },
      sector: {
        type: Sequelize.ENUM('crops', 'livestock', 'fisheries', 'forestry', 'agro_processing', 'cross_sector'),
        allowNull: false
      },
      title: {
        type: Sequelize.STRING(200),
        allowNull: false
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: false
      },
      predictionData: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'Raw prediction data from AI model'
      },
      confidence: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
        comment: 'AI confidence score (0-100)'
      },
      accuracy: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
        comment: 'Prediction accuracy (0-100)'
      },
      timeHorizon: {
        type: Sequelize.ENUM('immediate', 'short_term', 'medium_term', 'long_term'),
        allowNull: true,
        comment: 'Prediction time horizon'
      },
      predictedDate: {
        type: Sequelize.DATE,
        allowNull: true,
        comment: 'Date when prediction is expected to occur'
      },
      impactLevel: {
        type: Sequelize.ENUM('low', 'medium', 'high', 'critical'),
        allowNull: true
      },
      estimatedImpact: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'Estimated impact details (financial, production, etc.)'
      },
      recommendations: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'AI-generated recommendations'
      },
      actionItems: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'Specific action items to take'
      },
      priority: {
        type: Sequelize.ENUM('low', 'medium', 'high', 'urgent'),
        defaultValue: 'medium'
      },
      status: {
        type: Sequelize.ENUM('active', 'in_progress', 'completed', 'cancelled', 'expired'),
        defaultValue: 'active'
      },
      validationStatus: {
        type: Sequelize.ENUM('pending', 'validated', 'invalidated', 'partially_validated'),
        defaultValue: 'pending'
      },
      actualOutcome: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'Actual outcome for validation'
      },
      modelVersion: {
        type: Sequelize.STRING(50),
        allowNull: true,
        comment: 'AI model version used'
      },
      dataSource: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'Data sources used for prediction'
      },
      generatedAt: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.NOW
      },
      expiresAt: {
        type: Sequelize.DATE,
        allowNull: true,
        comment: 'When this insight expires'
      },
      notes: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      isActive: {
        type: Sequelize.BOOLEAN,
        defaultValue: true
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    });

    // Add indexes
    await queryInterface.addIndex('AIInsights', ['farmId']);
    await queryInterface.addIndex('AIInsights', ['insightType']);
    await queryInterface.addIndex('AIInsights', ['sector']);
    await queryInterface.addIndex('AIInsights', ['priority']);
    await queryInterface.addIndex('AIInsights', ['status']);
    await queryInterface.addIndex('AIInsights', ['generatedAt']);
    await queryInterface.addIndex('AIInsights', ['predictedDate']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('AIInsights');
  }
};

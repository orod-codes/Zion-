'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('EnvironmentalAlerts', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      plantationId: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'Plantations',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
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
      alertType: {
        type: Sequelize.ENUM('deforestation', 'soil_erosion', 'drought', 'flood', 'pest_outbreak', 'disease_outbreak', 'fire_risk', 'climate_change', 'pollution', 'biodiversity_loss'),
        allowNull: false
      },
      severity: {
        type: Sequelize.ENUM('low', 'medium', 'high', 'critical'),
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
      location: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'GPS coordinates and location details'
      },
      affectedArea: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
        comment: 'Affected area in hectares'
      },
      detectedDate: {
        type: Sequelize.DATE,
        allowNull: false
      },
      expectedImpact: {
        type: Sequelize.ENUM('minimal', 'moderate', 'significant', 'severe'),
        allowNull: true
      },
      estimatedLoss: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: true,
        comment: 'Estimated financial loss in ETB'
      },
      recommendedActions: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'Array of recommended actions'
      },
      mitigationMeasures: {
        type: Sequelize.TEXT,
        allowNull: true,
        comment: 'Mitigation measures taken'
      },
      status: {
        type: Sequelize.ENUM('active', 'investigating', 'mitigating', 'resolved', 'false_alarm'),
        defaultValue: 'active'
      },
      resolutionDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      reportedBy: {
        type: Sequelize.STRING(100),
        allowNull: true,
        comment: 'Who reported the alert'
      },
      verifiedBy: {
        type: Sequelize.STRING(100),
        allowNull: true,
        comment: 'Who verified the alert'
      },
      aiConfidence: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true,
        comment: 'AI confidence score (0-100)'
      },
      dataSource: {
        type: Sequelize.ENUM('satellite', 'sensor', 'manual', 'ai_prediction', 'weather_station'),
        allowNull: true
      },
      attachments: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'Array of file attachments (images, documents)'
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
    await queryInterface.addIndex('EnvironmentalAlerts', ['plantationId']);
    await queryInterface.addIndex('EnvironmentalAlerts', ['farmId']);
    await queryInterface.addIndex('EnvironmentalAlerts', ['alertType']);
    await queryInterface.addIndex('EnvironmentalAlerts', ['severity']);
    await queryInterface.addIndex('EnvironmentalAlerts', ['status']);
    await queryInterface.addIndex('EnvironmentalAlerts', ['detectedDate']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('EnvironmentalAlerts');
  }
};

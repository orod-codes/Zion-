'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('ProcessingFacilities', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      farmId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'Farms',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      name: {
        type: Sequelize.STRING(100),
        allowNull: false
      },
      facilityType: {
        type: Sequelize.ENUM('mill', 'dairy', 'meat_processing', 'grain_processing', 'oil_extraction', 'juice_processing', 'packaging', 'storage', 'mixed'),
        allowNull: false
      },
      capacity: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
        comment: 'Processing capacity per day'
      },
      capacityUnit: {
        type: Sequelize.ENUM('kg', 'tons', 'liters', 'pieces', 'bags'),
        allowNull: true
      },
      establishmentDate: {
        type: Sequelize.DATE,
        allowNull: false
      },
      licenseNumber: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      licenseExpiryDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      certification: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'Array of certifications (ISO, HACCP, etc.)'
      },
      equipment: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'List of processing equipment'
      },
      energySource: {
        type: Sequelize.ENUM('electricity', 'solar', 'biogas', 'diesel', 'mixed'),
        allowNull: true
      },
      waterSource: {
        type: Sequelize.ENUM('municipal', 'borehole', 'river', 'well', 'rain'),
        allowNull: true
      },
      wasteManagement: {
        type: Sequelize.ENUM('composting', 'biogas', 'recycling', 'disposal', 'treatment'),
        allowNull: true
      },
      qualityControl: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      qualityStandards: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'Quality standards followed'
      },
      operatingHours: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'Operating hours per day'
      },
      workforce: {
        type: Sequelize.INTEGER,
        allowNull: true,
        comment: 'Number of employees'
      },
      status: {
        type: Sequelize.ENUM('operational', 'maintenance', 'upgrading', 'inactive'),
        defaultValue: 'operational'
      },
      lastInspectionDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      nextInspectionDate: {
        type: Sequelize.DATE,
        allowNull: true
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
    await queryInterface.addIndex('ProcessingFacilities', ['farmId']);
    await queryInterface.addIndex('ProcessingFacilities', ['facilityType']);
    await queryInterface.addIndex('ProcessingFacilities', ['status']);
    await queryInterface.addIndex('ProcessingFacilities', ['establishmentDate']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('ProcessingFacilities');
  }
};

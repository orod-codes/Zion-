'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Lands', {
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
      supervisorId: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'Supervisors',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'SET NULL'
      },
      title: {
        type: Sequelize.STRING(200),
        allowNull: false
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      landType: {
        type: Sequelize.ENUM('agricultural', 'pasture', 'forest', 'mixed_use', 'development'),
        allowNull: false
      },
      size: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      unit: {
        type: Sequelize.STRING(20),
        allowNull: false,
        defaultValue: 'hectares'
      },
      soilType: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      soilQuality: {
        type: Sequelize.ENUM('excellent', 'good', 'fair', 'poor'),
        allowNull: true
      },
      waterAvailability: {
        type: Sequelize.ENUM('abundant', 'sufficient', 'limited', 'scarce'),
        allowNull: true
      },
      irrigation: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false
      },
      irrigationType: {
        type: Sequelize.ENUM('drip', 'sprinkler', 'flood', 'manual', 'none'),
        allowNull: true
      },
      accessRoad: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false
      },
      electricity: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false
      },
      listingType: {
        type: Sequelize.ENUM('rental', 'sale', 'investment', 'partnership'),
        allowNull: false
      },
      pricePerHectare: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: true
      },
      totalPrice: {
        type: Sequelize.DECIMAL(15, 2),
        allowNull: true
      },
      rentalPricePerMonth: {
        type: Sequelize.DECIMAL(12, 2),
        allowNull: true
      },
      minimumRentalPeriod: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      maximumRentalPeriod: {
        type: Sequelize.INTEGER,
        allowNull: true
      },
      investmentAmount: {
        type: Sequelize.DECIMAL(15, 2),
        allowNull: true
      },
      expectedROI: {
        type: Sequelize.DECIMAL(5, 2),
        allowNull: true
      },
      location: {
        type: Sequelize.JSON,
        allowNull: false
      },
      boundaries: {
        type: Sequelize.JSON,
        allowNull: true
      },
      images: {
        type: Sequelize.JSON,
        allowNull: true
      },
      documents: {
        type: Sequelize.JSON,
        allowNull: true
      },
      restrictions: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      features: {
        type: Sequelize.JSON,
        allowNull: true
      },
      isAvailable: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true
      },
      isActive: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true
      },
      isVerified: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false
      },
      verificationDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      verificationNotes: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      tags: {
        type: Sequelize.JSON,
        allowNull: true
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
    await queryInterface.addIndex('Lands', ['farmId']);
    await queryInterface.addIndex('Lands', ['supervisorId']);
    await queryInterface.addIndex('Lands', ['landType']);
    await queryInterface.addIndex('Lands', ['listingType']);
    await queryInterface.addIndex('Lands', ['isAvailable', 'isActive']);
    await queryInterface.addIndex('Lands', ['pricePerHectare']);
    await queryInterface.addIndex('Lands', ['rentalPricePerMonth']);
    await queryInterface.addIndex('Lands', ['investmentAmount']);
    await queryInterface.addIndex('Lands', ['soilQuality']);
    await queryInterface.addIndex('Lands', ['waterAvailability']);
    await queryInterface.addIndex('Lands', ['isVerified']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Lands');
  }
};

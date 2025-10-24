'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('Products', {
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
      name: {
        type: Sequelize.STRING(200),
        allowNull: false
      },
      category: {
        type: Sequelize.ENUM('crop', 'livestock', 'fishery', 'forestry', 'agro_processing'),
        allowNull: false
      },
      subcategory: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      description: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      quantity: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      unit: {
        type: Sequelize.STRING(50),
        allowNull: false
      },
      pricePerUnit: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: false
      },
      minOrderQuantity: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      maxOrderQuantity: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true
      },
      harvestDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      expiryDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      qualityGrade: {
        type: Sequelize.ENUM('premium', 'standard', 'economy'),
        allowNull: false,
        defaultValue: 'standard'
      },
      organic: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false
      },
      certified: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false
      },
      certificationDetails: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      images: {
        type: Sequelize.JSON,
        allowNull: true
      },
      location: {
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
      tags: {
        type: Sequelize.JSON,
        allowNull: true
      },
      specifications: {
        type: Sequelize.JSON,
        allowNull: true
      },
      storageRequirements: {
        type: Sequelize.TEXT,
        allowNull: true
      },
      shippingInfo: {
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
    await queryInterface.addIndex('Products', ['farmId']);
    await queryInterface.addIndex('Products', ['supervisorId']);
    await queryInterface.addIndex('Products', ['category', 'subcategory']);
    await queryInterface.addIndex('Products', ['isAvailable', 'isActive']);
    await queryInterface.addIndex('Products', ['pricePerUnit']);
    await queryInterface.addIndex('Products', ['harvestDate']);
    await queryInterface.addIndex('Products', ['qualityGrade']);
    await queryInterface.addIndex('Products', ['organic']);
    await queryInterface.addIndex('Products', ['certified']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('Products');
  }
};

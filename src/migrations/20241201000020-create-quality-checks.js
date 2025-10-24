'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('QualityChecks', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true
      },
      productionBatchId: {
        type: Sequelize.UUID,
        allowNull: false,
        references: {
          model: 'ProductionBatches',
          key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
      },
      checkDate: {
        type: Sequelize.DATE,
        allowNull: false
      },
      checkType: {
        type: Sequelize.ENUM('raw_material', 'in_process', 'finished_product', 'packaging', 'storage', 'shelf_life'),
        allowNull: false
      },
      checkedBy: {
        type: Sequelize.STRING(100),
        allowNull: true,
        comment: 'Name of person who performed the check'
      },
      checkMethod: {
        type: Sequelize.ENUM('visual', 'chemical', 'microbiological', 'physical', 'sensory', 'instrumental'),
        allowNull: true
      },
      parameters: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'Quality parameters checked'
      },
      results: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'Test results and measurements'
      },
      standards: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'Quality standards used for comparison'
      },
      compliance: {
        type: Sequelize.ENUM('compliant', 'non_compliant', 'marginal', 'pending'),
        allowNull: true
      },
      overallGrade: {
        type: Sequelize.ENUM('excellent', 'good', 'fair', 'poor', 'reject'),
        allowNull: true
      },
      defects: {
        type: Sequelize.JSON,
        allowNull: true,
        comment: 'List of defects found'
      },
      correctiveActions: {
        type: Sequelize.TEXT,
        allowNull: true,
        comment: 'Corrective actions taken'
      },
      retestRequired: {
        type: Sequelize.BOOLEAN,
        defaultValue: false
      },
      retestDate: {
        type: Sequelize.DATE,
        allowNull: true
      },
      certificateNumber: {
        type: Sequelize.STRING(100),
        allowNull: true
      },
      labReference: {
        type: Sequelize.STRING(100),
        allowNull: true,
        comment: 'Laboratory reference number'
      },
      cost: {
        type: Sequelize.DECIMAL(10, 2),
        allowNull: true,
        comment: 'Cost of quality check in ETB'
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
    await queryInterface.addIndex('QualityChecks', ['productionBatchId']);
    await queryInterface.addIndex('QualityChecks', ['checkType']);
    await queryInterface.addIndex('QualityChecks', ['checkDate']);
    await queryInterface.addIndex('QualityChecks', ['compliance']);
    await queryInterface.addIndex('QualityChecks', ['overallGrade']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('QualityChecks');
  }
};

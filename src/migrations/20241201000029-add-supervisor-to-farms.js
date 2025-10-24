'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('Farms', 'supervisorId', {
      type: Sequelize.UUID,
      allowNull: true,
      references: {
        model: 'Supervisors',
        key: 'id'
      },
      onUpdate: 'CASCADE',
      onDelete: 'SET NULL'
    });

    await queryInterface.addIndex('Farms', ['supervisorId']);
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeIndex('Farms', ['supervisorId']);
    await queryInterface.removeColumn('Farms', 'supervisorId');
  }
};

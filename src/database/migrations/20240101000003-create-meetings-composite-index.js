'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
  
    await queryInterface.addIndex('meetings', ['userId', 'startTime', 'endTime'], {
      name: 'idx_meetings_userId_timeRange',
      using: 'BTREE',
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.removeIndex('meetings', 'idx_meetings_userId_timeRange');
  },
};


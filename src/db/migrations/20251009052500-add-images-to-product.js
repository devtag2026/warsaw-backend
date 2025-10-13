'use strict';

module.exports = {
  up: async (queryInterface, Sequelize) => {
    // Check if columns exist first to avoid errors
    const tableDescription = await queryInterface.describeTable('product');
    
    if (!tableDescription.images) {
      await queryInterface.addColumn('product', 'images', {
        type: Sequelize.JSONB,
        allowNull: true,
        defaultValue: [],
      });
      console.log('✅ Added images column');
    } else {
      console.log('⚠️  images column already exists');
    }

    if (!tableDescription.thumbnail) {
      await queryInterface.addColumn('product', 'thumbnail', {
        type: Sequelize.STRING,
        allowNull: true,
      });
      console.log('✅ Added thumbnail column');
    } else {
      console.log('⚠️  thumbnail column already exists');
    }
  },

  down: async (queryInterface, Sequelize) => {
    await queryInterface.removeColumn('product', 'images');
    await queryInterface.removeColumn('product', 'thumbnail');
  },
};
module.exports = (sequelize, DataTypes) => {
	const product = sequelize.define(
		'product',
		{
			id: {
				type: DataTypes.INTEGER,
				allowNull: false,
				primaryKey: true,
				autoIncrement: true,
			},
			name: {
				type: DataTypes.STRING,
				allowNull: false,
			},
			description: {
				type: DataTypes.TEXT,
				allowNull: false,
			},
			price: {
				type: DataTypes.DECIMAL(10, 2),
				allowNull: false,
				validate: {
					min: 0,
				},
			},
			category: {
				type: DataTypes.STRING,
				allowNull: false,
			},
			stock: {
				type: DataTypes.INTEGER,
				allowNull: false,
				defaultValue: 0,
				validate: {
					min: 0,
				},
			},
			sku: {
				type: DataTypes.STRING,
				allowNull: true,
				unique: true,
			},
			images: {
				type: DataTypes.JSONB,
				allowNull: true,
				defaultValue: [],
				comment: 'Array of image URLs',
			},
			thumbnail: {
				type: DataTypes.STRING,
				allowNull: true,
				comment: 'Main product thumbnail URL',
			},
			is_active: {
				type: DataTypes.BOOLEAN,
				allowNull: false,
				defaultValue: true,
			},
			created_date_time: {
				type: DataTypes.DATE,
				defaultValue: DataTypes.NOW,
				allowNull: false,
			},
			modified_date_time: {
				type: DataTypes.DATE,
				defaultValue: DataTypes.NOW,
				allowNull: false,
			},
		},
		{
			tableName: 'product',
			timestamps: false,
			hooks: {
				beforeUpdate: (product) => {
					product.modified_date_time = new Date();
				},
			},
		}
	);

	product.associate = (models) => {
		// Add associations here if needed
		// Example: product.belongsTo(models.category, { foreignKey: 'category_id' });
	};

	return product;
};
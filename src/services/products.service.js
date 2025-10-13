const httpStatus = require('http-status');
const { product: Product } = require('../db/models');
const ApiError = require('../utils/ApiError');
const { Op } = require('sequelize');

const createProduct = async (productBody) => {
	if (productBody.sku) {
		const existingProduct = await Product.findOne({
			where: { sku: productBody.sku },
		});
		if (existingProduct) {
			throw new ApiError(httpStatus.BAD_REQUEST, 'SKU already taken');
		}
	}
	return await Product.create(productBody);
};

const getProducts = async (filter) => {
	const {
		name,
		category,
		minPrice,
		maxPrice,
		isActive,
		sortBy = 'created_date_time:desc',
		limit = 10,
		page = 1,
	} = filter;

	const where = {};

	if (name) {
		where.name = { [Op.iLike]: `%${name}%` };
	}
	if (category) {
		where.category = category;
	}
	if (minPrice !== undefined || maxPrice !== undefined) {
		where.price = {};
		if (minPrice !== undefined) where.price[Op.gte] = parseFloat(minPrice);
		if (maxPrice !== undefined) where.price[Op.lte] = parseFloat(maxPrice);
	}
	if (isActive !== undefined) {
		where.is_active = isActive === 'true';
	}

	const [sortField, sortOrder] = sortBy.split(':');
	const order = [[sortField, sortOrder.toUpperCase()]];

	const offset = (parseInt(page) - 1) * parseInt(limit);

	const { count, rows } = await Product.findAndCountAll({
		where,
		order,
		limit: parseInt(limit),
		offset,
	});

	return {
		results: rows,
		page: parseInt(page),
		limit: parseInt(limit),
		totalPages: Math.ceil(count / parseInt(limit)),
		totalResults: count,
	};
};

const getProductById = async (id) => {
	return await Product.findByPk(id);
};

const updateProduct = async (productId, updateBody) => {
	const product = await getProductById(productId);
	if (!product) {
		throw new ApiError(httpStatus.NOT_FOUND, 'Product not found');
	}

	if (updateBody.sku && updateBody.sku !== product.sku) {
		const existingProduct = await Product.findOne({
			where: {
				sku: updateBody.sku,
				id: { [Op.ne]: productId },
			},
		});
		if (existingProduct) {
			throw new ApiError(httpStatus.BAD_REQUEST, 'SKU already taken');
		}
	}

	await product.update(updateBody);
	return product;
};

const deleteProduct = async (productId) => {
	const product = await getProductById(productId);
	if (!product) {
		throw new ApiError(httpStatus.NOT_FOUND, 'Product not found');
	}
	await product.destroy();
	return product;
};

module.exports = {
	createProduct,
	getProducts,
	getProductById,
	updateProduct,
	deleteProduct,
};
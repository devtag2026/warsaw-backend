const Joi = require('@hapi/joi');

const createProduct = {
	body: Joi.object().keys({
		name: Joi.string().required(),
		description: Joi.string().required(),
		price: Joi.number().positive().required(),
		category: Joi.string().required(),
		stock: Joi.number().integer().min(0).default(0),
		sku: Joi.string().allow(null, ''),
		images: Joi.array().items(Joi.string().uri()).default([]),
		thumbnail: Joi.string().uri().allow(null, ''),
		is_active: Joi.boolean().default(true),
	}),
};

const getProducts = {
	query: Joi.object().keys({
		name: Joi.string(),
		category: Joi.string(),
		minPrice: Joi.number().positive(),
		maxPrice: Joi.number().positive(),
		isActive: Joi.string().valid('true', 'false'),
		sortBy: Joi.string(),
		limit: Joi.number().integer().min(1),
		page: Joi.number().integer().min(1),
	}),
};

const getProduct = {
	params: Joi.object().keys({
		productId: Joi.number().integer().required(),
	}),
};

const updateProduct = {
	params: Joi.object().keys({
		productId: Joi.number().integer().required(),
	}),
	body: Joi.object()
		.keys({
			name: Joi.string(),
			description: Joi.string(),
			price: Joi.number().positive(),
			category: Joi.string(),
			stock: Joi.number().integer().min(0),
			sku: Joi.string().allow(null, ''),
			images: Joi.array().items(Joi.string().uri()),
			thumbnail: Joi.string().uri().allow(null, ''),
			is_active: Joi.boolean(),
		})
		.min(1),
};

const deleteProduct = {
	params: Joi.object().keys({
		productId: Joi.number().integer().required(),
	}),
};

module.exports = {
	createProduct,
	getProducts,
	getProduct,
	updateProduct,
	deleteProduct,
};
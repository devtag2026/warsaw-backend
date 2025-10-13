const httpStatus = require('http-status');
const catchAsync = require('../utils/catchAsync');
const ApiError = require('../utils/ApiError');
const { productService } = require('../services');

const createProduct = catchAsync(async (req, res) => {
	const product = await productService.createProduct(req.body);
	res.status(httpStatus.CREATED).send({ product });
});

const getProducts = catchAsync(async (req, res) => {
	const result = await productService.getProducts(req.query);
	res.send(result);
});

const getProduct = catchAsync(async (req, res) => {
	const product = await productService.getProductById(req.params.productId);
	if (!product) {
		throw new ApiError(httpStatus.NOT_FOUND, 'Product not found');
	}
	res.send({ product });
});

const updateProduct = catchAsync(async (req, res) => {
	const product = await productService.updateProduct(
		req.params.productId,
		req.body
	);
	res.send({ product });
});

const deleteProduct = catchAsync(async (req, res) => {
	await productService.deleteProduct(req.params.productId);
	res.send({ success: true });
});

module.exports = {
	createProduct,
	getProducts,
	getProduct,
	updateProduct,
	deleteProduct,
};
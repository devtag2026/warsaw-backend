const express = require('express');
const validate = require('../../middlewares/validate');
const productValidation = require('../../validations/product.validations');
const productController = require('../../controllers/products.controller');
// Remove or comment out these lines:
// const { grantAccess } = require('../../middlewares/validateAccessControl');
// const { resources } = require('../../config/roles');

const router = express.Router();

router
	.route('/')
	.post(
		// Remove: grantAccess('createAny', resources.PRODUCT),
		validate(productValidation.createProduct),
		productController.createProduct
	)
	.get(
		// Remove: grantAccess('readAny', resources.PRODUCT),
		validate(productValidation.getProducts),
		productController.getProducts
	);

router
	.route('/:productId')
	.get(
		// Remove: grantAccess('readAny', resources.PRODUCT),
		validate(productValidation.getProduct),
		productController.getProduct
	)
	.patch(
		// Remove: grantAccess('updateAny', resources.PRODUCT),
		validate(productValidation.updateProduct),
		productController.updateProduct
	)
	.delete(
		// Remove: grantAccess('deleteAny', resources.PRODUCT),
		validate(productValidation.deleteProduct),
		productController.deleteProduct
	);

module.exports = router;
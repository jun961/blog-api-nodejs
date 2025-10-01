const express = require('express');
const router = express.Router();

const categoryController = require('../controllers/categoryController');
const validate = require('../middlewares/validate');
const { createCategorySchema } = require('../validators/categoryValidator');

router.post('/', validate(createCategorySchema), categoryController.createCategory);
router.get('/', categoryController.getAllCategories);
router.put('/:id', validate(createCategorySchema), categoryController.updateCategory);
router.delete('/:id', categoryController.deleteCategory);

module.exports = router;

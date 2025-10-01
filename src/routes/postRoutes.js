const express = require('express');
const router = express.Router();

const postController = require('../controllers/postController');
const validate = require('../middlewares/validate');
const { createPostSchema } = require('../validators/postValidator');

router.post('/', validate(createPostSchema), postController.createPost);
router.get('/', postController.getAllPosts);
router.get('/:id', postController.getPostById);
router.put('/:id', validate(createPostSchema), postController.updatePost);
router.delete('/:id', postController.deletePost);

module.exports = router;

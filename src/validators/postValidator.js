const { z } = require('zod');

const createPostSchema = z.object({
  title: z.string().min(1, 'Título é obrigatório'),
  content: z.string().min(1, 'Conteúdo é obrigatório'),
  userId: z.number(),
  categoryId: z.number(),
});

module.exports = {
  createPostSchema,
};

const { z } = require('zod');

const createCategorySchema = z.object({
  name: z.string().min(1, 'Nome da categoria é obrigatório'),
});

module.exports = {
  createCategorySchema,
};

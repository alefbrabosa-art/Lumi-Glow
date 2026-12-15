const { z } = require('zod');

const clienteSchema = z.object({
  nome: z
    .string({ required_error: 'O nome é obrigatório.' })
    .trim()
    .min(3, 'O nome deve ter pelo menos 3 caracteres.'),
  telefone: z
    .string({ required_error: 'O telefone é obrigatório.' })
    .trim()
    .min(10, 'Informe um telefone válido com DDD (mínimo 10 dígitos).'),
  email: z
    .string()
    .email('Formato de e-mail inválido.')
    .optional()
    .or(z.literal('')),
  consentimento: z.boolean().default(true),
  status: z.enum(['ativo', 'inativo']).default('ativo'),
});

module.exports = { clienteSchema };
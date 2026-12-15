const { z } = require('zod');

const procedimentoSchema = z.object({
  nome: z
    .string({ required_error: 'O nome do procedimento é obrigatório.' })
    .trim()
    .min(3, 'O nome do procedimento deve ter pelo menos 3 caracteres.'),
  categoria: z.enum(['Facial', 'Corporal', 'Laser', 'Massagem'], {
    errorMap: () => ({
      message: 'Categoria deve ser: Facial, Corporal, Laser ou Massagem.',
    }),
  }),
  duracao: z
    .number({ required_error: 'A duração é obrigatória.' })
    .int('A duração deve ser um número inteiro em minutos.')
    .positive('A duração deve ser maior que zero.'),
  preco: z
    .number({ required_error: 'O preço é obrigatório.' })
    .positive('O preço deve ser um valor positivo.'),
  cuidados: z.string().optional().default(''),
});

module.exports = { procedimentoSchema };
const prisma = require('../config/prisma');

const CATEGORIAS_MAP = {
  facial: 'Facial',
  corporal: 'Corporal',
  laser: 'Laser',
  massagem: 'Massagem',
};

const schemaProcedimento = {
  async findAll({ categoria } = {}) {
    const where = {};

    if (categoria) {
      const categoriaEnum = CATEGORIAS_MAP[String(categoria).toLowerCase()];
      if (!categoriaEnum) {
        return [];
      }
      where.categoria = categoriaEnum;
    }

    return prisma.procedimento.findMany({
      where,
      orderBy: { id: 'asc' },
    });
  },

  async findById(id) {
    return prisma.procedimento.findUnique({
      where: { id },
    });
  },

  async create(dados) {
    return prisma.procedimento.create({
      data: dados,
    });
  },

  async update(id, dados) {
    return prisma.procedimento.update({
      where: { id },
      data: dados,
    });
  },

  async delete(id) {
    return prisma.procedimento.delete({
      where: { id },
    });
  },
};

module.exports = schemaProcedimento;
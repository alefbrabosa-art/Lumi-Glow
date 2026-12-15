const prisma = require('../config/prisma');

const schemaCliente = {
  async findAll({ status, nome } = {}) {
    const where = {};

    if (status) {
      const statusNormalizado = String(status).toLowerCase();
      if (!['ativo', 'inativo'].includes(statusNormalizado)) {
        return [];
      }
      where.status = statusNormalizado;
    }

    if (nome) {
      where.nome = {
        contains: String(nome),
      };
    }

    return prisma.cliente.findMany({
      where,
      orderBy: { id: 'asc' },
    });
  },

  async findById(id) {
    return prisma.cliente.findUnique({
      where: { id },
    });
  },

  async findByTelefoneNormalizado(telefone, ignorarId = null) {
    const telAlvo = telefone.replace(/\D/g, '');
    const todos = await prisma.cliente.findMany({
      select: { id: true, nome: true, telefone: true },
    });

    return todos.find(
      (c) =>
        c.id !== ignorarId && c.telefone.replace(/\D/g, '') === telAlvo
    );
  },

  async create(dados) {
    return prisma.cliente.create({
      data: dados,
    });
  },

  async update(id, dados) {
    return prisma.cliente.update({
      where: { id },
      data: dados,
    });
  },

  async delete(id) {
    return prisma.cliente.delete({
      where: { id },
    });
  },
};

module.exports = schemaCliente;
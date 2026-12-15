const ClienteModel = require('../models/clienteModel');
const { clienteSchema } = require('../middlewares/validacaoCliente');

const ClienteController = {
  async listar(req, res) {
    try {
      const { status, nome } = req.query;
      const clientes = await ClienteModel.findAll({ status, nome });
      return res.status(200).json(clientes);
    } catch (error) {
      return res.status(500).json({ erro: 'Erro interno ao listar clientes.' });
    }
  },

  async buscarPorId(req, res) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ erro: 'ID inválido.' });
      }

      const cliente = await ClienteModel.findById(id);
      if (!cliente) {
        return res.status(404).json({ erro: 'Cliente não encontrado.' });
      }

      return res.status(200).json(cliente);
    } catch (error) {
      return res.status(500).json({ erro: 'Erro interno ao buscar cliente.' });
    }
  },

  async criar(req, res) {
    try {
      const validacao = clienteSchema.safeParse(req.body);
      if (!validacao.success) {
        return res.status(400).json({
          erro: 'Dados inválidos na requisição.',
          detalhes: validacao.error.flatten().fieldErrors,
        });
      }

      const duplicado = await ClienteModel.findByTelefoneNormalizado(
        validacao.data.telefone
      );
      if (duplicado) {
        return res.status(400).json({
          erro: `Este telefone já está cadastrado para ${duplicado.nome}.`,
        });
      }

      const novoCliente = await ClienteModel.create(validacao.data);
      return res.status(201).json(novoCliente);
    } catch (error) {
      return res.status(500).json({ erro: 'Erro interno ao cadastrar cliente.' });
    }
  },

  async atualizar(req, res) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ erro: 'ID inválido.' });
      }

      const existente = await ClienteModel.findById(id);
      if (!existente) {
        return res.status(404).json({ erro: 'Cliente não encontrado.' });
      }

      const validacao = clienteSchema.safeParse(req.body);
      if (!validacao.success) {
        return res.status(400).json({
          erro: 'Dados inválidos para atualização.',
          detalhes: validacao.error.flatten().fieldErrors,
        });
      }

      const duplicado = await ClienteModel.findByTelefoneNormalizado(
        validacao.data.telefone,
        id
      );
      if (duplicado) {
        return res.status(400).json({
          erro: `Este telefone já está cadastrado para ${duplicado.nome}.`,
        });
      }

      const atualizado = await ClienteModel.update(id, validacao.data);
      return res.status(200).json(atualizado);
    } catch (error) {
      return res.status(500).json({ erro: 'Erro interno ao atualizar cliente.' });
    }
  },

  async remover(req, res) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ erro: 'ID inválido.' });
      }

      const existente = await ClienteModel.findById(id);
      if (!existente) {
        return res.status(404).json({ erro: 'Cliente não encontrado.' });
      }

      const removido = await ClienteModel.delete(id);
      return res.status(200).json({
        mensagem: 'Cliente removido com sucesso.',
        registro: removido,
      });
    } catch (error) {
      return res.status(500).json({ erro: 'Erro interno ao remover cliente.' });
    }
  },
};

module.exports = ClienteController;
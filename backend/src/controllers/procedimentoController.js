const ProcedimentoModel = require('../models/procedimentoModel');
const { procedimentoSchema } = require('../middlewares/validacaoProcedimento');

const ProcedimentoController = {
  async listar(req, res) {
    try {
      const { categoria } = req.query;
      const procedimentos = await ProcedimentoModel.findAll({ categoria });
      return res.status(200).json(procedimentos);
    } catch (error) {
      return res.status(500).json({ erro: 'Erro interno ao listar procedimentos.' });
    }
  },

  async buscarPorId(req, res) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ erro: 'ID inválido.' });
      }

      const procedimento = await ProcedimentoModel.findById(id);
      if (!procedimento) {
        return res.status(404).json({ erro: 'Procedimento não encontrado.' });
      }

      return res.status(200).json(procedimento);
    } catch (error) {
      return res.status(500).json({ erro: 'Erro interno ao buscar procedimento.' });
    }
  },

  async criar(req, res) {
    try {
      const validacao = procedimentoSchema.safeParse(req.body);
      if (!validacao.success) {
        return res.status(400).json({
          erro: 'Dados inválidos na requisição.',
          detalhes: validacao.error.flatten().fieldErrors,
        });
      }

      const novoProcedimento = await ProcedimentoModel.create(validacao.data);
      return res.status(201).json(novoProcedimento);
    } catch (error) {
      return res.status(500).json({ erro: 'Erro interno ao criar procedimento.' });
    }
  },

  async atualizar(req, res) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ erro: 'ID inválido.' });
      }

      const existente = await ProcedimentoModel.findById(id);
      if (!existente) {
        return res.status(404).json({ erro: 'Procedimento não encontrado.' });
      }

      const validacao = procedimentoSchema.safeParse(req.body);
      if (!validacao.success) {
        return res.status(400).json({
          erro: 'Dados inválidos para atualização.',
          detalhes: validacao.error.flatten().fieldErrors,
        });
      }

      const atualizado = await ProcedimentoModel.update(id, validacao.data);
      return res.status(200).json(atualizado);
    } catch (error) {
      return res.status(500).json({ erro: 'Erro interno ao atualizar procedimento.' });
    }
  },

  async remover(req, res) {
    try {
      const id = Number(req.params.id);
      if (Number.isNaN(id)) {
        return res.status(400).json({ erro: 'ID inválido.' });
      }

      const existente = await ProcedimentoModel.findById(id);
      if (!existente) {
        return res.status(404).json({ erro: 'Procedimento não encontrado.' });
      }

      const removido = await ProcedimentoModel.delete(id);
      return res.status(200).json({
        mensagem: 'Procedimento removido com sucesso.',
        registro: removido,
      });
    } catch (error) {
      return res.status(500).json({ erro: 'Erro interno ao remover procedimento.' });
    }
  },
};

module.exports = ProcedimentoController;
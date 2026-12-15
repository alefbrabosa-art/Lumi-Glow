const { Router } = require('express');
const ProcedimentoController = require('../controllers/procedimentoController');

const router = Router();

router.get('/', ProcedimentoController.listar);
router.get('/:id', ProcedimentoController.buscarPorId);
router.post('/', ProcedimentoController.criar);
router.put('/:id', ProcedimentoController.atualizar);
router.delete('/:id', ProcedimentoController.remover);

module.exports = router;
const { Router } = require('express');
const ClienteController = require('../controllers/clienteController');

const router = Router();

router.get('/', ClienteController.listar);
router.get('/:id', ClienteController.buscarPorId);
router.post('/', ClienteController.criar);
router.put('/:id', ClienteController.atualizar);
router.delete('/:id', ClienteController.remover);

module.exports = router;
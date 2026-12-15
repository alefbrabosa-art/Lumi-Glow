const { Router } = require('express');
const clienteRoutes = require('./clienteRoutes');
const procedimentoRoutes = require('./procedimentoRoutes');

const router = Router();

router.get('/', (req, res) => {
  res.status(200).json({
    sistema: 'API RESTful Lumi Glow',
    status: 'Online',
    endpoints: ['/api/clientes', '/api/procedimentos'],
  });
});

router.use('/api/clientes', clienteRoutes);
router.use('/api/procedimentos', procedimentoRoutes);

module.exports = router;
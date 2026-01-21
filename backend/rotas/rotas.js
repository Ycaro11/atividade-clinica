const express = require('express');
const router = express.Router();
const PacienteControlador = require('../controladores/PacienteControlador');

router.get('/pacientes', PacienteControlador.listar);
router.post('/pacientes', PacienteControlador.cadastrar);

module.exports = router;
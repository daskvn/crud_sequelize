const express = require('express');
const router = express.Router();

const {
  crearLibro,
  obtenerLibros,
  obtenerLibroPorId,
  actualizarLibro,
  eliminarLibro
} = require('../controllers/libroController');

router.post('/libros', crearLibro);
router.get('/libros', obtenerLibros);
router.get('/libros/:id', obtenerLibroPorId);
router.put('/libros/:id', actualizarLibro);
router.delete('/libros/:id', eliminarLibro);

module.exports = router;
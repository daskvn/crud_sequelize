const sequelize = require('../config/db');
const Libro = require('../models/Libro');

const crearLibro = async (req, res) => {
  const { titulo, anio_publicacion, genero } = req.body;

  try {
    await sequelize.query('BEGIN');

    const nuevoLibro = await Libro.create({
      titulo,
      anio_publicacion,
      genero
    });

    await sequelize.query('COMMIT');
    res.status(201).json(nuevoLibro);
  } catch (error) {
  console.error('Error real al crear libro:', error);
  await sequelize.query('ROLLBACK');
  res.status(500).json({ error: 'Error al crear el libro' });
}
};

const obtenerLibros = async (req, res) => {
  try {
    const libros = await Libro.findAll();
    res.json(libros);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los libros' });
  }
};

const obtenerLibroPorId = async (req, res) => {
  try {
    const libro = await Libro.findByPk(req.params.id);

    if (!libro) {
      return res.status(404).json({ error: 'Libro no encontrado' });
    }

    res.json(libro);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el libro' });
  }
};

const actualizarLibro = async (req, res) => {
  const { titulo, genero } = req.body;

  try {
    await sequelize.query('BEGIN');

    const libro = await Libro.findByPk(req.params.id);

    if (!libro) {
      await sequelize.query('ROLLBACK');
      return res.status(404).json({ error: 'Libro no encontrado' });
    }

    libro.titulo = titulo ?? libro.titulo;
    libro.genero = genero ?? libro.genero;

    await libro.save();

    await sequelize.query('COMMIT');
    res.json(libro);
  } catch (error) {
    await sequelize.query('ROLLBACK');
    res.status(500).json({ error: 'Error al actualizar el libro' });
  }
};

const eliminarLibro = async (req, res) => {
  try {
    await sequelize.query('BEGIN');

    const libro = await Libro.findByPk(req.params.id);

    if (!libro) {
      await sequelize.query('ROLLBACK');
      return res.status(404).json({ error: 'Libro no encontrado' });
    }

    await libro.destroy();

    await sequelize.query('COMMIT');
    res.json({ mensaje: 'Libro eliminado correctamente' });
  } catch (error) {
    await sequelize.query('ROLLBACK');
    res.status(500).json({ error: 'Error al eliminar el libro' });
  }
};

module.exports = {
  crearLibro,
  obtenerLibros,
  obtenerLibroPorId,
  actualizarLibro,
  eliminarLibro
};
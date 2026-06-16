const express = require('express');
const sequelize = require('./config/db');
const libroRoutes = require('./routes/libroRoutes');
require('dotenv').config();

const app = express();

app.use(express.json());
app.use(libroRoutes);

app.get('/', (req, res) => {
  res.send('API de Libros funcionando');
});

sequelize.authenticate()
  .then(() => {
    console.log('Conexión a PostgreSQL exitosa');
    app.listen(process.env.PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${process.env.PORT}`);
    });
  })
  .catch((error) => {
    console.error('Error al conectar a la base de datos:', error);
  });
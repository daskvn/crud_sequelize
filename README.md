# CRUD de Libros con Sequelize

Proyecto desarrollado en Node.js, Express, Sequelize y PostgreSQL.

## Objetivo
Implementar operaciones CRUD sobre la entidad Libros.

## Tecnologías
- Node.js
- Express
- Sequelize
- PostgreSQL
- dotenv

## Endpoints
- POST /libros
- GET /libros
- GET /libros/:id
- PUT /libros/:id
- DELETE /libros/:id

## Instalación
1. Clonar el repositorio o descomprimir el proyecto.
2. Ejecutar:
   npm install
3. Configurar el archivo `.env`
4. Ejecutar:
   npm run dev

## Base de datos
Tabla utilizada:

```sql
CREATE TABLE libros (
    id SERIAL PRIMARY KEY,
    titulo VARCHAR(255) NOT NULL,
    anio_publicacion INT NOT NULL,
    genero VARCHAR(100)
);
```
# Soft Jobs API

Servidor Node.js para autenticacion y autorizacion con JWT usado por la app cliente de Soft Jobs.

## Requisitos previos
- Node.js 18+
- PostgreSQL 14+

## Base de datos
Ejecuta en psql el script provisto:
```sql
CREATE DATABASE softjobs;
\c softjobs;
CREATE TABLE usuarios (
  id SERIAL,
  email VARCHAR(50) NOT NULL,
  password VARCHAR(60) NOT NULL,
  rol VARCHAR(25),
  lenguage VARCHAR(20)
);
SELECT * FROM usuarios;
```

## Configuracion
1. Copia el archivo `.env.example` a `.env` y completa los valores.
2. Instala dependencias: `npm install`
3. Levanta el servidor en desarrollo: `npm run dev`

## Scripts disponibles
- `npm start`: inicia el servidor en modo produccion.
- `npm run dev`: inicia con recarga usando nodemon.

## Endpoints
- `POST /usuarios`: registra usuario nuevo. Body: `{ email, password, rol, lenguage }`
- `POST /login`: autentica y devuelve `{ token }`. Body: `{ email, password }`
- `GET /usuarios`: devuelve el usuario autenticado. Cabecera: `Authorization: Bearer <token>`

## Notas
- Las contraseñas se almacenan hasheadas con bcryptjs.
- Los tokens incluyen el `email` en su payload y expiran en 1 hora.
- Se registran las consultas SQL y las peticiones HTTP en la terminal.

## Autor
- Autor Johanna Barrientos- Desafío Latam 2026.


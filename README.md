# API REST con Node.js, Express y MongoDB

## Descripción

API REST en Node.js con Express y MongoDB para el recurso libro. Práctica en clases de COM600.

## Ejecución

Copiar el archivo `.env.example` a `.env` y configurar las variables de entorno según sea necesario.

### Docker Compose

```bash
docker-compose up --build
```

### Sin Docker

1. Instalar dependencias:

```bash
npm install
```

2. Ejecutar la aplicación:

```bash
# En desarrollo con nodemon
npm run dev

# En producción
npm run start
```

## Endpoints

Los endpoints implementados son:

- `GET /libros`: Obtener todos los libros.
- `GET /libros/:id`: Obtener un libro por su ID.
- `POST /libros`: Crear un nuevo libro.
- `PUT /libros/:id`: Actualizar un libro existente por su ID.
- `DELETE /libros/:id`: Eliminar un libro por su ID.

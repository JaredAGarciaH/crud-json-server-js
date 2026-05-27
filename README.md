# crud-json-server-js

## Descripcion

Proyecto sencillo para practicar consumo de API con `json-server` y JavaScript puro. La aplicacion permite realizar operaciones CRUD completas sobre un recurso de productos usando `fetch`, formularios HTML y una tabla.

## Tecnologias utilizadas

- HTML
- CSS
- JavaScript
- json-server 0.17.4
- Fetch API

## Instalacion

```bash
npm install
```

## Como levantar la API

```bash
npm run server
```

Tambien se puede usar:

```bash
npm start
```

## URL base de la API

```text
http://localhost:3000
```

## Endpoints

```text
GET    /productos
GET    /productos/:id
POST   /productos
PUT    /productos/:id
DELETE /productos/:id
```

## Como abrir la pagina

Abrir `public/index.html` con Live Server o directamente en el navegador.

Importante: la API debe estar levantada con `npm run server` para que la pagina pueda cargar, agregar, actualizar y eliminar productos.

## Pruebas sugeridas en Postman

### GET

```text
GET http://localhost:3000/productos
```

### POST

```text
POST http://localhost:3000/productos
```

Body:

```json
{
  "nombre": "Impresora",
  "categoria": "Oficina",
  "precio": 2500,
  "stock": 4
}
```

### PUT

```text
PUT http://localhost:3000/productos/1
```

Body:

```json
{
  "nombre": "Laptop actualizada",
  "categoria": "Tecnologia",
  "precio": 13000,
  "stock": 3
}
```

### DELETE

```text
DELETE http://localhost:3000/productos/1
```

## Autor

Jared Alejandro Garcia Hoyos

const express = require("express");
const app = express();
app.use(express.json());

const productos = [
    { id: 1, nombre: 'Teclado', precio: 100 },
    { id: 2, nombre: 'Mouse', precio: 50 },
    { id: 3, nombre: 'Monitor', precio: 500 }
];

app.get('/', (req, res) => res.json({ message: 'Servicio de productos activo' }));

app.get('/productos', (req, res) => res.json(productos));

app.get('/productos/:id', (req, res) => {
    const producto = productos.find(p => p.id === parseInt(req.params.id));
    if (!producto) return res.status(404).json({ error: 'Producto no encontrado'});
    res.json(producto);
})

app.listen(3002, () => console.log('Productos en puerto 3002'));
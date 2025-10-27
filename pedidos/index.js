const express = require("express");
const axios = require('axios');
const app = express();
app.use(express.json());

const pedidos = [
    { id: 1, usuarioId: 1, productoId: 2 },
    { id: 2, usuarioId: 2, productoId: 3}
];

app.get('/', (req, res) => res.json({ message: 'Servicio de pedidos activo' }));

app.get('/pedidos', async (req, res) => {
    try {
        const resultados = [];
        for (const pedido of pedidos) {
            const usuario = await axios.get(`http://usuarios:3001/usuarios/${pedido.usuarioId}`);
            const producto = await axios.get(`http://productos:3002/productos/${pedido.productoId}`);
            resultados.push({
                id: pedido.id,
                usuario: usuario.data.nombre,
                producto: producto.data.nombre
            });
        }
        res.json(resultados);
    } catch (error) {
        res.status(500).json({ error: 'Error al obtener datos'});
    }
});

app.listen(3003, () => console.log('Pedidos en puerto 3003'));
const express = require("express");
const app = express();
app.use(express.json());

const usuarios = [
    { id: 1, nombre: 'Ana' },
    { id: 2, nombre: 'Luis' },
    { id: 3, nombre: 'Carla'}
];

app.get('/', (req, res) => res.json({ message: 'Servicio de usuarios activo '}));

app.get('/usuarios', (req, res) => res.json(usuarios));

app.get('/usuarios/:id', (req, res) => {
    const user = usuarios.find(u => u.id === parseInt(req.params.id));
    if (!user) return res.status(404).json({ error: 'Usuario no encontrado' });
    res.json(user);
});

app.listen(3001, () => console.log('Usuario en puerto 3001'));
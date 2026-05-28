const express = require('express');
const app = express();

app.use(express.json()); 

// Datos temporales
let usuarios = [{ id: 1, nombre: "Genaro", rol: "Estudiante" }];

// Ruta GET para obtener datos
app.get('/api/usuarios', (req, res) => {
    res.status(200).json(usuarios);
});
// Ruta POST para agregar un nuevo usuario (Código de estado 201: Creado)
app.post('/api/usuarios', (req, res) => {
    // req.body contiene los datos que nos van a enviar
    const nuevoUsuario = req.body; 
    
    // Agregamos el nuevo usuario a nuestra lista temporal
    usuarios.push(nuevoUsuario);   
    
    // Respondemos que todo salió bien
    res.status(201).json({ mensaje: "Usuario creado exitosamente", usuario: nuevoUsuario });
});
// Arrancar el servidor
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`API corriendo en http://localhost:${PORT}`);
});



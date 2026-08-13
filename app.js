const express = require('express');
const app = express();
const port = 4000;

app.use(express.json());

const listaAprendices = [
    { nombre: "pocho", edad: 17, correo: "pocho@gmail.com", imgPerfil: "url" },
    { nombre: "dilan", edad: 18, correo: "dilan@gmail.com", imgPerfil: "url" },
    { nombre: "maday", edad: 18, correo: "maday@gmail.com", imgPerfil: "url" }
];
app.get("/", (_, res) => {
    res.send("API de aprendices, Endpoint Principal");
});
app.get("/api/aprendices", (req, res) => {
    res.json(listaAprendices);
});
app.get("/api/aprendices/:nombre", (req, res) => {
    const nombreRecibido = req.params.nombre;
    const datosAprendiz = listaAprendices.filter(
        aprendiz => aprendiz.nombre.toLowerCase() === nombreRecibido.toLowerCase()
    );

    res.json({ "datos aprendiz": datosAprendiz });
});
app.post("/api/aprendices", (req, res) => {
    const datosAprendiz = req.body;
    const errores = [];

    if (!datosAprendiz.nombre || datosAprendiz.nombre.trim().length < 3) {
        errores.push("El nombre debe tener mínimo 3 letras");
    }
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!datosAprendiz.correo || !regexCorreo.test(datosAprendiz.correo)) {
        errores.push("El correo electrónico no es válido");
    }
    if (errores.length > 0) {
        return res.status(400).json({ "mensaje": "Error de validación", "errores": errores });
    }

    listaAprendices.push(datosAprendiz);
    res.status(201).json({ "mensaje": "Aprendiz Creado", "datos": datosAprendiz });
});
app.listen(port, () => {
    console.log(`Servidor: http://localhost:${port}`);
});
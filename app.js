
var express = require('express');
var session = require('express-session');

var app = express();

// Configuración de sesiones
app.use(session({
    secret: 'mi_clave_secreta_de_sesiones_2026',
    resave: false,
    saveUninitialized: true
}));

// Ruta 1: guardar una variable en la sesión
app.get('/guardar', function(req, res) {
    req.session.nombre = 'Josemi';

    res.send('La variable de sesión fue guardada correctamente.');
});

// Ruta 2: mostrar la variable guardada
app.get('/mostrar', function(req, res) {
    if (req.session.nombre) {
        res.send('Hola ' + req.session.nombre);
    } else {
        res.send('No hay ninguna variable guardada en la sesión.');
    }
});

// Iniciar el servidor
app.listen(3000, function() {
    console.log('Servidor funcionando en http://localhost:3000');
});

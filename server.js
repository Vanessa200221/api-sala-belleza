const express = require('express');
const app = express();

app.use(express.json());

/* ================= CLIENTES ================= */
let clientes = [
  { id: 1, nombre: "Vanessa", telefono: "3001234567" }
];

app.get('/clientes', (req, res) => {
  res.json(clientes);
});

app.post('/clientes', (req, res) => {
  const nuevoCliente = {
    id: clientes.length + 1,
    nombre: req.body.nombre,
    telefono: req.body.telefono
  };
  clientes.push(nuevoCliente);
  res.json({ mensaje: "Cliente creado", cliente: nuevoCliente });
});

app.get('/clientes/:id', (req, res) => {
  const cliente = clientes.find(c => c.id == req.params.id);
  res.json(cliente || { mensaje: "No encontrado" });
});

app.put('/clientes/:id', (req, res) => {
  const cliente = clientes.find(c => c.id == req.params.id);

  if (cliente) {
    cliente.nombre = req.body.nombre;
    cliente.telefono = req.body.telefono;
    res.json({ mensaje: "Cliente actualizado" });
  } else {
    res.json({ mensaje: "No encontrado" });
  }
});

app.delete('/clientes/:id', (req, res) => {
  clientes = clientes.filter(c => c.id != req.params.id);
  res.json({ mensaje: "Cliente eliminado" });
});

/* ================= PRODUCTOS ================= */
let productos = [
  { id: 1, nombre: "Esmalte", precio: 10000 }
];

app.get('/productos', (req, res) => {
  res.json(productos);
});

app.post('/productos', (req, res) => {
  const nuevo = {
    id: productos.length + 1,
    nombre: req.body.nombre,
    precio: req.body.precio
  };

  productos.push(nuevo);

  res.json({
    mensaje: "Producto creado",
    producto: nuevo
  });
});

/* ================= CITAS ================= */
let citas = [
  { id: 1, cliente: "Vanessa", servicio: "Uñas", fecha: "2026-04-17" }
];

app.get('/citas', (req, res) => {
  res.json(citas);
});

app.post('/citas', (req, res) => {
  const nueva = {
    id: citas.length + 1,
    cliente: req.body.cliente,
    servicio: req.body.servicio,
    fecha: req.body.fecha
  };

  citas.push(nueva);

  res.json({
    mensaje: "Cita creada",
    cita: nueva
  });
});

/* ================= RAIZ ================= */
app.get("/", (req, res) => {
  res.send("Servidor funcionando 🚀");
});

/* ================= SERVIDOR ================= */
app.listen(3000, () => {
  console.log("Servidor corriendo en http://localhost:3000");
});

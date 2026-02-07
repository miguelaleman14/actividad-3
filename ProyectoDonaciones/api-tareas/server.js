const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.json());

let tareas = [
  {
    id: 1,
    titulo: "Primera tarea",
    descripcion: "API simple con Express"
  }
];

app.get("/tareas", (req, res) => {
  res.json(tareas);
});


app.post("/tareas", (req, res) => {
  const { titulo, descripcion } = req.body;

  const nuevaTarea = {
    id: Date.now(),
    titulo,
    descripcion
  };

  tareas.push(nuevaTarea);
  res.status(201).json(nuevaTarea);
});

app.put("/tareas/:id", (req, res) => {
  const { id } = req.params;
  const tarea = tareas.find(t => t.id == id);

  if (!tarea) {
    return res.status(404).json({ mensaje: "Tarea no encontrada" });
  }

  tarea.titulo = req.body.titulo;
  tarea.descripcion = req.body.descripcion;

  res.json(tarea);
});

app.delete("/tareas/:id", (req, res) => {
  const { id } = req.params;
  tareas = tareas.filter(t => t.id != id);

  res.json({ mensaje: "Tarea eliminada" });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

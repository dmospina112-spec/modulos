const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// ✅ Servir archivos estáticos desde la carpeta frontend
app.use(express.static(path.join(__dirname, "../frontend")));

// ✅ Ruta raíz para devolver index.html
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "../frontend/index.html"));
});

// Datos en memoria
let students = [];

// Crear estudiante
app.post("/students", (req, res) => {
  const { name, age } = req.body;
  const newStudent = { id: Date.now(), name, age };
  students.push(newStudent);
  res.json(newStudent);
});

// Obtener estudiantes
app.get("/students", (req, res) => {
  res.json(students);
});

// Editar estudiante
app.put("/students/:id", (req, res) => {
  const { id } = req.params;
  const { name, age } = req.body;
  const student = students.find(s => s.id == id);
  if (!student) return res.status(404).json({ error: "Estudiante no encontrado" });
  student.name = name;
  student.age = age;
  res.json(student);
});

// Eliminar estudiante
app.delete("/students/:id", (req, res) => {
  const { id } = req.params;
  students = students.filter(s => s.id != id);
  res.json({ message: "Estudiante eliminado" });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
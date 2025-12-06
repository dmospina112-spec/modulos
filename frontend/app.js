// Selección de elementos del DOM
const form = document.getElementById("studentForm");
const tableBody = document.querySelector("#studentsTable tbody");
const studentIdInput = document.getElementById("studentId");
const nameInput = document.getElementById("name");
const ageInput = document.getElementById("age");

// ✅ Usamos rutas relativas porque el frontend se sirve desde el mismo servidor Express
const API_URL = "/students";

// Obtener estudiantes del backend
async function fetchStudents() {
  try {
    const res = await fetch(API_URL);
    const data = await res.json();
    renderTable(data);
  } catch (error) {
    console.error("Error al obtener estudiantes:", error);
  }
}

// Guardar (crear o editar estudiante)
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const id = studentIdInput.value;
  const name = nameInput.value.trim();
  const age = ageInput.value.trim();

  if (!name || !age) {
    alert("Por favor ingresa nombre y edad.");
    return;
  }

  try {
    if (id) {
      // Editar estudiante
      await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, age })
      });
    } else {
      // Crear estudiante
      await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, age })
      });
    }

    form.reset();
    fetchStudents();
  } catch (error) {
    console.error("Error al guardar estudiante:", error);
  }
});

// Renderizar tabla de estudiantes
function renderTable(students) {
  tableBody.innerHTML = "";
  students.forEach(student => {
    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${student.name}</td>
      <td>${student.age}</td>
      <td>
        <button onclick="editStudent(${student.id}, '${student.name}', ${student.age})">Editar</button>
        <button onclick="deleteStudent(${student.id})">Eliminar</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

// Editar estudiante (rellena el formulario)
function editStudent(id, name, age) {
  studentIdInput.value = id;
  nameInput.value = name;
  ageInput.value = age;
}

// Eliminar estudiante
async function deleteStudent(id) {
  try {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    fetchStudents();
  } catch (error) {
    console.error("Error al eliminar estudiante:", error);
  }
}

// Inicializar al cargar la página
fetchStudents();
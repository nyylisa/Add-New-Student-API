const express = require("express");
const swaggerUi = require("swagger-ui-express");
const swaggerSpec = require("./swagger");

const app = express();
app.use(express.json()); // parse JSON

// Serve Swagger docs
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// In-memory student list
let students = [
  { id: 1, name: "John", age: 16 },
  { id: 2, name: "Mary", age: 17 },
  { id: 3, name: "David", age: 15 },
];

/**
 * GET /students
 * Returns all students
 */
app.get("/students", (req, res) => {
  res.json(students);
});

/**
 * POST /students
 * Adds a new student
 */
app.post("/students", (req, res) => {
  const { id, name, age } = req.body;

  // Validation
  if (!id || !name || !age) {
    return res.status(400).json({ error: "All fields (id, name, age) are required." });
  }

  // Check for duplicate IDs
  const exists = students.find((s) => s.id === id);
  if (exists) {
    return res.status(400).json({ error: "Student with this ID already exists." });
  }

  const newStudent = { id, name, age };
  students.push(newStudent);

  res.status(201).json({
    message: "Student added successfully!",
    student: newStudent,
  });
});

// Root route
app.get("/", (req, res) => {
  res.send(`
    <h2>✅ Student API is running!</h2>
    <p>Visit <a href="/api-docs">/api-docs</a> for Swagger documentation.</p>
  `);
});

// Start server
app.listen(3000, () => {
  console.log("✅ Server running on http://localhost:3000");
  console.log("📘 Swagger docs at http://localhost:3000/api-docs");
});

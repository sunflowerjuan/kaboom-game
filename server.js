const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

// Ruta absoluta hacia la carpeta `data` dentro del proyecto
const DATA_DIR = path.join(__dirname, "data");
const SCORES_FILE = path.join(DATA_DIR, "scores.json");

// Asegurar que la carpeta `data` exista
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR);
}

// Asegurar que el archivo `scores.json` exista
if (!fs.existsSync(SCORES_FILE)) {
  fs.writeFileSync(SCORES_FILE, JSON.stringify([], null, 2));
}

app.use(express.json());
app.use(express.static("public"));

// Leer puntajes
app.get("/scores", (req, res) => {
  let scores = [];
  if (fs.existsSync(SCORES_FILE)) {
    scores = JSON.parse(fs.readFileSync(SCORES_FILE));
  }
  res.json(scores.slice(0, 10));
});

// Guardar puntaje
app.post("/scores", (req, res) => {
  const { name, score } = req.body;
  if (!name || typeof score !== "number") {
    return res.status(400).json({ error: "Datos inválidos" });
  }

  let scores = [];
  if (fs.existsSync(SCORES_FILE)) {
    scores = JSON.parse(fs.readFileSync(SCORES_FILE));
  }

  scores.push({ name, score });
  scores.sort((a, b) => b.score - a.score);
  if (scores.length > 10) scores = scores.slice(0, 10);

  fs.writeFileSync(SCORES_FILE, JSON.stringify(scores, null, 2));
  res.json({ ok: true, scores });
});

app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

import express from "express";

const app = express();

app.use(express.json());

const alunos = [
  {
    id: 1,
    nome: "Kemely",
    matricula: "2026001"
  }
];

app.get("/alunos", (req, res) => {
  res.json(alunos);
});

app.post("/alunos", (req, res) => {
  alunos.push(req.body);
  res.status(201).json(req.body);
});

app.listen(3000, () => {
  console.log("Servidor rodando na porta 3000");
});
import express from "express";

const app = express();
app.use(express.json());
let users = [];

app.post("/usuarios", (req, res) => {
  const { nome, idade } = req.body;
  const id = Date.now();

  const user = { id, nome, idade };
  users.push(user);
  res.status(201).json(user);
});

app.get("/usuarios", (req, res) => {
  res.status(200).json(users);
});

app.get("/usuarios:id", (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ erro: "Usuário não encontrado" });
  }

  res.status(200).json(user);
});

app.put("/usuarios/:id", (req, res) => {
  const id = Number(req.params.id);
  const { nome, idade } = req.body;

  const user = users.find((u) => u.id === id);

  if (!user) {
    return res.status(404).json({ erro: "Usuário não encontrado" });
  }

  if (nome !== undefined) user.nome = nome;
  if (idade !== undefined) user.idade = idade;

  res.json(user);
});

app.delete("/usuarios/:id", (req, res) => {
  const id = Number(req.params.id);

  const index = users.findIndex((u) => u.id === id);

  if (index === -1) {
    return res.status(404).json({ erro: "Usuário não encontrado" });
  }

  const usuarioRemovido = users.splice(index, 1)[0];

  res.json({
    message: "Usuário excluído com sucesso!",
    user: usuarioRemovido,
  });
});

app.listen(3000);

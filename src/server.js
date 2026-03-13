import dotenv from "dotenv";
dotenv.config();

import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import { findPath } from "./services/pathfinding.js";

const app = express();
app.use(cors());
app.use(express.json());

// Conectar ao MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB conectado"))
  .catch(err => console.error(err));

// Exemplo de rota
app.get("/", (req, res) => {
  res.send("API rodando!");
});

// Rota para teste de pathfinding
app.get("/path", async (req, res) => {
  const { startId, endId } = req.query;
  const path = await findPath(startId, endId);
  res.json({ path });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));
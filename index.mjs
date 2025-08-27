import "dotenv/config";
import mongoose from "mongoose";
import express from "express"; 
import { empresaRouter } from "./routes/empresaRoutes.js";

export const app = express()

app.use(express.json())
app.use("/empresa", empresaRouter)

const PORT = 3000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('🟢 Conectado ao MongoDB');
    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Erro ao conectar ao MongoDB:', err.message);
  });
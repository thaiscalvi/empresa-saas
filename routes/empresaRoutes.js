import express from "express"; 
import { atualizarPorId, createOne, deletarPorId, findAll, findById } from "../controllers/empresaControllers.js";

export const empresaRouter = express.Router()

empresaRouter.get("/", findAll)
empresaRouter.post("/", createOne)
empresaRouter.delete("/:id", deletarPorId)
empresaRouter.get("/:id", findById )
empresaRouter.put("/:id", atualizarPorId)

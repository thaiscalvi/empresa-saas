import mongoose from "mongoose";

const EmpresaSchema = new mongoose.Schema({
  empresa: { type: String, required: true },
  cnpj: { type: String, required: true },
  plano: { type: String, required: true },  // seria boolean? Ele seria plano básico ou ultra.
  active: { type: Boolean, required: true },
  
  admin: { type: String, required: true },
  telefone: { type: String, required: true },
});

export const Empresa = mongoose.model("Empresa", EmpresaSchema);
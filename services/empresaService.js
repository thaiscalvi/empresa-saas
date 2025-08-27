import { Empresa } from "../models/empresaModels.js";

export async function findAllService() {
  const data = await Empresa.find();
  const newData = data.map( e => ({
    id: e._id,
    nomeEmpresa: e.empresa,   // o primeiro dado eu quem escolhi o nome?
    cnpj: e.cnpj,
    planoContratado: e.plano,
    ativo: e.active,
    dataCriacao: e.data, //pode ter ç? ~?

    administradorEmpresa: e.admin,
    telefone: e.telefone,
    
  }))   
  return newData
}

export async function createOneService(parametroempresa) {
  const data = await Empresa(parametroempresa).save();
  return data;
}

export async function deletarPorIdService(parametroid) {
  const data = await Empresa.findByIdAndDelete(parametroid)
  return data;
}

export async function findByIdService(id) {
  const data = await Empresa.findById(id);
  return data;
}

export async function atualizarPorIdService(id, campos) {  // sempre é id e campos? 
  const data = await Empresa.findByIdAndUpdate(id, campos, { new: true });
  return data;
}
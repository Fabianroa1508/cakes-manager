import { prisma } from "../../config/prisma";
import { CreateClienteDTO } from "./clientes.types";

export const getClientes = async () => {

  return prisma.tbl_clientes.findMany({
    orderBy: {
      nombre: "asc"
    }
  });

};

export const createCliente = async (
  data: CreateClienteDTO
) => {

  return prisma.tbl_clientes.create({
    data
  });

};
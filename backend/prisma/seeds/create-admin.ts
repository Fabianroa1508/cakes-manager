import bcrypt from "bcrypt";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  const existe = await prisma.tbl_usuarios.findUnique({
    where: {
      email: "admin@cak-es.com",
    },
  });

  if (existe) {
    console.log("El administrador ya existe");
    return;
  }

  const passwordHash = await bcrypt.hash(
    "Admin123*",
    10
  );

  await prisma.tbl_usuarios.create({
    data: {
      nombre: "Fabian",
      email: "admin@cak-es.com",
      password_hash: passwordHash,
    },
  });

  console.log("Administrador creado correctamente");
}

main()
  .catch(console.error)
  .finally(async () => {
    await prisma.$disconnect();
  });
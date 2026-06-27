import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import { prisma } from "../../config/prisma";

export async function login(
  email: string,
  password: string
) {

  const user = await prisma.tbl_usuarios.findUnique({
    where: {
      email
    }
  });

  if (!user) {
    throw new Error("Credenciales inválidas");
  }

  const validPassword = await bcrypt.compare(
    password,
    user.password_hash
  );

  if (!validPassword) {
    throw new Error("Credenciales inválidas");
  }

  const accessToken = jwt.sign(
    {
      userId: user.id
    },
    process.env.JWT_SECRET as string,
    {
      expiresIn: "8h"
    }
  );

  return {
    accessToken,
    user: {
      id: user.id,
      nombre: user.nombre,
      email: user.email
    }
  };
}
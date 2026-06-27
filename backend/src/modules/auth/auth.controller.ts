import { Request, Response } from "express";

import * as authService from "./auth.service";

export async function login(
  req: Request,
  res: Response
) {

  try {

    const { email, password } = req.body;

    const result = await authService.login(
      email,
      password
    );

    return res.json(result);

  } catch {

    return res.status(401).json({
      message: "Credenciales inválidas"
    });

  }

}
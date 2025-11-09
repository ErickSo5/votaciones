import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) {
    return res.status(401).json({ error: "Acceso denegado. Token no proporcionado." });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "clave_secreta") as any;
    (req as any).usuario = decoded; // Guardamos el usuario en el request
    next();
  } catch (error) {
    return res.status(403).json({ error: "Token inválido o expirado." });
  }
};

export const verificarRol = (rolesPermitidos: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const usuario = (req as any).usuario;

    if (!usuario) {
      return res.status(401).json({ error: "Usuario no autenticado." });
    }

    // Verifica si el rol del usuario está entre los permitidos
    if (!rolesPermitidos.includes(usuario.rol)) {
      return res.status(403).json({ error: "Acceso denegado. Rol no autorizado." });
    }

    next();
  };
};


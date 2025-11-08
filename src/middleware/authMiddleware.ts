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

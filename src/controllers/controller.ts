import type { Request, Response } from "express";

export const getHello = (req: Request, res: Response): void => {
  res.json({ message: "👋 Hola desde el backend con TypeScript y Express!" });
};

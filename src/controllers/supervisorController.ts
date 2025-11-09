import { Request, Response } from "express";
import { db } from "../database";

// Obtener estadísticas de votos
export const obtenerEstadisticas = async (req: Request, res: Response) => {
  try {
    // Total de votos emitidos
    const [totalVotos] = await db.query("SELECT COUNT(*) AS total FROM votos");

    // Conteo por opción de voto
    const [resultados] = await db.query(`
      SELECT opcion_voto, COUNT(*) AS cantidad
      FROM votos
      GROUP BY opcion_voto
    `);

    // Total de usuarios activos
    const [usuariosActivos] = await db.query("SELECT COUNT(*) AS total FROM usuarios WHERE estado='Activo'");

    res.json({
      totalVotos: (totalVotos as any)[0].total,
      usuariosActivos: (usuariosActivos as any)[0].total,
      resultados,
    });
  } catch (error) {
    console.error("Error obteniendo estadísticas:", error);
    res.status(500).json({ message: "Error al obtener estadísticas" });
  }
};

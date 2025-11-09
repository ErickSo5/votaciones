import { Router } from "express";
import { obtenerEstadisticas } from "../controllers/supervisorController";
import { verificarRol } from "../middleware/authMiddleware";

const router = Router();

// Solo el Supervisor o Admin puede acceder
router.get("/estadisticas", verificarRol(["Supervisor", "Admin"]), obtenerEstadisticas);

export default router;

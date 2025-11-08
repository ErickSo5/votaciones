import { Router } from "express";
import { emitirVoto } from "../controllers/votoController";
import { verifyToken } from "../middleware/authMiddleware";

const router = Router();

// Solo usuarios logueados pueden votar
router.post("/emitir", verifyToken, emitirVoto);

export default router;

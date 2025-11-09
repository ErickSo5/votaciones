import express from "express";
import type { Application } from "express";
import cors from "cors";
import dotenv from "dotenv";
import votoRoutes from "./routes/votoRoutes";
import authRoutes from "./routes/authRoutes";
import supervisorRoutes from "./routes/supervisorRoutes";

dotenv.config();

const app: Application = express();
const PORT = process.env.PORT || 5000;

// Middlewares
app.use(cors({
  origin: "http://localhost:5173", // frontend de Vite o React
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));
app.use(express.json());

// Rutas
app.use("/api/auth", authRoutes);

app.use("/api/votos", votoRoutes);

app.use("/api/supervisor", supervisorRoutes);

// Servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`);
});

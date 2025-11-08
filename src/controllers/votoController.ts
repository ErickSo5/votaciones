import { Request, Response } from "express";
import { db } from "../database";
import crypto from "crypto";
import dotenv from "dotenv";

dotenv.config(); // ✅ Cargar variables de entorno

const SECRET_KEY = process.env.SECRET_KEY;
if (!SECRET_KEY) {
  throw new Error("❌ SECRET_KEY no está definida en el archivo .env");
}

const key = Buffer.from(SECRET_KEY, "hex"); // ✅ convertir correctamente

function cifrarVoto(voto: string) {
  const iv = crypto.randomBytes(16);
  const cipher = crypto.createCipheriv("aes-256-cbc", key, iv);
  let encrypted = cipher.update(voto, "utf8", "hex");
  encrypted += cipher.final("hex");
  return iv.toString("hex") + ":" + encrypted;
}

export const emitirVoto = async (req: Request, res: Response) => {
  try {
    const usuario = (req as any).usuario;
    const { opcion_voto } = req.body;

    if (!opcion_voto) {
      return res.status(400).json({ error: "Debe seleccionar una opción de voto." });
    }

    const [yaVoto]: any = await db.query(
      "SELECT * FROM votos WHERE id_usuario = ?",
      [usuario.id_usuario]
    );
    if (yaVoto.length > 0) {
      return res.status(400).json({ error: "Ya has emitido tu voto." });
    }

    const votoCifrado = cifrarVoto(opcion_voto);

    await db.query(
      "INSERT INTO votos (id_usuario, opcion_voto, voto_cifrado) VALUES (?, ?, ?)",
      [usuario.id_usuario, opcion_voto, votoCifrado]
    );

    res.json({ message: "✅ Voto registrado correctamente y cifrado." });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "Error al registrar el voto." });
  }
};

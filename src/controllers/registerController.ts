import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import { db } from "../database";

// Regex para validar CURP (formato básico)
const curpRegex = /^[A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z\d]{2}$/;

export const register = async (req: Request, res: Response) => {
  try {
    const { curp, nombre_completo, usuario, password } = req.body;

    // 1️⃣ Validar campos requeridos
    if (!curp || !nombre_completo || !usuario || !password) {
      return res.status(400).json({ error: "Faltan datos requeridos." });
    }

    // 2️⃣ Validar formato de CURP
    if (!curpRegex.test(curp)) {
      return res.status(400).json({ error: "CURP no tiene un formato válido." });
    }

    // 3️⃣ Verificar si el usuario o CURP ya existen
    const [existingUser]: any = await db.query(
      "SELECT id_usuario FROM usuarios WHERE usuario = ? OR CURP = ?",
      [usuario, curp]
    );

    if (existingUser.length > 0) {
      return res.status(400).json({ error: "El usuario o CURP ya están registrados." });
    }

    // 4️⃣ Generar número de trabajador automáticamente, sin repetir
    let nextNum = 1;
    let nuevoNum = "";

    while (true) {
      // Generar el nuevo número
      nuevoNum = `EMP-${String(nextNum).padStart(4, "0")}`;

      // Revisar si ya existe en la base de datos
      const [existingNum]: any = await db.query(
        "SELECT id_num FROM numeros_trabajadores WHERE num_trabajador = ?",
        [nuevoNum]
      );

      if (existingNum.length === 0) {
        // No existe, podemos usarlo
        break;
      }

      // Si existe, incrementar y volver a probar
      nextNum++;
    }

    // 5️⃣ Insertar número de trabajador
    const [insertNum]: any = await db.query(
      "INSERT INTO numeros_trabajadores (num_trabajador) VALUES (?)",
      [nuevoNum]
    );

    const id_num = insertNum.insertId;
    const id_rol = 3; // Rol por defecto: empleado

    // 6️⃣ Encriptar la contraseña
    const password_hash = await bcrypt.hash(password, 10);

    // 7️⃣ Insertar usuario
    await db.query(
      `INSERT INTO usuarios 
        (id_rol, id_num, CURP, nombre_completo, usuario, password_hash, estado)
       VALUES (?, ?, ?, ?, ?, ?, 'Activo')`,
      [id_rol, id_num, curp, nombre_completo, usuario, password_hash]
    );

    // 8️⃣ Respuesta exitosa
    res.status(201).json({
      message: "Usuario registrado exitosamente.",
      num_trabajador: nuevoNum,
      usuario,
    });
  } catch (error: any) {
    console.error("Error en registro:", error.message);
    res.status(500).json({ error: "Error al registrar el usuario." });
  }
};

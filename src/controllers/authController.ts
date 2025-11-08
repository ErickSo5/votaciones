import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { db } from "../database";

// Regex para validar CURP (formato básico)
const curpRegex = /^[A-Z]{4}\d{6}[HM][A-Z]{5}[A-Z\d]{2}$/;

export const login = async (req: Request, res: Response) => {
    try {
        const { num_trabajador, curp, password } = req.body;

        // 1️⃣ Validar campos requeridos
        if (!num_trabajador || !curp || !password) {
            return res.status(400).json({ error: "Faltan datos requeridos." });
        }

        // 2️⃣ Validar formato de CURP localmente
        if (!curpRegex.test(curp)) {
            return res.status(400).json({ error: "CURP no tiene un formato válido." });
        }

        // 3️⃣ Buscar el número de trabajador en la base de datos y traer el nombre del rol
        const [rows]: any = await db.query(
            `SELECT u.*, n.num_trabajador, r.nombre_rol
             FROM usuarios u
             JOIN numeros_trabajadores n ON u.id_num = n.id_num
             JOIN roles r ON u.id_rol = r.id_rol
             WHERE n.num_trabajador = ?`,
            [num_trabajador]
        );

        if (rows.length === 0) {
            return res.status(404).json({ error: "Número de trabajador no encontrado." });
        }

        const usuario = rows[0];

        // 4️⃣ Verificar contraseña
        const validPassword = await bcrypt.compare(password, usuario.password_hash);
        if (!validPassword) {
            return res.status(401).json({ error: "Contraseña incorrecta." });
        }

        // 5️⃣ Verificar CURP coincidente con el usuario registrado
        if (usuario.CURP !== curp) {
            return res.status(401).json({ error: "La CURP no coincide con el usuario registrado." });
        }

        // 🆕  Generar token JWT
        const token = jwt.sign(
        {
            id_usuario: usuario.id_usuario,
            nombre: usuario.nombre_completo,
            rol: usuario.nombre_rol,
        },
        process.env.JWT_SECRET || "clave_super_segura", // 🔒 asegúrate de poner esto en tu archivo .env
        { expiresIn: "2h" } // duración del token
        );


        // 6️⃣ Retornar éxito con el nombre del rol en lugar del id
        res.json({
            message: "Inicio de sesión exitoso.",
            usuario: {
                id_usuario: usuario.id_usuario,
                nombre: usuario.nombre_completo,
                rol: usuario.nombre_rol,  // ahora muestra el nombre del rol
                estado: usuario.estado,
                num_trabajador: usuario.num_trabajador,
            },
            token, // Devolvemos token al front
        });

    } catch (error: any) {
        console.error("Error en login:", error.message);
        res.status(500).json({ error: "Error en el servidor." });
    }
};

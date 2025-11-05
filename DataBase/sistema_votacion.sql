/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET NAMES utf8 */;
/*!50503 SET NAMES utf8mb4 */;
/*!40103 SET @OLD_TIME_ZONE=@@TIME_ZONE */;
/*!40103 SET TIME_ZONE='+00:00' */;
/*!40014 SET @OLD_FOREIGN_KEY_CHECKS=@@FOREIGN_KEY_CHECKS, FOREIGN_KEY_CHECKS=0 */;
/*!40101 SET @OLD_SQL_MODE=@@SQL_MODE, SQL_MODE='NO_AUTO_VALUE_ON_ZERO' */;
/*!40111 SET @OLD_SQL_NOTES=@@SQL_NOTES, SQL_NOTES=0 */;

CREATE DATABASE IF NOT EXISTS `sistema_votacion` /*!40100 DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci */;
USE `sistema_votacion`;

CREATE TABLE IF NOT EXISTS `numeros_trabajadores` (
  `id_num` int(11) NOT NULL AUTO_INCREMENT,
  `num_trabajador` varchar(20) NOT NULL,
  PRIMARY KEY (`id_num`),
  UNIQUE KEY `num_trabajador` (`num_trabajador`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `numeros_trabajadores` (`id_num`, `num_trabajador`) VALUES
	(1, '1'),
	(2, 'EMP-0001'),
	(3, 'EMP-0002');

CREATE TABLE IF NOT EXISTS `roles` (
  `id_rol` int(11) NOT NULL AUTO_INCREMENT,
  `nombre_rol` varchar(50) NOT NULL,
  `descripcion` varchar(200) DEFAULT NULL,
  PRIMARY KEY (`id_rol`)
) ENGINE=InnoDB AUTO_INCREMENT=4 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `roles` (`id_rol`, `nombre_rol`, `descripcion`) VALUES
	(1, 'Admin', 'Administrador del sistema'),
	(2, 'Supervisor', 'Revisión de estadistícas'),
	(3, 'Votante', 'Trabajador Votante');

CREATE TABLE IF NOT EXISTS `usuarios` (
  `id_usuario` int(11) NOT NULL AUTO_INCREMENT,
  `id_rol` int(11) NOT NULL,
  `id_num` int(11) NOT NULL,
  `CURP` varchar(18) DEFAULT NULL,
  `nombre_completo` varchar(100) DEFAULT NULL,
  `usuario` varchar(50) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `estado` enum('Activo','Inactivo') DEFAULT NULL,
  `fecha_registro` datetime DEFAULT current_timestamp(),
  PRIMARY KEY (`id_usuario`),
  KEY `id_rol` (`id_rol`),
  KEY `id_num` (`id_num`),
  CONSTRAINT `usuarios_ibfk_1` FOREIGN KEY (`id_rol`) REFERENCES `roles` (`id_rol`),
  CONSTRAINT `usuarios_ibfk_2` FOREIGN KEY (`id_num`) REFERENCES `numeros_trabajadores` (`id_num`)
) ENGINE=InnoDB AUTO_INCREMENT=3 DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

INSERT INTO `usuarios` (`id_usuario`, `id_rol`, `id_num`, `CURP`, `nombre_completo`, `usuario`, `password_hash`, `estado`, `fecha_registro`) VALUES
	(1, 3, 2, 'HECR050706HCSRRDA3', 'Rodrigo Jordan Hernandez Cruz', 'RodHer', '$2b$10$py78aoS/8u6/RaXKjp84buF8cfx197U4fbBlM.NrKQLt0vRfNy0NS', 'Activo', '2025-11-03 12:13:54'),
	(2, 3, 3, 'ABCD123456HDFRRL09', 'Juan Pérez López', '2', '$2b$10$3J/RlHVD2OlDpSkI11g7wuI9isxCTA20Qtu.2taRD3nhA1c1kppTS', 'Activo', '2025-11-03 12:23:57');

CREATE TABLE IF NOT EXISTS `votos` (
  `id_voto` int(11) NOT NULL AUTO_INCREMENT,
  `id_usuario` int(11) NOT NULL,
  `opcion_voto` enum('S?','No','Abstenci?n') NOT NULL,
  `fecha_emision` datetime DEFAULT current_timestamp(),
  `voto_cifrado` varchar(255) NOT NULL,
  PRIMARY KEY (`id_voto`),
  KEY `id_usuario` (`id_usuario`),
  CONSTRAINT `votos_ibfk_1` FOREIGN KEY (`id_usuario`) REFERENCES `usuarios` (`id_usuario`)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;


/*!40103 SET TIME_ZONE=IFNULL(@OLD_TIME_ZONE, 'system') */;
/*!40101 SET SQL_MODE=IFNULL(@OLD_SQL_MODE, '') */;
/*!40014 SET FOREIGN_KEY_CHECKS=IFNULL(@OLD_FOREIGN_KEY_CHECKS, 1) */;
/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40111 SET SQL_NOTES=IFNULL(@OLD_SQL_NOTES, 1) */;

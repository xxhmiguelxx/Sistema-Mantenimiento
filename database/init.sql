CREATE TABLE IF NOT EXISTS reportes (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    nombre_reportero VARCHAR(100) NOT NULL,

    fecha_inspeccion DATE NOT NULL,

    tipo_ubicacion VARCHAR(50) NOT NULL,

    edificio VARCHAR(100) NOT NULL,

    aula_seccion VARCHAR(100) NOT NULL,

    limpieza INT,

    seguridad INT,

    iluminacion BOOLEAN DEFAULT FALSE,

    equipo_operativo BOOLEAN DEFAULT FALSE,

    comentarios TEXT,

    estado VARCHAR(30) DEFAULT 'pendiente',

    fecha_creacion TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

ALTER TABLE reportes
ADD responsable VARCHAR(100) DEFAULT NULL,
ADD fecha_atencion DATETIME DEFAULT NULL,
ADD notas_tecnico TEXT DEFAULT NULL;

CREATE TABLE usuarios (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100),
    correo VARCHAR(100) UNIQUE,
    password VARCHAR(255),
    rol VARCHAR(30) DEFAULT 'usuario',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE DATABASE IF NOT EXISTS numismatica_db;
USE numismatica_db;

CREATE TABLE pais (
    id     INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

CREATE TABLE serie_numismatica (
    id      INT AUTO_INCREMENT PRIMARY KEY,
    pais_id INT NOT NULL,
    nombre  VARCHAR(150) NOT NULL,
    CONSTRAINT fk_serie_pais FOREIGN KEY (pais_id) REFERENCES pais(id)
);

CREATE TABLE estado_moneda (
    id     INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

CREATE TABLE edicion_especial (
    id     INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

CREATE TABLE material_moneda (
    id     INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL
);

CREATE TABLE moneda_coleccion (
    id          INT AUTO_INCREMENT PRIMARY KEY,
    nombre      VARCHAR(200) NOT NULL,
    pais_id     INT NOT NULL,
    serie_id    INT NOT NULL,
    estado_id   INT NOT NULL,
    edicion_id  INT NOT NULL,
    material_id INT NOT NULL,
    user_create  INT NOT NULL DEFAULT 1,
    user_update  INT NULL,
    date_created TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    date_update  TIMESTAMP NULL DEFAULT NULL ON UPDATE CURRENT_TIMESTAMP,
    CONSTRAINT fk_moneda_pais     FOREIGN KEY (pais_id)     REFERENCES pais(id),
    CONSTRAINT fk_moneda_serie    FOREIGN KEY (serie_id)    REFERENCES serie_numismatica(id),
    CONSTRAINT fk_moneda_estado   FOREIGN KEY (estado_id)   REFERENCES estado_moneda(id),
    CONSTRAINT fk_moneda_edicion  FOREIGN KEY (edicion_id)  REFERENCES edicion_especial(id),
    CONSTRAINT fk_moneda_material FOREIGN KEY (material_id) REFERENCES material_moneda(id)
);

CREATE TABLE usuario (
    id            INT AUTO_INCREMENT PRIMARY KEY,
    username      VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(300) NOT NULL,
    email         VARCHAR(150),
    activo        TINYINT(1) DEFAULT 1,
    date_created  TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE error_log (
    id           INT AUTO_INCREMENT PRIMARY KEY,
    mensaje      TEXT NOT NULL,
    stack_trace  TEXT,
    ruta         VARCHAR(300),
    metodo       VARCHAR(20),
    date_created TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- SEMILLA
INSERT INTO pais (nombre) VALUES ('Perú'),('España'),('México'),('Canadá'),('EE. UU.');
INSERT INTO estado_moneda (nombre) VALUES ('Excelente'),('Muy Bueno'),('Bueno'),('Regular');
INSERT INTO edicion_especial (nombre) VALUES ('Regular'),('Limitada'),('Conmemorativa');
INSERT INTO material_moneda (nombre) VALUES ('Plata'),('Oro'),('Cobre'),('Níquel'),('Aleación');
INSERT INTO serie_numismatica (pais_id, nombre) VALUES
    (1,'Fauna y Flora del Perú'),(1,'Riqueza y Orgullo del Perú'),
    (2,'Patrimonio de España'),(3,'Cultura Mexicana');
-- usuario admin / Admin123* (hash generado al iniciar con npm run seed)

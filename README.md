# 🪙 Numismática — Node.js + Angular

## Estructura
```
numismatica/
├── Backend/   → Node.js + Express + Sequelize
├── Front/     → Angular 17+
└── Documentacion/Tablas.sql
```

---

## 1. BASE DE DATOS

Ejecuta `Documentacion/Tablas.sql` en MySQL Workbench o terminal:
```bash
mysql -u root < Documentacion/Tablas.sql
```

---

## 2. BACKEND

```bash
cd Backend
npm install
```

Edita `.env` si tu MySQL tiene contraseña:
```
DB_PASSWORD=tu_password
```

Genera el usuario admin (Admin123*):
```bash
npm run seed
```

Inicia el servidor:
```bash
npm run dev        # desarrollo con nodemon
npm start          # producción
```

Servidor en: **http://localhost:3000**

### Endpoints principales
| Método | URL | Auth |
|--------|-----|------|
| POST | /api/auth/login | ❌ público |
| GET/POST | /api/moneda | ✅ token |
| GET/PUT/DELETE | /api/moneda/:id | ✅ token |
| GET | /api/moneda/aux/paises | ✅ token |
| GET | /api/moneda/aux/series/:paisId | ✅ token |
| GET | /api/moneda/aux/estados | ✅ token |
| GET | /api/moneda/aux/ediciones | ✅ token |
| GET | /api/moneda/aux/materiales | ✅ token |
| GET | /api/errors | ✅ token |
| GET | /api/errors/trigger | ✅ genera error intencional |

---

## 3. FRONTEND

```bash
cd Front
npm install
ng serve
```

App en: **http://localhost:4200**

Credenciales por defecto: `admin / Admin123*`

---

## Postman — Login
```json
POST http://localhost:3000/api/auth/login
Body: { "username": "admin", "password": "Admin123*" }
```
Copia el `token` y úsalo como `Bearer Token` en las demás peticiones.

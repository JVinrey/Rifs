# 🎟️ RifaMaster — Sistema Moderno de Rifas y Sorteos Digitales

Plataforma web profesional para la gestión, venta y visualización de rifas en tiempo real, diseñada especialmente para organizadores independientes y causas solidarias.

---

## 🚀 Características Implementadas (v1.0)

### 👤 Experiencia del Comprador (Vista Pública Aislada)
- **URL Única y Aislada (`/r/[id]`):** Cada rifa tiene un enlace único. No existen enlaces hacia otras rifas ni accesos visibles al panel de administración.
- **Tablero 100% fiel a la hoja física:** Cuadrícula de 10 columnas por fila (1 al 10, 11 al 20, etc.) adaptada para celulares sin deformarse.
- **Números naturales:** Formato sin ceros adelante (`1`, `2`, `3`...).
- **Tachado en vivo:** Los números reservados/pagados se muestran tachados con línea gruesa roja (como en las cartillas físicas).
- **Selección interactiva táctil:** El usuario toca varios números libres y se iluminan en verde esmeralda con tilde de confirmación.
- **Botón flotante inteligente de WhatsApp:** Calcula el total en dólares en tiempo real y abre un chat con el organizador (`+593 96 963 5079`) con el mensaje pre-armado con la lista de números elegidos.
- **Afiche con foto del premio fusionada:** Muestra la imagen completa del premio sin recortes forzados y con bordes difuminados (`mask-image: radial-gradient`).

### 🛡️ Panel de Administración (`/admin`)
- **Login seguro:** Autenticación con JWT, contraseñas hasheadas en `bcrypt` y cookies protegidas.
- **CRUD completo de Rifas:**
  - Crear sorteos con cantidad de números configurable (100, 200, 300, 500, etc.).
  - Subir la foto del premio directo desde el celular/PC (almacenamiento local en `/uploads`) o por enlace web.
  - Editar nombre, premio, foto, precio, descripción y estado (Activa / Finalizada).
  - Eliminar rifas con confirmación de seguridad.
  - Botón **"📋 Copiar Link Único"** para compartir la rifa por redes.
- **Gestor de números en tiempo real:**
  - Asignar nombre, apellido, teléfono y estado (Reservado o Pagado) a cada número.
  - Búsqueda instantánea por nombre, teléfono o número.
  - Filtros por estado (Disponibles, Apartados, Confirmados).
  - Liberar números con un solo toque.

---

## 🔐 Credenciales del Administrador

Las credenciales están guardadas de forma segura en PostgreSQL (Supabase) en la tabla `Admin`.
- **Email:** `admin@rifa.com`
- **Contraseña inicial:** `admin123`
- **Definición de semilla:** [`prisma/seed.ts`](prisma/seed.ts)

---

## 🛠️ Stack Tecnológico

- **Frontend & Backend:** Next.js (App Router, Server-Side Rendering)
- **Base de Datos:** PostgreSQL en Supabase
- **ORM:** Prisma 6.19.3
- **Estilos:** Tailwind CSS (Dark Glassmorphism)
- **Auth:** `jose` (JWT) + `bcryptjs`

---

## 🔮 Funcionalidad Futura Planificada: Ruleta en Vivo de 3 Giros

La especificación completa del sorteo en vivo se encuentra detallada en [`docs/RULETA_SORTEO.md`](docs/RULETA_SORTEO.md).

### Resumen del flujo:
1. **Disparador:** El admin decide finalizar la rifa manualmente o el sistema detecta que el 100% de los números están vendidos.
2. **Ruleta animada en pantalla completa:**
   - **Giro 1 (Al agua 🌊):** Gira la ruleta, cae en un número y anuncia: *"¡Al Agua! Número eliminado"*.
   - **Giro 2 (Al agua 🌊):** Segundo giro de suspenso: *"¡Al Agua! Este número tampoco gana"*.
   - **Giro 3 (¡GANADOR DEFINITIVO! 🏆):** Tercer giro con confeti, música y revelación del número y nombre del comprador ganador.

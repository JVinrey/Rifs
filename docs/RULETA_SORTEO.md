# 🎰 Especificación Técnica: Ruleta en Vivo de 3 Giros (Sorteo Final)

Documento de diseño y requerimientos para la implementación futura del sistema de sorteo interactivo.

---

## 🎯 Objetivo
Proporcionar una experiencia visual, transparente y emocionante para realizar el sorteo final de la rifa, ya sea transmitido en vivo (Instagram Live, Facebook, TikTok) o proyectado para los participantes.

---

## ⚙️ Criterios de Activación

El sorteo se habilitará bajo dos condiciones:
1. **Activación manual:** El administrador presiona el botón **"🎰 Iniciar Sorteo en Vivo"** en el panel de administración en cualquier momento.
2. **Activación automática sugerida:** Cuando el sistema detecte que el 100% de los números de la rifa están en estado `PAGADO`.

---

## 🎲 Reglas de Negocio del Sorteo

1. **Universo de números elegibles:**
   - La ruleta debe sortear **únicamente entre los números PAGADOS** (para evitar que el premio caiga en un número libre o sin dueño).
   - Opcionalmente, un switch en el panel admin puede permitir sortear entre *Todos los números (1 al N)* si el reglamento de la rifa así lo estipula.

2. **Mecánica de los 3 Giros ("Dos al agua y el tercero ganador"):**
   - **Giro 1 (Al Agua):**
     - La ruleta gira con animación física de desaceleración y sonido de carraca.
     - Cae en un número X.
     - Sale una animación de agua/splash 🌊 con el mensaje: *"¡AL AGUA! Número #X ([Nombre Apellido]) - Suerte para la próxima"*.
     - El número X queda descartado para los siguientes giros.
   - **Giro 2 (Al Agua):**
     - Segundo giro con música de mayor tensión.
     - Cae en un número Y.
     - Mensaje: *"¡AL AGUA! Número #Y ([Nombre Apellido]) - Queda eliminado"*.
     - El número Y queda descartado.
   - **Giro 3 (¡EL GANADOR DEFINITIVO!):**
     - Giro final con sonido dramático de tambores y suspenso.
     - Frena en el número ganador Z.
     - Explosión de confeti en pantalla completa (`canvas-confetti`).
     - Cartel gigante dorado:
       > 🏆 **¡¡FELICITACIONES AL GANADOR!!**  
       > **Número Ganador:** `#Z`  
       > **Ganador:** `[Nombre y Apellido]`  
       > **Premio:** `[Nombre del Premio]`  
     - El resultado queda guardado en la base de datos con fecha, hora y datos del ganador para generar el certificado digital.

---

## 🧩 Componentes a Implementar

1. **Ruta Pública de Transmisión:** `/r/[id]/sorteo`
   - Vista en pantalla completa, libre de botones distractores, optimizada para transmisiones en vivo (OBS / móvil).
2. **Control del Admin:** Botón para iniciar cada giro paso a paso (`Girar 1`, `Girar 2`, `Girar Ganador`).
3. **Librerías recomendadas:**
   - Animación de ruleta: Canvas API o SVG interactivo con `framer-motion`.
   - Efectos de celebración: `canvas-confetti`.
   - Efectos de sonido (opcional con botón de silenciar): Web Audio API (carraca, splash de agua, fanfarria de victoria).

---

## 💾 Modelo de Datos Sugerido (Prisma)

```prisma
model Sorteo {
  id              String   @id @default(cuid())
  rifaId          String   @unique
  rifa            Rifa     @relation(fields: [rifaId], references: [id])
  numeroAlAgua1   Int
  numeroAlAgua2   Int
  numeroGanador   Int
  nombreGanador   String
  createdAt       DateTime @default(now())
}
```

# Pretemporada 2026 · Hindu

App de constancia diaria basada en el PDF **«PRETEMPORADA 2026 (9s) v7»**: calendario, entrenamiento del día, anotaciones, RPE, cargas de gimnasia, peso corporal y progreso.

## 1. Abrirla en la computadora

Abrí **`index.html`** con doble clic. No requiere instalación, servidor ni internet.

## 2. Subirla a GitHub

1. Creá un repositorio nuevo en GitHub (sin README ni `.gitignore`, la app ya los incluye).
2. Entrá a la carpeta `pretempo-2026` y ejecutá:
   ```bash
   git init
   git add .
   git commit -m "Pretemporada 2026 - Hindu"
   git remote add origin https://github.com/TU-USUARIO/TU-REPO.git
   git branch -M main
   git push -u origin main
   ```

## 3. Publicarla en Vercel

1. En [vercel.com/new](https://vercel.com/new) elegí **Import Project** y seleccioná el repositorio.
2. Vercel detecta el sitio estático automáticamente (`index.html` en la raíz, `framework: null`). No hay que configurar build ni variables.
3. Hacé clic en **Deploy**. La URL resultante funciona en cualquier dispositivo.

## 4. Instalarla en el celular (versión descargable)

La app es una **PWA**: se instala como una app más del teléfono y funciona sin conexión.

- **Android / Chrome**: abrí la URL de Vercel → menú ⋮ → **Instalar app** o **Agregar a pantalla de inicio**.
- **iPhone / Safari**: abrí la URL → botón Compartir → **Agregar a pantalla de inicio**.

Los datos se guardan en el dispositivo (`localStorage`); no se suben a ningún servidor. Para pasarlos a otro equipo usá **Ajustes → Exportar JSON** y después **Importar JSON**.

## Uso diario en el celular

- La app abre siempre en **Hoy** con lo que toca entrenar ese día y el **registro actualizado**: entrenamiento, cargas, peso corporal, anotaciones y los últimos días del plan con sus pendientes.
- El registro se **refresca automáticamente cada vez que volvés a la app** (incluso si cambió de día) y al abrirla se descarga la última versión del plan. Si hay una actualización, se instala y recarga sola.
- En el celular la navegación es una **barra inferior fija** con Hoy, Calendario, Progreso, El plan y Ajustes; los diálogos se abren como hoja desde abajo y los campos son táctiles (sin zoom involuntario en iOS).
- Para usar el plan histórico cuando la fecha real está fuera del período, fijá una fecha en **Ajustes → Fecha de referencia**. Si la dejás vacía, «Hoy» sigue la fecha real del dispositivo.

## 5. Qué incluye

- **Hoy**: entrenamiento del día con las indicaciones del PDF, marcado de completado, anotaciones rápidas y peso corporal.
- **Calendario**: dic 2025 / ene 2026 / feb 2026, coloreado por tipo de trabajo; clic en un día abre su ficha.
- **Ficha del día**: indicaciones según el puesto, opcionales, RPE (1–10), anotaciones, **cargas de los 6 ejercicios de gimnasia** y peso corporal. Guardado automático.
- **Progreso**: racha, cumplimiento general y semanal, mapa de constancia, distribución por tipo y evolución de cargas y peso corporal.
- **El plan**: tablas completas del PDF + calculadora de tiempos objetivo por % de intensidad.
- **Ajustes**: nombre, puesto (3/4 · Forwards · Pilares), fecha de referencia, respaldo JSON, CSV y borrado de datos.

## 6. Verificación de los datos

Todas las tablas se cotejaron contra el PDF página por página:

| Página | Contenido | Estado |
|---|---|---|
| 1 | Tipos de trabajo, pesas lun/mié/vie, semana tipo | OK |
| 2 | Fondo: km y ritmos por puesto y bloque | OK |
| 3 | Intervalos 300 m: reps, %, recuperación | OK |
| 4 | Fartlek (1–9, todos los puestos) | OK |
| 5 | Cuestas (sem. 6–9, 30 m, 90%, 10 reps) | OK |
| 6 | Velocidad sub-maximal (sem. 7–9) | OK |
| 7 | Resistencia a la velocidad (series por puesto) | OK |
| 8 | Ejercicios de pesas fijos | OK |
| 9 | Progresión de repeticiones + base | OK |
| 10 | Trabajo opcional por día | OK |
| 11–12 | Semana tipo (sem. 1–5 y 6–9) | OK |

Aclaraciones: el PDF tiene un typo en el ritmo de fondo de las semanas 4–6 (`4.30¨`), normalizado como `4'30''`; la numeración de los ejercicios del lunes (pág. 8) está corregida a 6 ejercicios. El tiempo total del fondo y los tiempos objetivo son cálculos derivados de las fórmulas del propio documento y están marcados como estimaciones. Fartlek y velocidad sub-maximal figuran en «El plan» porque el PDF no les asigna un día concreto en la semana tipo.

El plan cubre **08/12/2025 → 06/02/2026** (9 semanas, 61 días: la última semana termina el viernes 6/2). Si la fecha real está fuera del período, la app abre en el calendario; podés fijar otra fecha en **Ajustes → Fecha de referencia**.

El PDF original está incluido en `docs/` como fuente de referencia.

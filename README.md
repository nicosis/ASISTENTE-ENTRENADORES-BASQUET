# Pizarra · Asistente de entrenamiento de baloncesto

Aplicación para que entrenadores den el módulo de preparación física de un plan anual. El plan de referencia es `plan_anual_cadete_modelo_cantera.pdf` (Modelo de cantera Boyle · Macner · Moras). **Ante cualquier diferencia, manda el PDF.**

## Principios

1. **Google Sheets es la única fuente.** Si la lectura falla, la aplicación no muestra datos de respaldo.
2. **El catálogo se edita en Google Sheets.** El repositorio no guarda copias del catálogo ni lo importa: las pestañas `plan` y `ejercicios` se completan copiando las filas del libro master, y el historial de versiones de la hoja es su respaldo.
3. **La operación se escribe desde la aplicación.** La sincronización rechaza cualquier intento de escribir el catálogo.
4. **Sin contenido inventado.** Si falta una dosis, un bloque o un ejercicio, la aplicación lo informa; nunca rellena con otro contenido.

## Modelo de datos actual

Hay tres capas: la biblioteca de ejercicios, la **plantilla** del plan (reutilizable) y la **temporada** de cada equipo (lo que se vive). Todas las pestañas se leen **por nombre de columna** (con su fila de encabezado), así que el orden de las columnas en la hoja no importa.

### Biblioteca y plantilla (se editan en Google Sheets)

| Hoja | Contenido |
| --- | --- |
| `plan_templates` | Plantilla del plan anual (`id`, `name`, `age_category`, `total_weeks`): 42 semanas, categoría cadete. |
| `plan_phases` | Fases (mesociclos) de una plantilla: `id`, `plan_template_id`, `phase_order`, `type`, `name`, `week_start`, `week_end`, `objective`, `load` (intensidad 0-10), `level_0_pct`, `level_1_2_pct`, `level_3_4_pct` (% del bloque por niveles 0 · I-II · III-IV). Su `phase_order` es el número de mesociclo que usa `plan`; `0` marca la pretemporada y los recesos, que no tienen filas en `plan`. |
| `plan` | Ejercicios de cada sesión, copiados del master: `id`, `mesociclo`, `bloque` (Activa, Rápido, Fuerte, Juega), `seccion` (A o B), `categoria`, `numero_ejercicio`, `ejercicio_id`, `descripcion` (tip propio de la fila, opcional), `carga` (repeticiones) y `tiempo` (segundos). |
| `ejercicios` | Ficha de cada ejercicio, copiada del master: `ejercicio_id`, `nombre`, `tip_01`–`tip_03`, `progresion_facil` y `progresion_dificil`. |
| `plan_tests` | Pruebas del combine (S1, S21 y S42) de una plantilla: `id`, `plan_template_id`, `test_order`, `name`, `protocol`, `milestone_weeks`. |

```text
Plantilla → Fase (mesociclo) → Sección elegida (Carga A / Afinamiento B) → filas de `plan` → ficha de `ejercicios`
```

### Carga y Afinamiento (secciones A/B)

Las secciones ya no se alternan por semanas: **las dos conviven en todas las sesiones del mesociclo**. La sección A se muestra como **Carga** y la B como **Afinamiento** (`planSectionLabel` en `app/shared/planSection.ts`). La card de cada sesión del día tiene un botón para cada una, y el entrenador elige cuál hacer según los partidos del fin de semana o cómo ve al equipo.

Al abrir una de las dos, la elección se guarda en esa fila de `season_sessions` (columnas `section` y `plan_session_id`) y la card la muestra como «Elegida». Se puede cambiar abriendo la otra. Si una sección no tiene filas en `plan` para el mesociclo, su botón no aparece.

La vista de la semana, la de la sesión y la estructura anual muestran el mesociclo (`Mesociclo N`, con `mesocycleLabel`); la página de la sesión muestra además si es Carga o Afinamiento.

### Periodos de la temporada (CAD27)

| Fase | Semanas | `phase_order` | Tipo |
| --- | --- | --- | --- |
| Pretemporada (`CAD27-PT`) | S1-S6 | 0 | `training` |
| Mesociclo 1 (`CAD27-M1`) | S7-S18 | 1 | `training` |
| Navidad (`CAD27-NAVIDAD`) | S19-S20 | 0 | `holiday` |
| Mesociclo 2 (`CAD27-M2`) | S21-S31 | 2 | `training` |
| Semana Santa (`CAD27-SEMANA-SANTA`) | S32 | 0 | `holiday` |
| Mesociclo 3 (`CAD27-M3`) | S33-S42 | 3 | `training` |

Los tests siguen en la pestaña de evaluaciones (S1, S21 y S42); la S42 es una semana de entrenamiento.

### Mesociclos sin plan

Si una semana cae en un mesociclo que todavía no tiene filas en `plan`, la aplicación muestra «Plan pendiente de confirmar» en lugar de una sesión. Para cargar un mesociclo nuevo basta con agregar sus filas en `plan` (y sus ejercicios nuevos en `ejercicios`); no hace falta tocar código.

### Convenciones de IDs

| Entidad | Formato | Ejemplo | Origen |
| --- | --- | --- | --- |
| Plantilla | `CAD` + año del plan | `CAD27` | Hoja `plan_templates`. Las 42 semanas son un dato (`total_weeks`), no parte del ID. |
| Fase | `{macro}-M{N}`, `{macro}-PT` o el nombre del receso | `CAD27-M1`, `CAD27-NAVIDAD` | Hoja `plan_phases`. |
| Fila de plan | `M{NN}-{BLOQUE}-{sección}-{NNN}` | `M01-ACT-A-001` | Master. |
| Ficha de ejercicio | `EJ-{NNN}` | `EJ-001` | Master. |
| Sesión de plan | `{fase}-{sección}` | `CAD27-M1-A` | Derivado; es el `plan_session_id` de `season_sessions` (la sección elegida). |
| Sesión de temporada | `{temporada}-S{NNN}` | `TEM0001-S001` | Número de sesión en la temporada. |
| Test | `{macro}-T{NN}` | `CAD27-T01` | Orden del test. |

### Qué informa cada tabla de forma única

- `plan_phases` informa cuántas fases hay, su rango de semanas, tipo, objetivo y `load` (intensidad de la fase, 0-10; `0` en los recesos) y el reparto por niveles.
- `plan` es la única fuente de dosis: `carga` y `tiempo` de cada ejercicio en su bloque y sección.
- Las semanas de la temporada no copian el objetivo ni la carga: los leen de su fase (`plan_phase_id`).
- El progreso se guarda por sesión (`season_sessions.done_at`), no como contador por semana.
- El color lo decide el front (`app/shared/phaseColors.ts`).

### Temporada (la escribe la aplicación)

| Hoja | Contenido |
| --- | --- |
| `coaches` | Entrenadores, con rol `admin` o `coach`. |
| `teams` | Equipos, activos o archivados. |
| `players` | Jugadores. |
| `team_players` | Pertenencia de un jugador a un equipo, con fechas de alta y baja. |
| `seasons` | Temporada de un equipo: `id`, `team_id`, `plan_template_id`, `name`, `age_category`, `frequency`, `starts_at`, `context`, `status`. |
| `season_holidays` | Una fila por semana de vacaciones: `season_id`, `week_start` (lunes). |
| `season_weeks` | Una fila por semana de temporada, generada al crear la temporada: `id`, `season_id`, `week_number`, `week_start`, `week_end`, `plan_phase_id`, `status`. |
| `season_sessions` | Una fila por sesión de la temporada: `id`, `season_id`, `session_number`, `week_number`, `day`, `plan_phase_id`, `plan_session_id` (sesión de plan de la sección elegida; vacío hasta elegir), `done_at` (vacío si no se hizo), `section` (`A` Carga o `B` Afinamiento; vacío hasta elegir). Las filas anteriores a la columna `section` se leen como «sin elegir». |
| `weekly_reviews` | Observaciones de cada semana: `id`, `season_week_id`, `text`. |

Las filas actuales de la operación son de prueba. Las pestañas se conservan vacías (solo encabezados).

## Cómo se genera una sesión

1. Se toma la semana de la temporada y, a partir de ella, la fase y la sección (A o B).
2. Se muestran N sesiones (N = frecuencia de la temporada), una por día, todas con el mismo contenido.
3. La sesión agrupa las filas de `plan` de esa fase y sección por bloque (Activa, Rápido, Fuerte, Juega). Cada ejercicio muestra su `carga` y `tiempo`, el tip de la fila y la ficha de `ejercicios`.
4. Si la fase no tiene filas en `plan`, se informa que el plan está pendiente. Si una fila apunta a un ejercicio inexistente, se informa el ID.
5. En las semanas de vacaciones no hay sesiones.

En la pantalla de la semana, cada tarjeta muestra `SESIÓN N · DÍA M`. **N** es el número acumulado en toda la temporada: suma `frequency` por cada semana de entrenamiento anterior, y las semanas de vacaciones no suman (`getSeasonSessionOffset` en `app/shared/training.ts`). **M** es el orden dentro de la semana.

## Cómo se crea una temporada

El flujo completo, con las pestañas que toca cada paso, está en `odd/docs/flujo-creacion-temporada.pdf`. En resumen:

1. El formulario pide el inicio (`dd/mm/aaaa`, con calendario), la frecuencia, las vacaciones (solo cadete) y el contexto.
2. Al crear la temporada se cierran las activas del equipo, se crea una fila en `seasons` (y sus vacaciones en `season_holidays`), se generan las semanas en `season_weeks` (42 en cadete) y las sesiones en `season_sessions`.
3. La operación se sincroniza con `POST /api/sheets-sync`. El catálogo no se toca.

El contenido de cada sesión se calcula al abrirla, a partir de `plan`; `season_sessions` guarda el número, el día, la sección elegida (Carga o Afinamiento) y si se hizo.

## Google Sheets

La base es una hoja de cálculo de Google compartida con la cuenta de servicio configurada. El ID puede guardarse en el repositorio; las credenciales, no.

```env
GOOGLE_SPREADSHEET_ID=tu-spreadsheet-id
GOOGLE_SERVICE_ACCOUNT_EMAIL=tu-cuenta-de-servicio@tu-proyecto.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n...\n-----END PRIVATE KEY-----\n"
```

No subas `.env` ni la clave privada al repositorio.

- La lectura usa `GET /api/sheets-db`.
- La escritura operativa usa `POST /api/sheets-sync`. Solo escribe las hojas de operación; si el cuerpo trae `catalog` o `includeCatalog: true`, responde con error.
- El catálogo (`plan_templates`, `plan_phases`, `plan`, `ejercicios`, `plan_tests`) se edita a mano en la hoja. Para actualizar el plan, copiá las filas de las pestañas `plan` y `ejercicios` del master en las pestañas del mismo nombre, con la fila de encabezado. La aplicación las lee en la siguiente carga (o con **Actualizar**).

## Imágenes de ejercicios

Las imágenes están en construcción. Todas las vistas usan `public/images/exercises/imagen-base.jpg` con el aviso «Imágenes en construcción» (`app/shared/exerciseImages.ts`). Las imágenes anteriores siguen en el historial de git si hay que recuperarlas.

## Estructura del código

```text
app/
  components/      # Componentes de la interfaz
  composables/     # Estado y flujos de la pantalla (useCoachWorkspace, useTrainingPlan…)
  shared/          # Lógica de dominio compartida: catálogo, calendario de 42 semanas, sesiones
server/
  api/             # Endpoints: generación de sesión, lectura y sincronización de Sheets
  utils/           # Cliente de Google Sheets y rangos de hojas
odd/tasks/         # Documento de la funcionalidad y su registro
tests/             # Pruebas con node:test
```

## Ejecutar en local

Requiere una versión compatible de Node.js y npm.

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
node --test tests/*.test.mjs
```

## Endpoints

| Método | Ruta | Descripción |
| --- | --- | --- |
| `POST` | `/api/generate-training` | Genera una sesión según fase, semana y día. |
| `GET` | `/api/sheets-db` | Carga las hojas desde Google Sheets. Acepta `?refresh=1` para ignorar la caché breve. |
| `POST` | `/api/sheets-sync` | Escribe las hojas operativas. Requiere credenciales. |

## Pendiente

1. Definir el flujo inicial de uso: qué hace el entrenador al empezar y qué datos necesita cargar.
2. Definir una identidad autenticada y exigir autorización de administrador en el servidor antes de permitir escrituras.
3. Validar con el cuerpo técnico la metodología, los ejercicios, las pausas, las dosis y las reglas de progresión.
4. Decidir si el nivel formación/liga sigue existiendo; no aparece en el PDF.
5. Evitar que snapshots de distintos clientes se pisen.
6. Evaluar una base de datos transaccional para producción y generación de PDF.
7. Decidir si las semanas de vacaciones deben aparecer como semanas sin sesiones en la numeración de la temporada (hoy no suman).
8. Decidir si las semanas de descanso dentro de una fase de cadete deben mostrar una carga distinta de la fase. Antes mostraban 3; ahora muestran `load` de la fase.
9. Mostrar en la pantalla de equipos el acceso compartido (`team_coaches`). La pestaña existe y el tipo está en el código; falta la interfaz.
10. El chequeo de tipos (`nuxi typecheck`) no corre en este entorno porque requiere instalar `golar`. Los cambios de esta sesión se validaron con las pruebas y lectura de código.
11. Cargar en `plan` los ejercicios de la pretemporada cuando estén confirmados (los mesociclos 1 a 3 ya están).

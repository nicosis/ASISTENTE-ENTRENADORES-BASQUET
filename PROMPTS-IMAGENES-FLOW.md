# Prompts de imágenes para Flow

Dos imágenes por ejercicio (posición **inicial** y **final**) para los 145 ejercicios de la pestaña `ejercicios` (290 imágenes). Estilo: ilustración a lápiz de color sobre papel, el mismo personaje en todas.

## Cómo usarlo

1. **Referencia.** Genera la imagen de [Referencia de estilo](#referencia-de-estilo) hasta que el personaje te convenza.
2. **Hoja de personaje.** Con esa imagen como referencia, genera la [Hoja de personaje](#hoja-de-personaje) (frente, perfil y espalda). Guárdala como ingrediente, por ejemplo `@jugador`. Es la referencia de todas las demás imágenes.
3. **Tanda 1: imágenes iniciales.** Para cada ejercicio, hoja de personaje como referencia + prompt «Inicial». La misma referencia sirve para toda la tanda.
4. **Tanda 2: imágenes finales.** Para cada ejercicio, dos referencias: la hoja de personaje **y la imagen inicial de ese mismo ejercicio** + prompt «Final». Así el par mantiene cámara, objetos y encuadre. No uses la inicial de otro ejercicio.
5. **Nombra los archivos por ID** para poder enlazarlos desde la app sin tocar datos: `EJ-001-inicial.webp` y `EJ-001-final.webp`. Trabaja por bloques (Activa, Rápido, Fuerte, Juega) y compara las imágenes juntas para detectar si el estilo se desvía.
6. Formato cuadrado 1:1. Exporta a WebP de unos 800 px (40-80 KB por imagen).

Los prompts están en inglés porque Flow los interpreta mejor; el nombre del ejercicio queda en español para buscarlo. Los ejercicios marcados «sin uso en `plan`» todavía no aparecen en ninguna sesión: se pueden dejar para el final.

## Referencia de estilo

```text
Hand-drawn colored pencil illustration: visible pencil strokes and light cross-hatching, soft sketchy dark navy outlines, warm off-white paper background with a subtle paper texture. A 15-year-old basketball player with an athletic build and short dark hair, wearing an orange sleeveless jersey with navy trim and no number or logo, navy blue shorts with orange side stripes, white socks and white basketball shoes. Natural proportions, gentle shading built from pencil hatching, no gradients or digital effects. A soft sketched oval shadow under the body, no floor lines. Full body visible and centered, standing relaxed in a neutral athletic stance, three-quarter side view. No text, no logos, no watermark. Square 1:1.
```

## Hoja de personaje

Con la imagen de referencia cargada:

```text
Character turnaround sheet of the same character from the reference image, in the same hand-drawn colored pencil style. Three full-body views side by side at the same scale, evenly spaced, all standing in a neutral relaxed pose with arms slightly away from the body: front view on the left, right side profile in the middle, back view on the right. Identical face, short dark hair, athletic build, orange sleeveless jersey with navy trim and no number or logo, navy blue shorts with orange side stripes, white socks and white basketball shoes in all three views. Visible pencil strokes and light cross-hatching, soft sketchy dark navy outlines, no gradients or digital effects. Warm off-white paper background with a subtle paper texture, a soft sketched oval shadow under each figure. No text, no labels, no logos. Wide 16:9.
```

## Imagen de ejercicio en preparación

Placeholder que muestra la app mientras un ejercicio no tiene imágenes. Con la hoja de personaje como referencia. Se guarda como `public/images/exercises/imagen-base.webp`.

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. He stands relaxed on a dark navy exercise mat, holding a small basketball coach's tactics clipboard under one arm, with an orange basketball resting at his feet. With his free hand he gives a friendly "coming soon" gesture, palm open, with a calm, welcoming expression. Full body visible and centered, three-quarter front view, soft sketched oval shadow under the figure, plenty of empty space around him. Warm off-white paper background, no text, no letters, no numbers, no logos, no watermark. Square 1:1.
```

Si Flow dibuja texto en la pizarra, añade: `The clipboard shows only simple X and O marks and arrows.`

### Objetos (siempre descritos igual)

| Objeto | Descripción en los prompts |
| --- | --- |
| Esterilla | a dark navy exercise mat |
| Balón de baloncesto | an orange basketball |
| Balón medicinal | a dark blue medicine ball |
| Cajón | a light wooden plyo box |
| Pared | a plain light wall on one side |
| Conos | small orange cones |
| Banda elástica | a red resistance band |
| Toalla | a white towel |
| Banco | a simple gray gym bench |
| Mancuerna | a dark gray dumbbell |
| Escalera de agilidad | a flat yellow agility ladder |

### Revisar antes de generar

Prompts escritos con una suposición sobre el movimiento; conviene confirmarlos con el cuerpo técnico.

- **EJ-002, EJ-003, EJ-025, EJ-035, EJ-037:** posición final interpretada a partir de los tips.
- **EJ-041, EJ-047:** secuencias de varios movimientos reducidas a dos fotogramas.
- **EJ-062, EJ-074, EJ-076, EJ-077, EJ-097, EJ-101 a EJ-112, EJ-137 a EJ-139, EJ-142:** ejercicios de pareja o 1x1 dibujados con un solo jugador.
- **EJ-069, EJ-070:** pases de pecho con balón medicinal; cambiar a balón de baloncesto si corresponde.
- **EJ-087 (nórdico):** talones bajo el banco en lugar de un compañero que sujeta.
- **EJ-088 (Copenhague):** versión corta, con la rodilla sobre el banco.
- **EJ-102, EJ-108:** necesitan aro o tablero y no lo muestran.
- **Casi iguales:** EJ-052 y EJ-068; EJ-104 y EJ-105; EJ-126 y EJ-139.

## Ejercicios

### EJ-001 · ROTACIONES RODILLAS 90/90

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Sitting upright on a dark navy exercise mat in a 90/90 position: right leg in front with shin across the body, left leg out to the side with shin pointing back, both knees bent 90 degrees, hands resting on knees, gaze forward. Three-quarter front view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Sitting upright on a dark navy exercise mat after rotating from the hips: both knees lowered together to the left, now left leg in front and right leg behind, knees at 90 degrees, back straight, gaze forward. Three-quarter front view. Warm off-white paper background, no text, square 1:1.
```

### EJ-002 · 90/90 LEVANTANDO CADERA DEL SUELO

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Sitting upright on a dark navy exercise mat in a 90/90 position: right leg in front, left leg to the side behind, both knees bent 90 degrees, chest tall, arms relaxed forward, gaze forward. Three-quarter front view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Hips pushed up off a dark navy exercise mat into tall kneeling, weight on the right shin and left knee, both knees at 90 degrees, glutes squeezed, torso vertical, chest tall, arms relaxed, gaze forward. Three-quarter front view. Warm off-white paper background, no text, square 1:1.
```

### EJ-003 · 90/90 UNILATERAL RODILLA-TALONES

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Sitting tall on a dark navy exercise mat, knees bent and pointing up, heels together on the mat in front, arms reaching forward without touching the floor, back straight, gaze forward. Three-quarter front view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Sitting tall on a dark navy exercise mat, heels together and still, right knee lowered out to the side to touch the mat, left knee still pointing up, arms forward, back upright, gaze forward. Three-quarter front view. Warm off-white paper background, no text, square 1:1.
```

### EJ-004 · FLEX/EXT DE RODILLA DESDE TUMBADO

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the back on a dark navy exercise mat, lower back pressed to the mat, left leg straight on the mat, right hip bent 90 degrees with both hands holding behind the right thigh, right knee bent 90 degrees. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the back on a dark navy exercise mat, lower back pressed to the mat, left leg straight on the mat, hands holding behind the right thigh, right knee straightened so the leg points to the ceiling. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-005 · GATO/VACA

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. On hands and knees on a dark navy exercise mat, hands under shoulders, knees under hips, spine rounded up toward the ceiling, head dropped between the arms, gaze toward the knees. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. On hands and knees on a dark navy exercise mat, hands under shoulders, knees under hips, spine gently arched with belly lowered, chest forward, head lifted slightly, gaze ahead and down. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-006 · ELEVACIÓN BRAZO-PIERNA EN CUADRUPEDIA

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. On hands and knees on a dark navy exercise mat, hands under shoulders, knees under hips, back flat like a table, neck neutral, gaze at the floor. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. On a dark navy exercise mat supported on the left hand and right knee, right arm reaching straight forward and left leg straight back, both at hip height, back flat like a table, gaze at the floor. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-007 · ELEVACIÓN BRAZO-PIERNA SIN APOYAR RODILLAS

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. On a dark navy exercise mat on hands and toes, hands under shoulders, knees bent 90 degrees and hovering just above the mat, back flat, neck neutral, gaze at the floor. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. On a dark navy exercise mat supported on the left hand and right toes, right knee hovering just above the mat, right arm reaching straight forward and left leg straight back, back flat, gaze at the floor. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-008 · ROTACIONES TORÁCICAS

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. On hands and knees on a dark navy exercise mat, left hand under shoulder, right hand behind the head, right elbow pointing down toward the left wrist, hips square and still, gaze at the floor. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. On hands and knees on a dark navy exercise mat, left hand pushing the floor, right hand behind the head, upper back rotated so the right elbow points to the ceiling, hips still, gaze following the elbow. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-009 · ROTACIONES TORÁCICAS CON BRAZO ESTIRADO

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. On hands and knees on a dark navy exercise mat, left hand under shoulder pushing the floor, right arm straight and pointing down beside the left hand, hips square and still, gaze at the right hand. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. On hands and knees on a dark navy exercise mat, left hand pushing the floor, upper back rotated open, right arm straight and pointing to the ceiling, hips still, gaze at the right hand. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-010 · SECUENCIA DE ZANCADA (FLOW)

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Long forward lunge on a dark navy exercise mat, right foot forward with knee over ankle, left leg straight back on the toes, left hand on the mat, right elbow reaching down toward the right ankle, gaze down. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Long forward lunge on a dark navy exercise mat, right foot forward, left leg straight back on the toes, left hand on the mat, chest rotated open to the right, right arm straight to the ceiling, gaze at the right hand. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-011 · CUADRUPEDIA ROCKING APOYO ANTEBRAZOS

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. On forearms and knees on a dark navy exercise mat, elbows under shoulders, knees under hips, back flat, neck neutral, gaze at the floor. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. On forearms and knees on a dark navy exercise mat, forearms still in place, hips pushed back toward the heels, back still flat and not rounded, neck neutral, gaze at the floor. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-012 · PUENTE DE GLÚTEOS APOYANDO PLANTA

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the back on a dark navy exercise mat, knees bent, feet flat and hip-width apart, arms straight on the mat beside the body, lower back neutral, gaze at the ceiling. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. On the back on a dark navy exercise mat, feet flat, arms on the mat, hips lifted with glutes squeezed so shoulders, hips and knees form a straight line, lower back not arched, gaze at the ceiling. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-013 · PUENTE DE GLÚTEOS APOYANDO TALONES

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the back on a dark navy exercise mat, knees bent, only the heels on the mat with toes pulled up toward the shins, arms straight on the mat beside the body, gaze at the ceiling. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. On the back on a dark navy exercise mat, resting on the heels with toes pulled up, arms on the mat, hips lifted with glutes squeezed so shoulders, hips and knees form a straight line, gaze at the ceiling. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-014 · PUENTE DE GLÚTEOS ALARGANDO CON TALONES

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Glute bridge on a dark navy exercise mat, heels on the mat close to the glutes with toes pulled up, hips lifted high in line with shoulders and knees, arms on the mat, gaze at the ceiling. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Glute bridge on a dark navy exercise mat, heels walked far away from the glutes with toes pulled up, knees only slightly bent, hips still held high, arms on the mat, gaze at the ceiling. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-015 · RODILLA PECHO ALTERNO DE PIE

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall with feet hip-width apart, arms relaxed at the sides, torso upright, shoulders relaxed, weight on both feet, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall on the left forefoot with heel lifted, right knee pulled up to the chest, both hands hugging the right shin, torso upright, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-016 · MARCHA A (RODILLA ARRIBA + PUNTILLAS)

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall with feet together, arms bent 90 degrees at the sides, torso upright, weight on the balls of the feet, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall on the left forefoot with heel high, right knee raised to hip height, right foot flexed with toes up, left arm forward and right arm back, both bent 90 degrees, torso upright, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-017 · SKIPPING A

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Skipping in place with the left forefoot in short contact with the floor, right knee driven up to hip height with foot flexed, left arm forward and right arm back bent 90 degrees, torso upright, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Skipping in place with the right forefoot in short contact with the floor, left knee driven up to hip height with foot flexed, right arm forward and left arm back bent 90 degrees, torso upright, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-018 · CAMINAR DE PUNTILLAS ADELANTE/ATRÁS

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Walking on the toes with heels lifted very high, right foot one short step ahead of the left, body straight and tall, arms swinging naturally, left arm forward, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Walking on the toes with heels lifted very high, left foot one short step ahead of the right, body straight and tall, arms swinging naturally, right arm forward, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-019 · EXTENSIONES TOBILLO EN PARED

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. A plain light wall on one side. Both hands on the wall at shoulder height, arms straight, body leaning forward in a straight line from head to heels, feet flat on the floor, gaze at the wall. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. A plain light wall on one side. Both hands on the wall at shoulder height, body leaning forward in a straight line, risen as high as possible onto the balls of both feet, heels high, gaze at the wall. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-020 · EXTENSIONES TOBILLO PARED SUBIENDO RODILLA CONTRARIA PECHO

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. A plain light wall on one side. Both hands on the wall at shoulder height, body leaning forward in a straight line, both feet flat on the floor, torso straight, gaze at the wall. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. A plain light wall on one side. Both hands on the wall, body leaning forward, risen high on the left forefoot, right knee driven up toward the chest with foot flexed, torso straight, gaze at the wall. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-021 · POGOS SUAVES EN EL SITIO

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Bouncing in place, landing on the balls of both feet with heels just off the floor, knees almost straight, ankles stiff, arms bent at the sides, torso upright, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Bouncing in place, airborne a few centimeters above the floor, feet together with toes pointing slightly down, knees almost straight, arms bent at the sides, torso upright, gaze forward, small motion lines. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-022 · POGOS ADELANTE/ATRÁS

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Small hops forward and back, landing on the balls of both feet with heels just off the floor, knees almost straight, arms bent at the sides, torso upright, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Small hops forward and back, airborne a few centimeters off the floor while moving forward, feet together, knees almost straight, arms bent at the sides, torso upright, gaze forward, small motion lines. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-023 · POGOS LATERALES

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Small sideways hops, landing on the balls of both feet with feet together, knees almost straight, arms bent at the sides, torso upright, gaze forward. Front view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Small sideways hops, airborne a few centimeters off the floor while moving to the right, feet together, knees almost straight, arms bent at the sides, torso upright, gaze forward, small motion lines. Front view. Warm off-white paper background, no text, square 1:1.
```

### EJ-024 · LIMPIAPARABRISAS DE CADERA (SENTADO)

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Sitting on a dark navy exercise mat, hands on the mat behind the hips, knees bent and pointing up, feet flat and wider than the hips, chest tall, gaze forward. Front view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Sitting on a dark navy exercise mat, hands on the mat behind the hips, feet flat and wide, both knees dropped together to the right toward the mat, chest tall, gaze forward. Front view. Warm off-white paper background, no text, square 1:1.
```

### EJ-025 · LIMPIAPARABRISAS DE CADERA LEVANTANDO LA CADERA

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Sitting on a dark navy exercise mat, hands on the mat behind the hips, knees bent and pointing up, feet flat and wider than the hips, chest tall, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. On a dark navy exercise mat, hands on the mat behind, feet flat and wide, both knees dropped to the right, hips pushed up off the mat, weight on hands and feet, chest tall, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-026 · APERTURA DE CADERA CAMINANDO (RODILLA AFUERA)

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall on the left foot, right knee lifted in front to hip height, hands on the hips, torso straight, gaze forward. Front view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall on the left foot, right knee lifted to hip height and opened out to the side with the hip rotated outward, hands on the hips, torso straight, gaze forward. Front view. Warm off-white paper background, no text, square 1:1.
```

### EJ-027 · ISQUIOS ACTIVOS TUMBADO CON TOALLA

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the back on a dark navy exercise mat, left leg straight on the mat, a white towel looped around the right foot, both hands holding its ends, right leg straight and slightly raised, gaze at the ceiling. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the back on a dark navy exercise mat, left leg straight and pressed to the mat, both hands pulling a white towel looped around the right foot, right leg straight and raised nearly vertical, gaze at the ceiling. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-028 · ISQUIOS ACTIVOS TUMBADO SIN TOALLA

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the back on a dark navy exercise mat, both legs straight on the mat, arms on the mat beside the body, head resting, gaze at the ceiling. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the back on a dark navy exercise mat, left leg straight and pressed to the mat, right leg straight and raised to about 70 degrees on its own, arms on the mat, gaze at the ceiling. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-029 · SOLDADITO: PATADA DE ISQUIO CAMINANDO

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall mid-walk, weight on the left foot, left arm straight forward at shoulder height, right arm relaxed back, torso upright, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing on the left forefoot with heel lifted, right leg kicked up straight to hip height, left hand reaching toward the right toes, right arm back, torso upright, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-030 · PERRO BOCA ABAJO + COBRA

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Downward dog on a dark navy exercise mat, hands pushing the mat, arms straight, hips high, body in an inverted V, legs straight, heels reaching toward the mat, head between the arms, gaze at the feet. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Cobra on a dark navy exercise mat, hips and legs on the mat, hands under the shoulders pushing the mat, arms straight, chest lifted and open, shoulders down, gaze slightly up. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-031 · PERRO BOCA ABAJO + COBRA CON PAUSA 2"

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Holding downward dog on a dark navy exercise mat, elbows straight, hands pushing the mat, hips high in an inverted V, shoulders away from the ears, legs straight, heels toward the mat, gaze at the feet. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Holding cobra on a dark navy exercise mat, hips and legs on the mat, hands pushing the mat, arms straight, chest open, shoulders down away from the ears, gaze slightly up. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-032 · GUSANO (INCHWORM)

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing forward bend on a dark navy exercise mat, legs as straight as possible, hips high, both palms on the mat just in front of the feet, head relaxed down, gaze at the mat. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. High plank on a dark navy exercise mat after walking the hands forward, hands under the shoulders, arms straight, body in a straight line from head to heels, weight on hands and toes, gaze at the mat. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-033 · DEAD BUG BRAZOS

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the back on a dark navy exercise mat, lower back pressed to the mat, hips and knees bent 90 degrees with shins parallel to the floor, both arms straight up to the ceiling, gaze up. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the back on a dark navy exercise mat, lower back pressed to the mat, knees held at 90 degrees, right arm lowered straight overhead just above the mat, left arm still pointing up, gaze up. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-034 · DEAD BUG BRAZO Y PIERNA

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the back on a dark navy exercise mat, lower back pressed to the mat, hips and knees bent 90 degrees with shins parallel to the floor, both arms straight up to the ceiling, gaze up. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. On the back on a dark navy exercise mat, lower back pressed down, right arm stretched overhead and left leg stretched straight, both hovering just above the mat, left arm up, right knee at 90 degrees, gaze up. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-035 · DEAD BUG CON BALÓN

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. On the back on a dark navy exercise mat, lower back pressed down, hips and knees bent 90 degrees, arms straight and angled forward, hands pressing an orange basketball against the knees, gaze up. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. On the back on a dark navy exercise mat, lower back pressed down, left hand pressing an orange basketball against the right knee, right arm stretched overhead and left leg stretched straight, both hovering above the mat. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-036 · APERTURA DE LIBRO TUMBADO DE LADO

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the left side on a dark navy exercise mat, head resting, hips and knees bent 90 degrees and stacked together, both arms straight forward at shoulder height with palms together, gaze at the hands. Three-quarter overhead view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the left side on a dark navy exercise mat, knees together and still, chest rotated open to the ceiling, right arm opened to the other side with the hand toward the mat, gaze following the right hand. Three-quarter overhead view. Warm off-white paper background, no text, square 1:1.
```

### EJ-037 · APERTURA DE LIBRO CON BRAZO ESTIRADO

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the left side on a dark navy exercise mat, head resting, hips and knees bent 90 degrees and stacked together, both arms straight forward at shoulder height with palms together, gaze at the hands. Three-quarter overhead view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the left side on a dark navy exercise mat, knees together, chest rotating open, right arm straight and sweeping in a wide arc above the head toward the other side, gaze at the right hand. Three-quarter overhead view. Warm off-white paper background, no text, square 1:1.
```

### EJ-038 · ROTACIÓN TORÁCICA EN ZANCADA

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Long forward lunge on a dark navy exercise mat, right foot forward with knee over ankle, left knee resting on the mat, both hands on the mat inside the right foot, back flat, gaze down. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Long forward lunge on a dark navy exercise mat, right foot forward, left knee on the mat, left hand on the mat beside the right foot, chest rotated right, right arm straight to the sky, gaze at the right hand. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-039 · ZANCADA ATRÁS CON BRAZOS ARRIBA

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall with feet hip-width apart, arms relaxed at the sides, torso upright, weight on both feet, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Reverse lunge with the left leg stepped back, left knee just above the floor, right knee bent 90 degrees over the right ankle, torso upright, both arms stretched straight overhead, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-040 · ZANCADA ATRÁS + ROTACIÓN DE TRONCO

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall with feet hip-width apart, arms bent with hands together in front of the chest, torso upright, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Reverse lunge with the left leg stepped back, left knee just above the floor, right knee over the right foot, torso tall and rotated toward the right leg, hands together at the chest, gaze over the right shoulder. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-041 · ZANCADA LATERAL + ZANCADA ATRÁS

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Side lunge to the right, hips sitting back, right knee bent over the right foot, left leg straight, both feet flat and pointing forward, chest tall, hands together at the chest, gaze forward. Three-quarter front view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Reverse lunge with the left leg stepped back, left knee just above the floor, right knee bent 90 degrees over the right ankle, chest tall, hands together at the chest, gaze forward. Three-quarter front view. Warm off-white paper background, no text, square 1:1.
```

### EJ-042 · PUENTE DE GLÚTEOS CON PAUSA 2"

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the back on a dark navy exercise mat, knees bent, feet flat and hip-width apart with heels close to the glutes, arms straight on the mat beside the body, gaze at the ceiling. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. On the back on a dark navy exercise mat, heels close to the glutes, arms on the mat, hips held high with glutes squeezed, shoulders, hips and knees in a straight line, lower back not arched. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-043 · Puente de glúteos a 1 pierna

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the back on a dark navy exercise mat, right knee bent with the right foot flat, left leg straight and raised in line with the right thigh, arms on the mat beside the body, gaze at the ceiling. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. On the back on a dark navy exercise mat, pushing through the right heel, hips lifted and level, shoulders, hips and right knee in a straight line, left leg straight in line with the torso, arms on the mat. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-044 · PUENTE DE GLÚTEOS A 1 PIERNA CON PAUSA 2"

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the back on a dark navy exercise mat, right knee bent with the right foot flat, left leg straight and raised in line with the right thigh, arms on the mat beside the body, gaze at the ceiling. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Holding a single-leg bridge on a dark navy exercise mat, right foot flat, hips lifted high and level, shoulders, hips and right knee in a straight line, left leg straight in line with the torso, arms on the mat. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-045 · COMBA IMAGINARIA

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Jumping an imaginary rope, landing on the balls of both feet with knees slightly bent, elbows close to the sides, forearms forward, wrists turned out as if holding rope handles, torso upright, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Jumping an imaginary rope, airborne a few centimeters off the floor with feet together, toes pointing down, elbows close to the sides, wrists circling, torso upright, gaze forward, small motion lines. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-046 · COMBA IMAGINARIA ALTERNANDO PIES

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Jumping an imaginary rope running in place, landing on the left forefoot, right foot lifted just off the floor, elbows close to the sides, wrists circling, torso upright, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Jumping an imaginary rope running in place, landing on the right forefoot, left foot lifted just off the floor, elbows close to the sides, wrists circling, torso upright, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-047 · POGOS EN CRUZ

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Small hops in a cross pattern, landing in the center on the balls of both feet, feet together, knees almost straight, arms bent at the sides, torso upright, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Small hops in a cross pattern, airborne a few centimeters off the floor while moving to the right, feet together, knees almost straight, arms bent at the sides, gaze forward, small motion lines. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-048 · MARCHA DE TALONES Y PUNTILLAS

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Walking on the toes with heels lifted very high, right foot one step ahead, body straight and tall, arms swinging naturally, left arm forward, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Walking on the heels with toes lifted high off the floor, right foot one step ahead, body straight and tall, arms swinging naturally, left arm forward, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-049 · SKIPPING BAJO

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Low skipping in place, short contact on the left forefoot, right knee lifted slightly with the foot just above ankle height, arms bent and swinging, left arm forward, torso upright, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Low skipping in place, short contact on the right forefoot, left knee lifted slightly with the foot just above ankle height, arms bent and swinging, right arm forward, torso upright, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-050 · SKIPPING A CON BRAZOS

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Skipping in place, right knee driven up to hip height with the thigh parallel to the floor and ankle flexed, left foot touching down on its toes, left arm bent 90 degrees forward, right arm bent 90 degrees back, torso tall, eyes forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Skipping in place, left knee driven up to hip height with the thigh parallel to the floor and ankle flexed, right foot touching down on its toes, right arm bent 90 degrees forward, left arm bent 90 degrees back, torso tall, eyes forward. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-051 · SNAP DOWN (CAER A POSICIÓN ATLÉTICA)

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall on the balls of both feet with heels raised, feet hip-width, both arms stretched straight overhead, torso upright, eyes forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Landed in an athletic stance on both flat feet, feet hip-width, hips pushed back, knees bent about 60 degrees over the toes, flat back leaning slightly forward, arms swung back beside the hips, eyes forward, holding still. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-052 · SNAP DOWN + SALTO VERTICAL

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Landed in an athletic stance on both flat feet, feet hip-width, hips pushed back, knees bent about 60 degrees over the toes, flat back leaning slightly forward, arms swung back beside the hips, eyes forward, holding still. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Airborne in a vertical jump, body fully extended from ankles to fingertips, both arms reaching straight overhead, toes pointed down, eyes forward, small motion lines under the feet. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-053 · SNAP DOWN + SALTO CON GIRO 90°

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Facing the camera in an athletic stance on both flat feet, feet hip-width, hips back, knees bent over the toes, chest up, arms swung back beside the hips, eyes forward. Front view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Landed still in an athletic stance after a 90-degree turn in the air, whole body now in profile facing the right edge of the image, feet hip-width, knees and hips bent, arms forward for balance, eyes looking to the right. Front view. Warm off-white paper background, no text, square 1:1.
```

### EJ-054 · Salto al cajón con parada

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Quarter squat facing a light wooden plyo box about knee height, feet hip-width, hips back, chest up, both arms swung straight back behind the hips, eyes on the top of the box. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Landed softly on top of a light wooden plyo box in a half squat, both feet flat and fully on the box, knees over the toes, hips back, arms forward at shoulder height, eyes forward, holding still. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-055 · Saltos horizontales encadenados

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Loaded for a broad jump, feet hip-width, hips pushed back, knees bent about 70 degrees, flat back leaning forward, both arms swung straight back behind the hips, eyes forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Airborne mid broad jump traveling forward, body extended diagonally, knees starting to come forward for the landing, both arms swung forward to shoulder height, eyes forward, small motion lines behind the body. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-056 · Salto reactivo desde el cajón (depth jump)

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall on the edge of a light wooden plyo box about knee height, right foot stepping forward off the edge into the air, left foot on the box, arms relaxed at the sides, eyes forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Rebounding just in front of a light wooden plyo box, airborne in a vertical jump, body fully extended, both arms reaching straight overhead, toes pointed down, eyes forward, small motion lines under the feet. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-057 · Lanzamiento al suelo (slam)

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall on the balls of both feet, feet shoulder-width, holding a dark blue medicine ball with both hands straight overhead, arms fully extended, ribs down, eyes up toward the ball. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Follow-through after slamming a dark blue medicine ball into the floor just in front of the feet, half squat with hips back, flat back hinged forward, both arms extended down toward the ball, eyes on the ball. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-058 · Lanzamiento rotacional a la pared

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing side-on to a plain light wall on one side, left shoulder toward the wall, feet wider than shoulders, knees soft, hips and shoulders rotated away to the right, dark blue medicine ball in both hands at navel height by the right hip, eyes on the wall. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Release toward a plain light wall on one side, hips and chest rotated to face the wall, right heel lifted and pivoted on the ball of the foot, both arms extended toward the wall at navel height, dark blue medicine ball just leaving the hands. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-059 · Saltos alternos (bounding)

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Airborne mid bound, right leg extended behind after a long push-off, left knee driven high forward with the thigh parallel to the floor, right arm swung forward bent, left arm back, torso tall, eyes forward, small motion lines behind the body. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Landing on the left foot under the hips, left knee slightly bent, right knee driving forward and up, left arm swung forward bent, right arm back, torso tall leaning slightly forward, eyes forward. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-060 · Salidas de 10 m

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Low two-point sprint start beside small orange cones, left foot forward and right foot back, knees bent, flat torso leaning forward about 45 degrees, right arm forward and left arm back, weight on the front foot, eyes on the floor ahead. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. First acceleration step past small orange cones, body leaning forward about 45 degrees in a straight line from the left ankle through hip to head, left leg extended pushing back, right knee driving forward, arms pumping bent 90 degrees, small motion lines. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-061 · Salida en caída + sprint

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall with feet together, whole body straight as a plank and tilting forward from the ankles, heels just lifting, arms relaxed at the sides, eyes forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Explosive first sprint step after the forward fall, body leaning forward about 45 degrees in a straight line, right knee driven forward, left leg extended pushing back, arms pumping hard bent 90 degrees, eyes forward, small motion lines. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-062 · Sprints de contraataque (3 carriles)

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Sprinting forward mid-stride, torso upright, head turned to look back over the left shoulder, both hands raised in front of the chest with open palms ready to catch, small motion lines behind the body. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Sprinting forward mid-stride, both arms extended forward at chest height pushing an orange basketball ahead in a two-handed pass, thumbs pointing down, torso slightly forward, eyes forward, small motion lines behind the body. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-063 · 5-10-5 (pro agility)

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Athletic stance straddling a line marked by small orange cones, feet wider than shoulders, knees and hips bent, torso slightly forward, arms ready in front, eyes forward. Front view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Low change of direction beside small orange cones, wide lunge to the right with the right foot planted and knee over the toes, hips dropped low, right hand touching the floor beside the right foot, left arm back, head turning to look left. Front view. Warm off-white paper background, no text, square 1:1.
```

### EJ-064 · Escalera de agilidad (In-In-Out-Out · Scissors)

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing in a flat yellow agility ladder on the floor, both feet inside one square on the balls of the feet, knees slightly bent, torso tall leaning slightly forward, arms bent 90 degrees, eyes forward. Front view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Both feet landing outside a flat yellow agility ladder on the floor, one on each side of the same square, on the balls of the feet, knees slightly bent, arms bent 90 degrees swinging, torso tall, eyes forward. Front view. Warm off-white paper background, no text, square 1:1.
```

### EJ-065 · Ritmo de juego 15"/15"

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Driving forward fast in a low dribble, right hand pushing an orange basketball at hip height, left forearm up protecting, torso leaning forward, eyes up and forward, small motion lines behind the body. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Braking to a stop holding an orange basketball with both hands at the chest, feet wider than shoulders, hips low, knees bent over the toes, torso upright, weight centered, eyes forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-066 · Salto vertical con contramovimiento

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Bottom of a quick countermovement, half squat with feet hip-width, knees bent about 90 degrees over the toes, hips back, flat back leaning forward, both arms swung straight back behind the hips, eyes forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Airborne in a vertical jump, body fully extended from ankles to fingertips, both arms reaching straight overhead, toes pointed down, eyes forward, small motion lines under the feet. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-067 · Pogos (saltos de tobillo)

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Brief ground contact on the balls of both feet, heels just off the floor, knees almost straight, body upright and stiff, arms slightly bent at the sides, eyes forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Airborne a short height above the floor, legs nearly straight, ankles flexed with toes pulled up, body upright and stiff, arms slightly bent at the sides, eyes forward, small motion lines under the feet. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-068 · Snap down + salto

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Landed in an athletic stance on both flat feet, feet hip-width, hips pushed back, knees bent about 60 degrees over the toes, flat back leaning slightly forward, arms swung back beside the hips, eyes forward, holding still. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Airborne in a vertical jump, body fully extended from ankles to fingertips, both arms reaching straight overhead, toes pointed down, eyes forward, small motion lines under the feet. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-069 · Pase de pecho a la pared

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Facing a plain light wall on one side two meters away, staggered athletic stance with the left foot forward, knees bent, dark blue medicine ball held at the chest with both hands, elbows bent and tucked, eyes on the wall. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Chest pass toward a plain light wall on one side, legs extended, weight shifted onto the front left foot, both arms fully extended at chest height, thumbs pointing down, dark blue medicine ball just leaving the hands, eyes on the wall. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-070 · Pase de pecho + sprint

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Chest pass release, staggered stance with the left foot forward, body leaning forward, both arms fully extended at chest height, thumbs pointing down, dark blue medicine ball just leaving the hands, eyes forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Short first sprint step right after the pass, body leaning forward about 45 degrees, right knee driving forward, left leg extended pushing back, arms pumping bent 90 degrees, eyes forward, small motion lines. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-071 · Saltos laterales continuos

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Landed on the right foot only, right knee bent about 30 degrees and aligned over the toes, hips back, left foot lifted beside the right ankle, torso slightly forward, arms out for balance, eyes forward. Front view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Airborne mid lateral bound traveling to the left after pushing off the right leg, body tilted left, left leg reaching out to land, right leg trailing, arms swinging, eyes forward, small motion lines. Front view. Warm off-white paper background, no text, square 1:1.
```

### EJ-072 · Pasos laterales en posición defensiva

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Low defensive stance, feet wider than shoulders, knees well bent, hips low, chest up, weight on the balls of the feet, both hands out wide and active at shoulder height, eyes forward. Front view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Mid side shuffle to the right, right foot stepping out wide, left foot sliding in without crossing, feet still wider than the hips, hips low at the same height, chest up, hands active, eyes forward. Front view. Warm off-white paper background, no text, square 1:1.
```

### EJ-073 · Frenada en 2 tiempos + salida

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Two-step stop after a sprint, right foot planted wide as the outside brake foot, both knees bent, hips dropped low, torso upright, arms bent for balance, eyes forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Explosive push-off to the left out of the stop, right leg extended pushing the floor, left foot stepping out low, torso leaning left, arms driving, eyes to the left, small motion lines. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-074 · Sprint + recepción + entrada

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Sprinting forward mid-stride, head turned to the left side, both hands up in front of the chest with open palms asking for the ball, torso slightly forward, small motion lines behind the body. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Layup at full speed, airborne off the left foot, right knee driven high, right arm fully extended upward releasing an orange basketball, left forearm up guarding, eyes up on the release, small motion lines. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-075 · Sprint de reacción 1x1

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Athletic stance waiting for a signal, feet hip-width on the balls of the feet, knees and hips bent, flat back leaning slightly forward, arms bent and ready, eyes forward and alert. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. First explosive sprint step forward, body leaning about 45 degrees, left knee driving forward, right leg extended pushing back, arms pumping bent 90 degrees, eyes forward, small motion lines. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-076 · Espejo 1x1

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Square defensive stance facing forward, feet wider than shoulders, knees bent, hips low, chest up, arms out at shoulder height with active hands, eyes forward. Front view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Quick first step to the right, right foot pushing out wide, left foot following without crossing, hips low and level, chest up, arms out with active hands, eyes forward. Front view. Warm off-white paper background, no text, square 1:1.
```

### EJ-077 · Duelo de rebote

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Boxing out, wide low stance with feet wider than shoulders, knees bent, hips back and low, elbows out and forearms up, arms wide with open hands not grabbing, head turned to look up over the shoulder. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Jumping up for a rebound from a wide base, body extended, both arms fully extended overhead with both hands catching an orange basketball at the top, eyes on the ball, small motion lines under the feet. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-078 · Sentadilla goblet

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall, feet slightly wider than hips, holding one dark gray dumbbell vertically against the chest with both hands under the top end, elbows pointing down, eyes forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Deep goblet squat, thighs parallel to the floor, heels flat, knees over the toes, elbows between the knees, dark gray dumbbell kept against the chest, torso upright with flat back, eyes forward. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-079 · Peso muerto rumano con mancuernas

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall, feet hip-width, knees slightly bent, a dark gray dumbbell in each hand resting against the front of the thighs, shoulders back, eyes forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Hip hinge with hips pushed far back, knees slightly bent, flat back tilted forward, dark gray dumbbells sliding close along the legs to just below the knees, neck neutral, eyes on the floor a meter ahead. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-080 · Peso muerto a 1 pierna

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall on the right leg with the knee soft, left foot lifted just behind, arms hanging at the sides, hips level, eyes forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Balanced on the right leg with the knee slightly bent, torso hinged forward parallel to the floor, flat back, left leg extended behind in line with the torso, hips square to the floor, arms hanging under the shoulders. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-081 · Flexiones inclinadas

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Incline push-up top position, hands shoulder-width on the edge of a simple gray gym bench, arms straight, body in one straight line from heels to head, weight on the toes, eyes on the bench. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Incline push-up bottom position, chest lowered to the edge of a simple gray gym bench, elbows bent at 45 degrees from the body, body still in one straight line from heels to head, neck neutral. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-082 · Remo a 1 brazo con mancuerna

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Left hand and left knee on a simple gray gym bench, right foot on the floor, flat back parallel to the floor, right arm hanging straight down holding a dark gray dumbbell, neck neutral, eyes on the floor. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Left hand and left knee on a simple gray gym bench, right foot on the floor, flat back parallel to the floor, right elbow pulled up and back toward the hip, dark gray dumbbell beside the ribs, eyes on the floor. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-083 · Flexiones con pies elevados

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Push-up top position with both feet on a simple gray gym bench and hands shoulder-width on a dark navy exercise mat, arms straight, body in one straight line, abs braced, neck neutral. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Push-up bottom position with feet on a simple gray gym bench, chest lowered near a dark navy exercise mat, elbows bent at 45 degrees from the body, body in one straight line, neck neutral. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-084 · Plancha frontal

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Setting up on a dark navy exercise mat, forearms on the mat with elbows under the shoulders, knees on the mat, back flat, head neutral, eyes on the mat. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Forearm plank on a dark navy exercise mat, elbows under the shoulders, legs straight on the toes, body in one straight line from heels to head, glutes squeezed, head neutral, eyes on the mat. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-085 · Plancha con toques de hombro

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. High plank on a dark navy exercise mat, hands under the shoulders, arms straight, feet wider than hips, body in one straight line, hips level, eyes on the mat. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. High plank on a dark navy exercise mat with feet wide, right hand lifted touching the left shoulder, left arm straight under the shoulder, hips level and square to the floor, eyes on the mat. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-086 · Remo en plancha (renegade row)

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. High plank on a dark navy exercise mat gripping two dark gray dumbbells under the shoulders, arms straight, feet wider than hips, body in one straight line, hips level, eyes on the mat. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. High plank on a dark navy exercise mat with feet wide, left hand pressing a dark gray dumbbell into the mat, right elbow rowed back to bring the other dumbbell beside the ribs, hips square to the floor. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-087 · Nórdico de isquiotibiales

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Kneeling tall on a dark navy exercise mat, heels hooked under a simple gray gym bench, body in one straight line from knees to head, hips extended, hands in front of the chest, eyes forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lowering slowly forward from the knees on a dark navy exercise mat, heels hooked under a simple gray gym bench, body straight from knees to head at about 45 degrees, hands open in front ready to catch. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-088 · Plancha Copenhagen (aductores)

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the left side on a dark navy exercise mat, left forearm under the shoulder, inner side of the right knee resting on a simple gray gym bench, left leg under the bench, hips on the mat. Front view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Side plank on the left forearm on a dark navy exercise mat, right knee on a simple gray gym bench, hips lifted high, body in one line from head to right knee, left foot lifted under the bench. Front view. Warm off-white paper background, no text, square 1:1.
```

### EJ-089 · Puente de glúteos

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the back on a dark navy exercise mat, knees bent, feet flat hip-width with heels close to the glutes, arms on the mat beside the body, head down, eyes up. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Glute bridge on a dark navy exercise mat, hips lifted to one straight line from knees to shoulders, glutes squeezed, lower back not arched, feet flat near the glutes, arms on the mat, head down. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-090 · Flexiones

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Push-up top position on a dark navy exercise mat, hands under the shoulders, arms straight, body in one straight line from heels to head, weight on the toes, neck neutral. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Push-up bottom position on a dark navy exercise mat, chest close to the mat, elbows bent at 45 degrees from the body, body still in one straight line, neck neutral, eyes on the mat. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-091 · Press a 1 brazo medio arrodillado

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Half-kneeling on a dark navy exercise mat, right knee down and left foot forward, both knees at 90 degrees, torso tall, right hand holding a dark gray dumbbell at shoulder height, elbow under the wrist, eyes forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Half-kneeling on a dark navy exercise mat, right knee down and left foot forward, right glute squeezed, ribs down without arching, right arm pressed straight up beside the ear holding a dark gray dumbbell, eyes forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-092 · Dead bug (bicho muerto)

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the back on a dark navy exercise mat, lower back flat on the mat, both arms pointing straight up over the shoulders, hips and knees bent at 90 degrees with shins parallel to the floor. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the back on a dark navy exercise mat, lower back flat, right arm reaching back overhead just above the mat, left leg extended just above the mat, left arm and right leg still at 90 degrees. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-093 · Plancha lateral

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying on the right side on a dark navy exercise mat, right forearm on the mat with the elbow under the shoulder, legs straight and stacked, hip resting on the mat, left hand on the hip, eyes forward. Front view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Side plank on the right forearm on a dark navy exercise mat, elbow under the shoulder, legs straight and stacked, hips lifted high in one line from head to feet, left hand on the hip, eyes forward. Front view. Warm off-white paper background, no text, square 1:1.
```

### EJ-094 · Paseo del camarero

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall, feet hip-width, right arm locked straight overhead holding a dark gray dumbbell above the shoulder, ribs down, left arm relaxed at the side, eyes forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Walking slowly mid-step with the left foot forward, right arm locked straight overhead holding a dark gray dumbbell above the shoulder, ribs down, torso upright without leaning, left arm relaxed at the side, eyes forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-095 · Elevación de talones a 1 pierna

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing on the right foot flat, left foot lifted behind the right ankle, left fingertips lightly on a plain light wall on one side, torso tall, eyes forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Rising as high as possible onto the ball of the right foot, right heel fully lifted, left foot lifted behind the right ankle, left fingertips lightly on a plain light wall on one side, torso tall, eyes forward. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-096 · Tibial en la pared

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Back and glutes leaning against a plain light wall on one side, heels about 40 cm forward from the wall, legs straight, feet flat hip-width, arms at the sides, eyes forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Back leaning against a plain light wall on one side, heels about 40 cm forward and still on the floor, both forefeet lifted high with toes pulled up toward the shins, legs straight, eyes forward. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-097 · Sumo de rebote

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Defensive front pivot, feet wide on the balls of the feet, body turning to the right on the left foot, knees bent, arms opening wide at shoulder height with open hands, head turned over the right shoulder. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Box-out seal after the pivot, very wide base with knees bent and hips low, chest up, elbows out and forearms up, arms wide with open hands not grabbing, head turned to look up over the shoulder. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-098 · Rebote 2x2 con puntos

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Jumping up for a rebound, body fully extended, both arms reaching overhead and both hands grabbing an orange basketball at the top of the jump, eyes on the ball, small motion lines under the feet. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Landed balanced on both feet in a wide stance, knees bent, hips back, orange basketball held firmly with both hands under the chin, elbows out wide protecting the ball, eyes forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-099 · 2x2 de palmeos y rebotes

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Crouched and loaded to jump, knees and hips bent about 45 degrees, weight on the balls of both feet, both arms raised in front at head height, torso upright, gaze up toward an orange basketball above. Three-quarter side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Airborne at the peak of a vertical jump, legs straight below, right arm fully extended overhead, right fingertips tapping an orange basketball upward, left arm bent at shoulder height, gaze on the ball, small motion lines. Three-quarter side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-100 · Carrera de bote 1x1 desde el suelo

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying face down on a dark navy exercise mat, hands flat beside the shoulders, elbows bent, legs straight, head slightly raised looking forward, an orange basketball resting on the floor beside the right hand. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Sprinting at full speed, torso leaning forward, left knee driving high, right hand pushing an orange basketball far ahead in a long high dribble at chest height, left arm swinging back, gaze forward, small motion lines. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-101 · 1x1 hasta medio campo tras desplazamientos defensivos

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Low defensive slide to the right, feet wider than shoulders and not crossing, knees bent about 90 degrees, hips back, torso slightly forward, both arms out to the sides with palms open, weight centered, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Exploding out of the defensive stance into a forward sprint, torso leaning about 45 degrees, right knee driving forward, left leg pushing off fully extended, arms pumping, gaze forward, small motion lines. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-102 · 1x1 a toda pista tras tocar el tablero

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Airborne at the top of a quick vertical jump, body fully extended, right arm reaching straight overhead with fingertips stretched high, left arm down by the side, gaze up at the fingertips, small motion lines. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Driving forward out of the landing into a sprint, torso leaning forward, left foot pushing off, right hand pushing an orange basketball far ahead in a long first dribble at waist height, left arm back, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-103 · Relevos de entrada por parejas

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Sprinting with a fast long dribble, torso leaning forward, left knee driving up, right hand pushing an orange basketball ahead at waist height, left arm bent and swinging back, gaze up and forward, small motion lines. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Right-handed layup, airborne off the left foot, right knee driven up to hip height, right arm extended up and forward holding an orange basketball high, left hand just leaving the ball, torso upright, gaze up, small motion lines. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-104 · Tocar las líneas + 1x1

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Deep low stop, right foot planted wide on the outside, knees bent beyond 90 degrees, hips low and back, right fingertips touching the floor beside the right foot, left hand dribbling an orange basketball low beside the left knee, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Pushing off the planted right foot and accelerating to the left, torso leaning into the new direction, left hand dribbling an orange basketball at hip height, right arm swinging, gaze forward, small motion lines. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-105 · Suicidas con balón por parejas

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Low braking stop at a line, right foot planted ahead, knees bent about 90 degrees, hips back, torso slightly forward, right hand dribbling an orange basketball low beside the right knee, left arm out for balance, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Turned around and running back, torso leaning forward, the orange basketball now dribbled with the left hand at hip height, right arm bent and swinging, gaze forward, controlled stride, small motion lines. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-106 · Salto entre dos + 1x1

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Crouched to jump, feet shoulder-width apart, knees bent about 45 degrees, hips back, both arms down and slightly back ready to swing, torso upright, gaze up at an orange basketball in the air above head height. Front view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Airborne at full extension, legs straight, right arm reaching straight up with fingertips tapping an orange basketball sideways, left arm down by the side, torso tall, gaze on the ball, small motion lines. Front view. Warm off-white paper background, no text, square 1:1.
```

### EJ-107 · Duelo de rebote 1x1

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Box-out stance, feet wider than shoulders, knees bent about 90 degrees, hips low and pushed back, elbows out at shoulder height with hands up and palms forward, torso upright, weight on the balls of the feet, gaze up. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Airborne at the top of a jump, both arms fully extended overhead gripping an orange basketball firmly with two hands, elbows slightly out, legs together below, torso tall, gaze on the ball, small motion lines. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-108 · Tapón por detrás 1x1

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Sprinting at maximum speed, torso leaning forward, right knee driving high, left leg extended pushing off, arms pumping with elbows at 90 degrees, gaze up and forward, small motion lines. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Airborne off the left foot, right knee lifted, right arm fully extended up and forward with open palm pinning an orange basketball high in front, left arm down for balance, torso tall, gaze on the ball, small motion lines. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-109 · Salida reactiva 1x1 a canasta

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Ready athletic stance, feet shoulder-width apart, knees bent about 45 degrees, hips back, an orange basketball held with both hands at the right hip, elbows out, torso leaning slightly forward, weight on the balls of the feet, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Explosive first step, right foot landing far ahead, torso leaning forward about 45 degrees, right hand pushing an orange basketball ahead in a dribble, left arm swinging back, gaze straight forward, small motion lines. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-110 · Balón en medio campo: quien llega ataca

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Split-stance sprint start, left foot forward and right foot back, knees bent, torso leaning forward, right arm forward and left arm back, weight on the front foot, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Running and scooping an orange basketball from the floor, left foot forward, knees bent, hips low, torso leaning forward, right hand reaching down under the ball beside the left foot, left arm back, gaze on the ball, small motion lines. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-111 · Rebote y contraataque 1x1

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Airborne rebound, both arms fully extended overhead gripping an orange basketball with two hands, elbows slightly out, legs together below, torso tall, gaze on the ball, small motion lines. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Sprinting out after the rebound, torso leaning forward, left knee driving up, right hand pushing an orange basketball ahead in a dribble at waist height, left arm swinging back, gaze up the court, small motion lines. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-112 · Espejo 1x1 con balón

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Controlled slow dribble, feet staggered shoulder-width, knees bent, hips low, right hand dribbling an orange basketball low beside the right knee, left forearm raised in front to protect the ball, torso upright, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Sudden change of pace, long explosive step forward with the left foot, torso leaning forward, right hand pushing an orange basketball ahead at waist height, left arm swinging back, gaze forward, small motion lines. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-113 · Frenada en 2 tiempos + finalización

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Low two-count stop, feet shoulder-width apart and slightly staggered, knees bent about 90 degrees, hips dropped, torso upright, an orange basketball held with both hands at chest height, weight centered, gaze forward and up. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Balanced jump shot release, airborne straight up, legs together below, right arm fully extended up with wrist flexed forward, left hand open at the side of the released orange basketball, torso upright, gaze forward and up. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-114 · Tiros libres cansados

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Free-throw stance, feet shoulder-width apart, knees slightly bent, torso upright, an orange basketball held at forehead height with the right hand under it and the left hand on its side, right elbow under the ball, gaze forward and up. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Free-throw follow-through, rising onto the toes, legs extended, right arm fully extended up and forward with wrist snapped down, left hand open beside, the orange basketball just leaving the fingertips, gaze forward and up. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-115 · Flexión explosiva · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Bottom of a push-up on a dark navy exercise mat, body straight from head to heels, chest a few centimeters above the mat, elbows bent 90 degrees at about 45 degrees from the torso, hands under the shoulders, gaze down. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Explosive push-up, hands lifted just off a dark navy exercise mat, arms almost straight under the shoulders, body straight from head to heels, toes on the mat, neck neutral, gaze down, small motion lines. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-116 · Lanzamiento al suelo por encima de la cabeza · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall on the toes, hips and knees fully extended, feet shoulder-width apart, both arms straight overhead holding a dark blue medicine ball, core braced, torso upright, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Ball slammed down, a dark blue medicine ball hitting the floor just in front of the feet, hips hinged back, knees bent about 45 degrees, arms extended down toward the ball, back flat, gaze on the ball. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-117 · Salto a 1 pierna adelante con parada · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing on the right leg, right knee and hip bent about 30 degrees, left foot lifted behind, both arms swung back, torso leaning slightly forward, weight on the right forefoot, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Landed and holding on the right leg, right knee bent about 45 degrees and aligned over the toes, hips back, torso leaning slightly forward, left foot off the floor behind, arms forward for balance, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-118 · Salto horizontal con parada · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Loaded quarter squat, feet hip-width apart, knees bent about 45 degrees, hips pushed back, torso leaning forward, both arms swung fully back behind the hips, weight on the forefoot, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Landed and holding in a half squat, feet hip-width apart, knees bent about 70 degrees over the toes, hips back, torso leaning forward with a flat back, both arms extended forward at shoulder height, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-119 · Salto lateral a 1 pierna con parada (Heiden) · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Balanced on the left leg ready to bound to the right, left knee bent about 45 degrees, right foot lifted beside the left ankle, torso upright, arms swung to the left, gaze forward. Front view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Landed and holding on the right leg, right knee bent about 45 degrees and aligned over the right foot, hips back, left foot crossed behind off the floor, arms out for balance, torso upright, gaze forward. Front view. Warm off-white paper background, no text, square 1:1.
```

### EJ-120 · Sentadilla búlgara (pie de atrás en el cajón) · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall in a split stance, right foot flat on the floor in front, top of the left foot resting on a light wooden plyo box behind, hands on the hips, torso upright, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Bottom position, right knee bent about 90 degrees directly over the right foot, weight on the right heel, left knee lowered close to the floor, left foot on a light wooden plyo box behind, torso inclined slightly forward, hands on the hips, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-121 · Sentadilla lateral · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing in a wide stance, feet about twice shoulder-width apart, toes pointing forward, legs straight, torso upright, hands clasped in front of the chest, gaze forward. Front view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Sitting back onto the right leg, right knee bent about 90 degrees over the right foot, hips pushed back, left leg straight with the left foot flat on the floor, chest up, hands clasped in front of the chest, gaze forward. Front view. Warm off-white paper background, no text, square 1:1.
```

### EJ-122 · Split squat goblet · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall in a split stance, right foot forward and left foot back on its toes, legs almost straight, a dark gray dumbbell held vertically against the chest with both hands, elbows down, torso upright, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Bottom position, right knee bent about 90 degrees over the right foot, left knee just above the floor, torso upright, weight on the front foot, a dark gray dumbbell held vertically against the chest with both hands, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-123 · Subida al cajón con mancuernas · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Right foot planted fully on top of a light wooden plyo box, right knee bent about 90 degrees, left foot on the floor behind, a dark gray dumbbell hanging in each hand at the sides, torso leaning slightly forward, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall on top of a light wooden plyo box, both feet flat on the box, hips and knees fully extended, a dark gray dumbbell hanging in each hand at the sides, shoulders back, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-124 · Caída desde el cajón · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall at the front edge of a light wooden plyo box, left foot on the box, right foot stepping forward off the edge into the air, arms relaxed at the sides, torso upright, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Landed on both feet on the floor in front of a light wooden plyo box, feet hip-width apart, knees bent about 45 degrees and aligned over the toes, hips back, arms forward, torso slightly forward, frozen and stable, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-125 · T-test adaptado · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Low lateral shuffle to the right, feet wider than shoulders and not crossing, knees bent about 70 degrees, hips back, torso slightly forward, arms out to the sides, small orange cones on the floor, gaze forward. Front view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Low stop beside a cone, right foot planted wide, knees bent, hips back, right hand reaching down touching the top of one of the small orange cones on the floor, left arm out for balance, gaze forward. Front view. Warm off-white paper background, no text, square 1:1.
```

### EJ-126 · Defensa en zigzag a toda pista · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Low defensive slide diagonally backward to the right, right foot leading, feet wide and not crossing, knees bent about 90 degrees, hips low, torso slightly forward, arms out wide with palms open, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Changing direction with a hip turn, pivoting on the left foot, hips and torso turned to the left, left foot now leading, knees still bent about 90 degrees, hips low, arms out wide, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-127 · Presión: espalda · lateral · sprint · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Low pressure stance with short choppy steps, feet just wider than shoulders, knees bent about 90 degrees, hips low, torso slightly forward, both hands active in front at waist height, weight on the balls of the feet, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Breaking out of the low stance into a sprint, torso leaning about 45 degrees, right knee driving forward, left leg extended pushing off, arms pumping with elbows at 90 degrees, gaze forward, small motion lines. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-128 · Movilidad de tobillo en la pared · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Half-kneeling on a dark navy exercise mat facing a plain light wall on one side, right foot flat a hand-width from the wall, right knee above the ankle, left knee on the mat, both hands on the wall, torso upright, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Same half-kneeling position on a dark navy exercise mat, right knee driven forward over the little toe to touch a plain light wall on one side, right heel flat on the mat, hands on the wall, torso upright, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-129 · Paseo con maleta (1 mancuerna) · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall, feet hip-width apart, a dark gray dumbbell hanging in the right hand at the side, left arm relaxed, shoulders level, torso vertical without leaning, gaze forward. Front view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Walking with a normal stride, left foot forward and right foot behind, a dark gray dumbbell hanging in the right hand at the side, shoulders level, torso vertical without leaning toward the weight, left arm swinging gently, gaze forward. Front view. Warm off-white paper background, no text, square 1:1.
```

### EJ-130 · Postura del niño · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Kneeling on all fours on a dark navy exercise mat, hands under the shoulders, knees under the hips, back flat, neck neutral, gaze down at the mat. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Child pose on a dark navy exercise mat, hips sitting back onto the heels, knees bent, torso folded over the thighs, arms stretched forward with palms flat on the mat, forehead resting on the mat, eyes closed, relaxed. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-131 · Rotación torácica en cuadrupedia · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. On all fours on a dark navy exercise mat, left hand under the shoulder, knees under the hips, right hand behind the head, right elbow rotated down toward the left wrist, hips square, gaze down. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Same all-fours position on a dark navy exercise mat, hips square and still, upper back rotated open to the right, right elbow pointing up toward the ceiling, right hand behind the head, gaze following the right elbow. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-132 · Estiramiento completo (world's greatest stretch) · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Long lunge on a dark navy exercise mat, right foot forward with knee bent about 90 degrees, left leg straight behind with knee off the mat, left hand flat on the mat, right elbow dropped inside the right foot toward the ankle, gaze down. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Same long lunge on a dark navy exercise mat, left hand flat on the mat, torso rotated open to the right, right arm extended straight up toward the ceiling, chest facing sideways, gaze following the right hand. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-133 · Y-W en el suelo · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying face down on a dark navy exercise mat, legs straight, forehead just above the mat, both arms extended overhead in a Y shape and lifted slightly off the mat, thumbs pointing up, gaze down. High three-quarter view from above. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Lying face down on a dark navy exercise mat, forehead just above the mat, elbows bent and pulled down toward the ribs forming a W shape, arms lifted slightly off the mat, thumbs up, shoulder blades squeezed together, gaze down. High three-quarter view from above. Warm off-white paper background, no text, square 1:1.
```

### EJ-134 · Carrera continua / fartlek · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Easy relaxed jog, tall upright posture, short stride with the right foot landing under the hips, left knee slightly lifted, arms bent about 90 degrees swinging loosely, relaxed face, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Faster fartlek stride, tall posture with slight forward lean, longer stride, right knee driving up, left leg extended behind, arms pumping with elbows at 90 degrees, gaze forward, small motion lines. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-135 · Marcha A (A-march) · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall on the toes of both feet, legs straight, torso upright, arms bent about 90 degrees at the sides, shoulders relaxed, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall on the left forefoot, right knee raised to hip height with thigh parallel to the floor, right foot pulled up with toes pointing up, left arm forward and right arm back, elbows at 90 degrees, torso upright, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-136 · Paseo del granjero · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Standing tall, feet hip-width apart, a dark gray dumbbell hanging in each hand at the sides, shoulders back and level, chest up, torso vertical, gaze forward. Front view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Walking with short firm steps, right foot forward and left foot behind, a dark gray dumbbell hanging in each hand at the sides, shoulders back and level, chest up, torso vertical, gaze forward. Front view. Warm off-white paper background, no text, square 1:1.
```

### EJ-137 · 1x1 a toda pista · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Dribbling at speed toward the right, torso leaning forward, left knee driving up, right hand dribbling an orange basketball at waist height, left forearm raised to protect the ball, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Low crossover change of direction, right foot planted wide, knees bent about 70 degrees, hips low, an orange basketball bouncing low across the body from the right hand to the left hand, torso turning left, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-138 · Pilla-pilla 1x1 con bote en medio campo · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Dribbling with head up, feet staggered, knees bent, right hand dribbling an orange basketball at hip height, left forearm raised in front shielding the ball, torso slightly turned to protect it, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Short sharp cut to the left, right foot planted wide with knee bent, hips low, torso leaning left, right hand keeping an orange basketball low beside the right hip, body shielding the ball, head up, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-139 · Defensa en zigzag con atacante a toda pista · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Low defensive slide diagonally backward to the right, right foot leading, feet wide and not crossing, knees bent about 90 degrees, hips low, arms out with hands active but not reaching, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Changing direction with a hip turn, pivoting on the left foot, hips turned to the left, left foot now leading, knees bent about 90 degrees, hips low, arms out wide without reaching forward, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-140 · Escalera + pase + tiro · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Quick feet through a flat yellow agility ladder on the floor, right foot landing inside a square on the forefoot, left foot lifting, knees bent, torso slightly forward, arms bent and pumping, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Balanced jump shot release, airborne straight up, legs together below, right arm fully extended up with wrist flexed forward, left hand open beside the released orange basketball, torso upright, gaze forward and up. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-141 · Saltos al cajón + carrera 1x1 · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Landed softly on top of a light wooden plyo box, feet hip-width apart, knees bent about 45 degrees over the toes, hips back, arms forward at chest height, torso slightly forward, stable, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Sprinting away from a light wooden plyo box behind, torso leaning forward about 45 degrees, right knee driving forward, left leg extended pushing off, arms pumping with elbows at 90 degrees, gaze forward, small motion lines. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-142 · Empuje espalda con espalda + 1x1 · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Wide pushing base, feet wider than shoulders, knees bent about 90 degrees, hips low, back upright and leaning slightly backward as if pressing against a partner, elbows bent with arms out, weight on the balls of the feet, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Quick turn into a sprint, pivoting on the left foot, hips and torso rotated to the right, right foot stepping into the new direction, torso leaning forward, arms pumping, gaze forward, small motion lines. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-143 · Pase de balón medicinal + carrera 1x1 · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Loaded chest pass, staggered stance with left foot forward, knees bent about 45 degrees, hips back, torso slightly forward, a dark blue medicine ball held with both hands against the chest, elbows out, gaze forward. Side view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Explosive release, stepping forward onto the left foot, right leg extending behind, torso leaning forward, both arms fully extended forward with palms out, a dark blue medicine ball just leaving the hands, gaze forward, small motion lines. Side view. Warm off-white paper background, no text, square 1:1.
```

### EJ-144 · 1x1 desde triple amenaza · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Triple-threat stance, feet shoulder-width apart, knees bent about 45 degrees, hips back, an orange basketball held with both hands at the right hip, elbows out, torso slightly forward, gaze forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Explosive first step, long right step forward and low, right knee bent over the foot, left leg pushing off, shoulder lowered, right hand pushing an orange basketball ahead in the first dribble, gaze forward, small motion lines. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

### EJ-145 · Carrera con 2 balones por parejas · sin uso en plan

**Inicial**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Running while dribbling two balls, right foot forward, torso upright, both hands pressing down on two orange basketballs at hip height, one beside each hip, elbows bent, gaze up and forward. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

**Final**

```text
Same character, outfit and hand-drawn colored pencil style as the reference image. Running while dribbling two balls, left foot forward, torso leaning slightly forward, two orange basketballs bounced low near the floor beside each foot, both hands open above them at hip height, gaze up and forward, small motion lines. Three-quarter view. Warm off-white paper background, no text, square 1:1.
```

export interface ExerciseImage {
  label: string
  url: string
}

// Local for now; switch to the Supabase Storage public URL once all images are uploaded.
export const EXERCISE_IMAGES_BASE_URL = '/images/exercises'

// Shown when an exercise has no image yet.
export const EXERCISE_IMAGE_PLACEHOLDER_URL = `${EXERCISE_IMAGES_BASE_URL}/imagen-base.webp`

// Block-specific placeholders, keyed by lowercase block name.
const BLOCK_PLACEHOLDER_URLS: Readonly<Record<string, string>> = {
  juega: `${EXERCISE_IMAGES_BASE_URL}/imagen-base-juega.webp`,
}

// Blocks drawn as a single whiteboard instead of initial and final positions.
const SINGLE_IMAGE_BLOCKS: ReadonlySet<string> = new Set(['juega'])

function toBlockKey(blockName?: string): string {
  return blockName?.trim().toLowerCase() ?? ''
}

export function getExerciseImagePlaceholder(blockName?: string): string {
  return BLOCK_PLACEHOLDER_URLS[toBlockKey(blockName)] ?? EXERCISE_IMAGE_PLACEHOLDER_URL
}

export function getExerciseImages(exerciseId: string, blockName?: string): ExerciseImage[] {
  const baseUrl = `${EXERCISE_IMAGES_BASE_URL}/${exerciseId}`
  if (SINGLE_IMAGE_BLOCKS.has(toBlockKey(blockName))) {
    return [{ label: 'Pizarra', url: `${baseUrl}-pizarra.webp` }]
  }
  return [
    { label: 'Posición inicial', url: `${baseUrl}-inicial.webp` },
    { label: 'Posición final', url: `${baseUrl}-final.webp` },
  ]
}

export interface ExerciseImages {
  initial: string
  final: string
}

// Local for now; switch to the Supabase Storage public URL once all images are uploaded.
export const EXERCISE_IMAGES_BASE_URL = '/images/exercises'

// Shown when an exercise has no image yet.
export const EXERCISE_IMAGE_PLACEHOLDER_URL = `${EXERCISE_IMAGES_BASE_URL}/imagen-base.webp`

export function getExerciseImages(exerciseId: string): ExerciseImages {
  return {
    initial: `${EXERCISE_IMAGES_BASE_URL}/${exerciseId}-inicial.webp`,
    final: `${EXERCISE_IMAGES_BASE_URL}/${exerciseId}-final.webp`,
  }
}

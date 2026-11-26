import { computed, ref, type Ref } from 'vue'
import { nextId, type WeeklyReview } from '~/composables/useCoachStorage'
import type { MicrocycleRecord } from '~/shared/training'

/** A review with the week it belongs to, for display. */
export interface WeeklyReviewWithWeek extends WeeklyReview {
  weekNumber: number
  weekStart: string
}

export function useWeeklyReviews(params: {
  reviews: Ref<WeeklyReview[]>
  /** Weeks of every season (`season_weeks`). */
  weeks: Ref<MicrocycleRecord[]>
  activeSeasonId: Ref<string>
  /** Season week currently displayed; reviews are attached to it. */
  activeWeek: Ref<MicrocycleRecord | undefined>
  onSave: () => void
}) {
  const reviewDraft = ref('')
  const reviewEditorOpen = ref(false)
  const historyModalOpen = ref(false)
  const selectedHistoryReviewId = ref<string | null>(null)

  const activeWeekReview = computed(() => {
    const weekId = params.activeWeek.value?.id
    return weekId ? params.reviews.value.find((review) => review.seasonWeekId === weekId) : undefined
  })

  const seasonReviews = computed<WeeklyReviewWithWeek[]>(() => {
    const weeksById = new Map(
      params.weeks.value
        .filter((week) => week.seasonId === params.activeSeasonId.value)
        .map((week) => [week.id, week]),
    )
    return params.reviews.value
      .flatMap((review) => {
        const week = weeksById.get(review.seasonWeekId)
        return week ? [{ ...review, weekNumber: week.weekNumber, weekStart: week.weekStart }] : []
      })
      .sort((first, second) => second.weekNumber - first.weekNumber)
  })

  const selectedHistoryReview = computed(
    () =>
      seasonReviews.value.find((review) => review.id === selectedHistoryReviewId.value) ||
      seasonReviews.value.find((review) => review.id === activeWeekReview.value?.id) ||
      seasonReviews.value[0],
  )

  function openReviewEditor(): void {
    reviewDraft.value = activeWeekReview.value?.text || ''
    reviewEditorOpen.value = true
  }

  function closeReviewEditor(): void {
    reviewDraft.value = ''
    reviewEditorOpen.value = false
  }

  function saveReview(): void {
    const week = params.activeWeek.value
    if (!reviewDraft.value.trim() || !week) return
    const existing = activeWeekReview.value
    if (existing) {
      existing.text = reviewDraft.value.trim()
    } else {
      params.reviews.value.unshift({
        id: nextId(
          'OBS',
          params.reviews.value.map((item) => item.id),
        ),
        seasonWeekId: week.id,
        text: reviewDraft.value.trim(),
      })
    }
    reviewDraft.value = ''
    reviewEditorOpen.value = false
    params.onSave()
  }

  function openHistory(): void {
    selectedHistoryReviewId.value =
      activeWeekReview.value?.id || seasonReviews.value[0]?.id || null
    historyModalOpen.value = true
  }

  function closeHistory(): void {
    historyModalOpen.value = false
    selectedHistoryReviewId.value = null
  }

  return {
    reviewDraft,
    reviewEditorOpen,
    historyModalOpen,
    selectedHistoryReviewId,
    activeWeekReview,
    seasonReviews,
    selectedHistoryReview,
    openReviewEditor,
    closeReviewEditor,
    saveReview,
    openHistory,
    closeHistory,
  }
}

<script setup lang="ts">
import { computed, nextTick, ref, watch } from "vue";
import {
  ageCategoryOptions,
  blockPalette,
  formattedDate,
  useCoachWorkspace,
} from "~/composables/useCoachWorkspace";
import { isoToSpanishDate, spanishDateToIso } from "~/shared/spanishDate";
import { categoryLabelFor } from "~/composables/useCoachStorage";
import { phaseColorFor, phaseWeekNumbers } from "~/shared/phaseColors";
import {
  mesocycleLabel,
  phaseKindLabel,
  planSectionLabel,
} from "~/shared/planSection";
import { formatDuration } from "~/shared/training";

/** Category label of a team's active season (seasons store only age_category). */
function activeSeasonLabelFor(teamId: string): string {
  const season = seasons.value.find((item) => item.teamId === teamId && item.status === "active");
  return season ? categoryLabelFor(season.ageCategory) : "";
}

const {
  coach,
  isAdmin,
  loginName,
  loginRole,
  signedIn,
  view,
  activeTeamTab,
  selectedSeasonSession,
  catalog: trainingCatalog,
  showArchivedTeams,
  dbSource,
  lastSyncedAt,
  loadingDatabase,
  activeTeams,
  archivedTeams,
  visibleTeams,
  activeTeamRoster,
  playerCountByTeam,
  seasons,
  teamSeasons,
  activeTeam,
  activeSeason,
  activeMicrocycle,
  activeSeasonEndDate,
  seasonDraftEndDate,
  frequency,
  trainingDataStatus,
  activePlan,
  phases,
  currentWeekContext,
  currentPhase,
  weeklySessions,
  seasonSessionOffset,
  hydratedPreviewSession,
  currentWeekNumber,
  selectedDay,
  selectedSection,
  activeWeekChosenSections,
  displayedWeekStart,
  isCadeteHoliday,
  isHolidayWeek,
  isTrainingWeek,
  seasonAssessments,
  canGoToPreviousWeek,
  canGoToNextWeek,
  weekLabel,
  annualWeekLabel,
  nextWeekMicrocycle,
  nextSessionIndex,
  setActiveWeekSessionsDone,
  draftHolidaySuggestions,
  activeWeekReview,
  seasonReviews,
  selectedHistoryReview,
  reviewDraft,
  reviewEditorOpen,
  historyModalOpen,
  selectedHistoryReviewId,
  teamDraft,
  seasonDraft,
  session,
  loadingSession,
  error,
  signIn,
  signOut,
  toggleCoachRole,
  openTeam,
  openCreateTeam,
  createTeam,
  archiveTeam,
  restoreTeam,
  deleteTeamCascade,
  createSeason,
  closeSeason,
  reopenSeason,
  selectSeason,
  moveWeek,
  selectPhaseWeek,
  saveReview,
  openReviewEditor,
  closeReviewEditor,
  openHistory,
  closeHistory,
  generateSession,
  refreshDatabaseFromSheets,
} = useCoachWorkspace();

/** The season can be browsed (annual view, tests, roster) even while a phase has no plan rows yet, like the preseason. */
const canBrowseSeason = computed(
  () =>
    trainingDataStatus.value.available ||
    ("code" in trainingDataStatus.value &&
      trainingDataStatus.value.code === "pending-plan"),
);

const lastSyncedLabel = computed(() => {
  if (!lastSyncedAt.value) return "";
  const date = new Date(lastSyncedAt.value);
  if (Number.isNaN(date.getTime())) return "";
  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  })
    .format(date)
    .replace(".", "");
});

function teamInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0]?.toUpperCase() || "")
    .join("");
}

const teamSearch = ref("");
const noteInput = ref<HTMLTextAreaElement | null>(null);
const filteredTeams = computed(() => {
  const query = teamSearch.value.trim().toLocaleLowerCase("es");
  return visibleTeams.value.filter((team) =>
    `${team.name} ${team.club}`.toLocaleLowerCase("es").includes(query),
  );
});
const startsAtText = ref("");
const startsAtInvalid = computed(
  () =>
    startsAtText.value.trim() !== "" && !spanishDateToIso(startsAtText.value),
);
watch(
  () => seasonDraft.value.startsAt,
  (iso) => {
    if (spanishDateToIso(startsAtText.value) !== iso)
      startsAtText.value = isoToSpanishDate(iso);
  },
  { immediate: true },
);
function handleStartsAtInput(value: string): void {
  startsAtText.value = value;
  const iso = spanishDateToIso(value);
  if (iso) seasonDraft.value.startsAt = iso;
}
const startsAtPicker = ref<HTMLInputElement | null>(null);
function openStartsAtPicker(): void {
  const picker = startsAtPicker.value;
  if (!picker) return;
  if (typeof picker.showPicker === "function") picker.showPicker();
  else picker.click();
}
function pickStartsAt(iso: string): void {
  if (spanishDateToIso(isoToSpanishDate(iso)) === iso)
    seasonDraft.value.startsAt = iso;
}

const seasonProgress = computed(() => {
  if (!activeSeason.value || !activeSeasonEndDate.value) return null;
  const start = Date.parse(`${activeSeason.value.startsAt}T00:00:00Z`);
  const end = Date.parse(`${activeSeasonEndDate.value}T00:00:00Z`) + 86400000;
  const now = new Date();
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start)
    return null;
  return Math.round(
    Math.max(0, Math.min(1, (today - start) / (end - start))) * 100,
  );
});
const doneCount = computed(() =>
  nextSessionIndex.value < 0 ? frequency.value : nextSessionIndex.value,
);

async function openFloatingNote(): Promise<void> {
  if (!reviewEditorOpen.value) openReviewEditor();
  await nextTick();
  noteInput.value?.scrollIntoView({ behavior: "smooth", block: "center" });
  noteInput.value?.focus({ preventScroll: true });
}

const sessionExerciseCount = computed(
  () =>
    session.value?.trainingBlocks.reduce(
      (total, block) => total + block.items.length,
      0,
    ) || 0,
);

function microcycleStatusLabel(status: string | undefined): string {
  if (status === "completed") return "Planificación completada";
  if (status === "active") return "Planificación activa";
  if (status === "planned") return "Planificación prevista";
  return "";
}

function handleConfirmDeleteTeam(teamId: string, teamName: string): void {
  if (!isAdmin.value) return;
  const accepted = window.confirm(
    `¿Eliminar definitivamente el equipo "${teamName}" (${teamId})?\n\nEsta acción de administrador borrará en cascada el equipo, todas sus temporadas y sus observaciones semanales en Google Sheets.`,
  );
  if (accepted) {
    deleteTeamCascade(teamId);
  }
}
</script>

<template>
  <main class="app-shell">
    <div
      v-if="loadingDatabase"
      class="database-loading-overlay"
      role="status"
      aria-live="polite"
    >
      <div class="database-loading-card">
        <span class="loading-spinner" aria-hidden="true"></span>
        <strong>Cargando datos de la base de datos…</strong>
        <span>La aplicación estará disponible en unos segundos.</span>
      </div>
    </div>
    <header class="topbar" :class="{ 'is-signed-in': signedIn }">
      <button class="brand" type="button" @click="view = 'home'">
        <span class="brand-ball">B</span><span>pizarra</span>
      </button>
      <div class="topbar-right">
        <span
          class="connection-status"
          :class="{ connected: dbSource === 'google-sheets' }"
          role="status"
          aria-live="polite"
        >
          <span aria-hidden="true">{{
            dbSource === "google-sheets" ? "●" : "○"
          }}</span>
          {{
            dbSource === "google-sheets"
              ? "Sheets conectado"
              : "Sheets no disponible"
          }}
          <small v-if="lastSyncedLabel">· {{ lastSyncedLabel }}</small>
        </span>
        <button
          class="refresh-button"
          type="button"
          :disabled="loadingDatabase"
          :aria-label="
            loadingDatabase
              ? 'Actualizando datos desde Google Sheets'
              : 'Actualizar datos desde Google Sheets'
          "
          @click="refreshDatabaseFromSheets"
        >
          {{ loadingDatabase ? "Actualizando…" : "Actualizar" }}
        </button>
        <template v-if="signedIn">
          <div class="desktop-account">
            <span class="coach-avatar">{{ coach.name.slice(0, 1) }}</span>
            <span>{{ coach.name }}</span>
            <button
              class="role-badge"
              :class="{ admin: isAdmin }"
              type="button"
              title="Haz clic para alternar rol en tabla `entrenadores` (Admin / Entrenador)"
              @click="toggleCoachRole"
            >
              {{ isAdmin ? "ADMIN" : "ENTRENADOR" }}
            </button>
            <button class="logout-button" type="button" @click="signOut">
              Cerrar sesión
            </button>
          </div>
          <details class="mobile-account">
            <summary :aria-label="`Cuenta de ${coach.name}`">
              {{ coach.name.slice(0, 1).toUpperCase() }}
            </summary>
            <div class="account-menu">
              <strong>{{ coach.name }}</strong>
              <span
                >{{
                  dbSource === "google-sheets"
                    ? "Sheets conectado"
                    : "Sheets no disponible"
                }}<small v-if="lastSyncedLabel">
                  · {{ lastSyncedLabel }}</small
                ></span
              >
              <button
                type="button"
                :disabled="loadingDatabase"
                @click="refreshDatabaseFromSheets"
              >
                {{ loadingDatabase ? "Actualizando…" : "Actualizar datos" }}
              </button>
              <button type="button" @click="toggleCoachRole">
                Rol: {{ isAdmin ? "ADMIN" : "ENTRENADOR" }}
              </button>
              <button type="button" @click="signOut">Cerrar sesión</button>
            </div>
          </details>
        </template>
      </div>
    </header>

    <p v-if="error" class="error" role="alert">{{ error }}</p>

    <section
      v-if="!loadingDatabase && dbSource === 'unavailable'"
      class="data-unavailable-banner"
      role="alert"
    >
      <strong>Datos no disponibles.</strong>
      <span>
        No se pudo cargar Google Sheets. La aplicación no mostrará datos locales
        antiguos ni permitirá crear o modificar información hasta recuperar la
        conexión.
      </span>
      <button
        class="secondary-button"
        type="button"
        @click="refreshDatabaseFromSheets"
      >
        Reintentar conexión
      </button>
    </section>

    <section v-if="!signedIn" class="page auth-page">
      <p class="eyebrow">SESIÓN CERRADA · TABLA `entrenadores`</p>
      <h1>Entra con tu perfil de entrenador.</h1>
      <p>
        El perfil y su rol (`admin` o `coach`) se sincronizan con la tabla
        `entrenadores` en Google Sheets.
      </p>
      <form class="login-form" @submit.prevent="signIn">
        <label>
          Nombre del entrenador
          <input
            v-model="loginName"
            required
            autocomplete="name"
            placeholder="Ej. Nicolás"
          />
        </label>
        <label>
          Rol en el club (`entrenadores.role`)
          <select v-model="loginRole" class="form-select">
            <option value="coach">
              Entrenador (puede archivar equipos y cerrar temporadas)
            </option>
            <option value="admin">
              Administrador (puede eliminar en cascada)
            </option>
          </select>
        </label>
        <button
          class="primary-button"
          type="submit"
          :disabled="loadingDatabase || dbSource !== 'google-sheets'"
        >
          {{ loadingDatabase ? "Conectando con Google Sheets…" : "Entrar" }}
        </button>
      </form>
    </section>

    <section v-else-if="view === 'home'" class="page home-page">
      <p class="eyebrow">
        PANEL DEL ENTRENADOR · {{ isAdmin ? "ADMINISTRADOR" : "ENTRENADOR" }}
      </p>
      <div class="heading-row">
        <div>
          <h1>
            {{ showArchivedTeams ? "Equipos archivados." : "Mis equipos." }}
          </h1>
          <p>
            {{
              showArchivedTeams
                ? "Estos equipos están ocultos del panel principal conservando todo su historial de temporadas y observaciones."
                : "Accede a las sesiones de la semana, consulta tu planificación y gestiona tus equipos."
            }}
          </p>
        </div>
        <div class="heading-actions">
          <button
            v-if="archivedTeams.length > 0 || showArchivedTeams"
            class="secondary-button"
            type="button"
            @click="showArchivedTeams = !showArchivedTeams"
          >
            {{
              showArchivedTeams
                ? `← Volver a activos (${activeTeams.length})`
                : `Ver archivados (${archivedTeams.length})`
            }}
          </button>
          <button
            v-if="!showArchivedTeams"
            class="primary-button"
            type="button"
            :disabled="dbSource !== 'google-sheets'"
            @click="openCreateTeam"
          >
            + Crear equipo
          </button>
        </div>
      </div>
      <label v-if="visibleTeams.length" class="team-search">
        <span>Buscar equipo</span>
        <input
          v-model="teamSearch"
          type="search"
          placeholder="Nombre del equipo o club"
        />
      </label>
      <p v-if="visibleTeams.length" class="team-list-summary">
        {{ filteredTeams.length }}
        {{ filteredTeams.length === 1 ? "equipo" : "equipos" }}
        {{
          showArchivedTeams
            ? filteredTeams.length === 1
              ? "archivado"
              : "archivados"
            : filteredTeams.length === 1
              ? "activo"
              : "activos"
        }}
      </p>
      <section class="team-grid" aria-label="Listado de equipos">
        <article
          v-for="team in filteredTeams"
          :key="team.id"
          class="team-card"
          :class="{ 'is-archived': team.status === 'archived' }"
        >
          <div class="team-card-top">
            <span class="team-avatar" aria-hidden="true">{{
              teamInitials(team.name)
            }}</span>
            <span
              class="team-status"
              :class="{ 'team-status-archived': team.status === 'archived' }"
            >
              {{ team.status === "archived" ? "ARCHIVADO" : "ACTIVO" }}
            </span>
          </div>
          <button
            class="team-card-main"
            type="button"
            @click="openTeam(team.id)"
          >
            <h2>{{ team.name }}</h2>
            <p>{{ team.club }}</p>
            <div class="team-card-meta">
              <strong>{{
                activeSeasonLabelFor(team.id) || "Sin temporada activa (cerrada)"
              }}</strong>
              <small>{{ playerCountByTeam.get(team.id) || 0 }} jugadores</small>
            </div>
            <em>Ver sesiones de la semana <span aria-hidden="true">→</span></em>
          </button>
          <div class="team-card-footer">
            <button
              v-if="team.status !== 'archived'"
              class="card-mini-btn"
              type="button"
              aria-label="Archivar equipo"
              title="Ocultar equipo del panel principal sin perder su historial"
              @click.stop="archiveTeam(team.id)"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M3 4h18v4H3zM5 8v12h14V8m-9 4h4" />
              </svg>
            </button>
            <button
              v-else
              class="card-mini-btn restore"
              type="button"
              @click.stop="restoreTeam(team.id)"
            >
              Restaurar al panel
            </button>
            <button
              v-if="isAdmin"
              class="card-mini-btn danger"
              type="button"
              aria-label="Eliminar equipo"
              title="Solo Administrador: borra equipo, temporadas y observaciones en cascada"
              @click.stop="handleConfirmDeleteTeam(team.id, team.name)"
            >
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                width="17"
                height="17"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
              >
                <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m5 4v6m4-6v6" />
              </svg>
            </button>
          </div>
        </article>
      </section>
      <p v-if="visibleTeams.length && !filteredTeams.length" role="status">
        No se encontraron equipos para esta búsqueda.
      </p>
      <section v-if="!visibleTeams.length" class="empty-state">
        <h2>
          {{
            showArchivedTeams
              ? "No hay equipos archivados."
              : "Tu primer equipo empieza aquí."
          }}
        </h2>
        <p>
          {{
            showArchivedTeams
              ? "Todos tus equipos están activos en el panel principal."
              : "Crea su ficha, añade la plantilla y después configura la temporada."
          }}
        </p>
        <button
          v-if="showArchivedTeams"
          class="secondary-button"
          type="button"
          @click="showArchivedTeams = false"
        >
          ← Volver a equipos activos
        </button>
        <button
          v-else
          class="primary-button"
          type="button"
          :disabled="dbSource !== 'google-sheets'"
          @click="openCreateTeam"
        >
          Crear equipo
        </button>
      </section>
    </section>

    <section v-else-if="view === 'create-team'" class="page form-page">
      <button class="back" type="button" @click="view = 'home'">
        ← Mis equipos
      </button>
      <p class="eyebrow">PASO 1 DE 2 · EQUIPO</p>
      <h1>Crea la ficha del equipo.</h1>
      <p>Estos datos se mantienen aunque cambie la temporada.</p>
      <form @submit.prevent="createTeam">
        <label>
          Nombre identificativo
          <input v-model="teamDraft.name" required placeholder="Ej. Cadete A" />
        </label>
        <label>
          Club
          <input
            v-model="teamDraft.club"
            placeholder="Ej. Club Baloncesto Norte"
          />
        </label>
        <button class="primary-button" type="submit">
          Continuar a la temporada →
        </button>
      </form>
    </section>

    <section v-else-if="view === 'create-season'" class="page form-page">
      <button class="back" type="button" @click="view = 'home'">
        ← Mis equipos
      </button>
      <p class="eyebrow">PASO 2 DE 2 · TEMPORADA ANUAL</p>
      <h1>Define {{ activeTeam?.name }}.</h1>
      <p>
        Categoría, nivel competitivo y frecuencia semanal determinan el plan
        anual reutilizable (`macrocycles` → `mesocycles` →
        `mesocycle_sessions`).
      </p>
      <form @submit.prevent="createSeason">
        <div class="form-grid">
          <label>
            Nombre de temporada
            <input v-model="seasonDraft.name" placeholder="2026-27" />
          </label>
          <label>
            Categoría formativa
            <select v-model="seasonDraft.ageCategory" class="form-select">
              <option
                v-for="opt in ageCategoryOptions"
                :key="opt.value"
                :value="opt.value"
              >
                {{ opt.label }}
              </option>
            </select>
          </label>
          <label>
            Inicio de temporada
            <span class="date-field">
              <input
                :value="startsAtText"
                type="text"
                inputmode="numeric"
                placeholder="dd/mm/aaaa"
                maxlength="10"
                autocomplete="off"
                aria-describedby="starts-at-hint"
                required
                @input="
                  handleStartsAtInput(($event.target as HTMLInputElement).value)
                "
              />
              <button
                type="button"
                class="date-picker-button"
                aria-label="Abrir calendario"
                @click="openStartsAtPicker"
              >
                📅
              </button>
              <input
                ref="startsAtPicker"
                class="visually-hidden-picker"
                type="date"
                tabindex="-1"
                aria-hidden="true"
                :value="seasonDraft.startsAt"
                @change="
                  pickStartsAt(($event.target as HTMLInputElement).value)
                "
              />
            </span>
            <small v-if="startsAtInvalid" class="field-error"
              >Escribe una fecha válida con formato dd/mm/aaaa.</small
            >
            <small v-else id="starts-at-hint"
              >Para cadete, escribe un lunes de agosto (dd/mm/aaaa).</small
            >
          </label>
          <div class="computed-field">
            <span>Final de temporada</span>
            <strong>{{
              seasonDraftEndDate ? formattedDate(seasonDraftEndDate) : "—"
            }}</strong>
            <small
              >Se calcula automáticamente según el calendario de la
              temporada.</small
            >
          </div>
        </div>
        <fieldset
          class="holiday-fieldset"
          v-if="
            seasonDraft.ageCategory === 'cadete' &&
            draftHolidaySuggestions.length
          "
        >
          <legend>
            Vacaciones
            <small
              >Se fijan con las fechas reales de la temporada; no se eligen por
              equipo.</small
            >
          </legend>
          <ul class="holiday-list">
            <li v-for="week in draftHolidaySuggestions" :key="week.weekStart">
              <strong
                >S{{ week.weekNumber }} ·
                {{ formattedDate(week.weekStart) }}</strong
              >
              <span>{{ week.label }}</span>
            </li>
          </ul>
        </fieldset>
        <label>
          Contexto inicial
          <textarea
            v-model="seasonDraft.context"
            rows="3"
            placeholder="Objetivos, experiencia del grupo, material disponible…"
          ></textarea>
        </label>
        <button class="primary-button" type="submit">
          Generar macrociclo anual →
        </button>
      </form>
    </section>

    <section v-else-if="view === 'team'" class="page team-page">
      <button class="back" type="button" @click="view = 'home'">
        ← Mis equipos
      </button>
      <div class="team-heading">
        <div>
          <p class="eyebrow">
            TEMPORADA {{ activeSeason?.name }} ({{
              activeSeason?.status === "closed" ? "CERRADA" : "ACTIVA"
            }})
          </p>
          <h1>{{ activeTeam?.name }}</h1>
          <p>{{ activeSeason ? categoryLabelFor(activeSeason.ageCategory) : '' }} · {{ activeTeam?.club }}</p>
          <p v-if="activeMicrocycle" class="microcycle-status">
            {{ microcycleStatusLabel(activeMicrocycle.status) }} · solo lectura
          </p>
        </div>
        <div class="heading-actions">
          <button
            class="secondary-button"
            type="button"
            @click="view = 'create-season'"
          >
            + Nueva temporada
          </button>
          <details class="other-actions">
            <summary class="secondary-button">⋮ Otras acciones</summary>
            <div class="other-actions-menu">
              <button
                v-if="activeSeason && activeSeason.status === 'active'"
                class="secondary-button"
                type="button"
                title="Cerrar/archivar esta temporada"
                @click="closeSeason(activeSeason.id)"
              >
                <span aria-hidden="true">✕</span> Cerrar temporada
              </button>
              <button
                v-else-if="activeSeason && activeSeason.status === 'closed'"
                class="secondary-button"
                type="button"
                title="Volver a marcar esta temporada como activa"
                @click="reopenSeason(activeSeason.id)"
              >
                Reactivar temporada
              </button>
              <button
                v-if="activeTeam && activeTeam.status !== 'archived'"
                class="secondary-button"
                type="button"
                title="Ocultar equipo del panel principal"
                @click="archiveTeam(activeTeam.id)"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="M3 4h18v4H3zM5 8v12h14V8m-9 4h4" />
                </svg>
                Archivar equipo
              </button>
              <button
                v-else-if="activeTeam && activeTeam.status === 'archived'"
                class="secondary-button"
                type="button"
                @click="restoreTeam(activeTeam.id)"
              >
                Restaurar equipo
              </button>
              <button
                v-if="isAdmin && activeTeam"
                class="danger-button"
                type="button"
                @click="handleConfirmDeleteTeam(activeTeam.id, activeTeam.name)"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                >
                  <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m5 4v6m4-6v6" />
                </svg>
                Eliminar equipo (Admin)
              </button>
            </div>
          </details>
        </div>
      </div>

      <div v-if="teamSeasons.length > 1" class="seasons-switcher-bar">
        <span>Temporadas del equipo:</span>
        <button
          v-for="item in teamSeasons"
          :key="item.id"
          type="button"
          class="season-pill-btn"
          :class="{ active: item.id === activeSeason?.id }"
          @click="selectSeason(item.id)"
        >
          {{ item.name }} ({{
            item.status === "active" ? "Activa" : "Cerrada"
          }})
        </button>
      </div>

      <section class="season-summary">
        <div>
          <span>CATEGORÍA Y NIVEL</span>
          <strong>{{ activeSeason ? categoryLabelFor(activeSeason.ageCategory) : "—" }}</strong>
        </div>
        <div>
          <span>ENTRENOS</span>
          <strong>
            {{ frequency }} {{ frequency === 1 ? "día" : "días" }} / semana
          </strong>
        </div>
        <div>
          <span>PERIODO</span>
          <strong>{{
            activeSeason
              ? `${formattedDate(activeSeason.startsAt)} – ${formattedDate(activeSeasonEndDate)}`
              : "—"
          }}</strong>
        </div>
      </section>

      <section
        v-if="seasonProgress !== null"
        class="season-progress"
        aria-label="Progreso de la temporada"
      >
        <div>
          <strong>Tiempo transcurrido de la temporada</strong
          ><span>{{ seasonProgress }} %</span>
        </div>
        <progress
          :value="seasonProgress"
          max="100"
          :aria-label="`Tiempo transcurrido de la temporada: ${seasonProgress} %`"
        >
          {{ seasonProgress }} %
        </progress>
      </section>

      <section
        v-if="
          !trainingDataStatus.available &&
          (activeTeamTab === 'week' || !canBrowseSeason)
        "
        class="panel-box"
      >
        <template v-if="trainingDataStatus.code === 'pending-plan'">
          <p class="eyebrow">PLAN PENDIENTE · SEMANA {{ currentWeekNumber }}</p>
          <h2>Plan pendiente de confirmar</h2>
          <p class="panel-lead">
            {{ trainingDataStatus.message }} Cuando se carguen sus ejercicios
            en la tabla plan, las sesiones aparecerán acá.
          </p>
        </template>
        <template v-else>
          <p class="eyebrow">INFORMACIÓN NO DISPONIBLE</p>
          <h2>No se puede mostrar este entrenamiento</h2>
          <p class="panel-lead">
            {{ trainingDataStatus.message }} Revisá los datos relacionados en la
            base de datos antes de continuar.
          </p>
        </template>
        <nav class="week-navigation" aria-label="Cambiar de semana">
          <button
            type="button"
            :disabled="!canGoToPreviousWeek"
            @click="moveWeek(-1)"
          >
            ← Semana anterior
          </button>
          <button
            type="button"
            :disabled="!canGoToNextWeek"
            @click="moveWeek(1)"
          >
            Siguiente semana →
          </button>
        </nav>
      </section>

      <!-- Navegación de pestañas locales -->
      <nav
        v-if="canBrowseSeason"
        class="subtabs"
        aria-label="Vistas del macrociclo"
      >
        <button
          type="button"
          :class="{ active: activeTeamTab === 'week' }"
          @click="activeTeamTab = 'week'"
        >
          Sesiones de la semana (S{{ currentWeekNumber }})
        </button>
        <button
          type="button"
          :class="{ active: activeTeamTab === 'annual' }"
          @click="activeTeamTab = 'annual'"
        >
          Estructura anual
        </button>
        <button
          type="button"
          :class="{ active: activeTeamTab === 'assessments' }"
          @click="activeTeamTab = 'assessments'"
        >
          Evaluaciones
        </button>
        <button
          type="button"
          :class="{ active: activeTeamTab === 'roster' }"
          @click="activeTeamTab = 'roster'"
        >
          Plantilla
        </button>
      </nav>

      <!-- PESTAÑA 1: SESIONES DE LA SEMANA -->
      <template v-if="trainingDataStatus.available && activeTeamTab === 'week'">
        <section class="section-heading">
          <div>
            <p class="eyebrow">
              SEMANA {{ currentWeekNumber }} DE {{ activePlan.totalWeeks }} ·
              {{ phaseKindLabel(currentPhase).toUpperCase() }}
            </p>
            <h2>{{ currentPhase.name }}</h2>
            <span>
              Semana del {{ weekLabel }} · Carga
              {{ currentWeekContext.loadIndex }}/10{{
                currentWeekContext.isDeload ? " · Descarga" : ""
              }}
            </span>
          </div>
          <nav class="week-navigation" aria-label="Cambiar de semana">
            <button
              type="button"
              :disabled="!canGoToPreviousWeek"
              @click="moveWeek(-1)"
            >
              ← Semana anterior
            </button>
            <button
              type="button"
              :disabled="!canGoToNextWeek"
              @click="moveWeek(1)"
            >
              Siguiente semana →
            </button>
          </nav>
        </section>

        <section v-if="isHolidayWeek" class="holiday-notice-card">
          <p class="eyebrow">SEMANA DE RECESO</p>
          <h3>Descanso de pista</h3>
          <p>
            Esta semana ({{ weekLabel }}) corresponde a vacaciones. No hay
            sesiones programadas.
          </p>
        </section>

        <template v-if="isTrainingWeek">
          <section class="week-outlook" aria-label="Esta semana y la próxima">
            <article class="week-outlook-card">
              <span class="eyebrow">ESTA SEMANA</span>
              <strong>{{ weekLabel }}</strong>
              <p>{{ doneCount }} de {{ frequency }} sesiones hechas</p>
            </article>
            <article v-if="nextWeekMicrocycle" class="week-outlook-card">
              <span class="eyebrow">PRÓXIMA SEMANA</span>
              <strong
                >Semana {{ nextWeekMicrocycle.weekNumber }} ·
                {{ formattedDate(nextWeekMicrocycle.weekStart) }}</strong
              >
              <p>
                {{ frequency }} {{ frequency === 1 ? "sesión" : "sesiones"
                }}<span v-if="nextWeekMicrocycle.objective">
                  · {{ nextWeekMicrocycle.objective }}</span
                >
              </p>
            </article>
          </section>

          <section class="session-grid">
            <article
              v-for="(item, index) in weeklySessions"
              :key="item.day"
              :class="{
                'is-next': nextSessionIndex === index,
                'is-done': index < doneCount,
              }"
            >
              <span
                >SESIÓN {{ seasonSessionOffset + index + 1 }} · DÍA
                {{ index + 1 }}</span
              >
              <span
                v-if="nextSessionIndex === index"
                class="session-state-label"
                >Próxima sesión</span
              >
              <span v-else-if="index < doneCount" class="session-state-label"
                >Hecha</span
              >
              <h3>{{ item.focus }}</h3>
              <p class="session-focus">
                <template v-if="activeWeekChosenSections[item.day]">
                  Elegida:
                  <strong>{{
                    planSectionLabel(activeWeekChosenSections[item.day] || "A")
                  }}</strong>
                </template>
                <template v-else>Elige Carga o Afinamiento</template>
              </p>
              <div class="card-actions">
                <button
                  v-for="variant in item.variants"
                  :key="variant.section"
                  :class="
                    activeWeekChosenSections[item.day] === variant.section
                      ? 'primary-button'
                      : 'secondary-button'
                  "
                  type="button"
                  :aria-pressed="
                    activeWeekChosenSections[item.day] === variant.section
                  "
                  :disabled="loadingSession"
                  @click="generateSession(item.day, variant.section)"
                >
                  {{
                    loadingSession &&
                    selectedDay === item.day &&
                    selectedSection === variant.section
                      ? "Preparando…"
                      : `${variant.name} · ${formatDuration(variant.totalSeconds)} →`
                  }}
                </button>
                <button
                  class="secondary-button"
                  type="button"
                  :disabled="
                    nextSessionIndex !== index && index !== doneCount - 1
                  "
                  @click="
                    nextSessionIndex === index
                      ? setActiveWeekSessionsDone(index + 1)
                      : setActiveWeekSessionsDone(index)
                  "
                >
                  {{
                    index === doneCount - 1 && nextSessionIndex !== index
                      ? "Deshacer"
                      : "Marcar como hecha"
                  }}
                </button>
              </div>
            </article>
          </section>
        </template>

        <section class="review-section">
          <div>
            <p class="eyebrow">NOTAS SEMANALES</p>
            <h2>Seguimiento del equipo.</h2>
            <span>
              {{ seasonReviews.length }}
              {{
                seasonReviews.length === 1 ? "nota guardada" : "notas guardadas"
              }}
              en esta temporada.
            </span>
          </div>
          <div class="review-buttons">
            <button
              class="secondary-button"
              type="button"
              @click="openReviewEditor"
            >
              {{ activeWeekReview ? "Editar nota" : "Añadir nota" }}
            </button>
            <button
              class="secondary-button"
              type="button"
              :disabled="!seasonReviews.length"
              @click="openHistory"
            >
              Ver historial
            </button>
          </div>
        </section>
      </template>

      <template
        v-else-if="
          canBrowseSeason && activeTeamTab === 'assessments'
        "
      >
        <section class="panel-box">
          <p class="eyebrow">EVALUACIONES DE LA TEMPORADA</p>
          <h3>Pruebas por semana</h3>
          <article v-for="group in seasonAssessments" :key="group.week">
            <h4>Semana {{ group.week.slice(1) }}</h4>
            <ol>
              <li v-for="test in group.tests" :key="test.id">
                <strong>{{ test.name }}</strong> — {{ test.protocol }}
              </li>
            </ol>
          </article>
        </section>
      </template>

      <template
        v-else-if="canBrowseSeason && activeTeamTab === 'roster'"
      >
        <section class="panel-box roster-panel">
          <div class="section-heading">
            <div>
              <p class="eyebrow">PLANTILLA DEL EQUIPO</p>
              <h2>Jugadores</h2>
              <p class="construction-notice" role="status">
                La configuración de la plantilla está en construcción. Por
                ahora, esta vista es solo de consulta.
              </p>
              <span>
                {{ activeTeamRoster.length }}
                {{
                  activeTeamRoster.length === 1
                    ? "jugador activo"
                    : "jugadores activos"
                }}
              </span>
            </div>
          </div>
          <div v-if="activeTeamRoster.length" class="roster-grid">
            <article
              v-for="membership in activeTeamRoster"
              :key="membership.id"
              class="roster-card"
            >
              <strong>{{
                membership.player?.name || "Jugador sin nombre"
              }}</strong>
            </article>
          </div>
          <p v-else class="panel-lead">
            Todavía no hay jugadores cargados en este equipo.
          </p>
        </section>
      </template>

      <!-- PESTAÑA 2: ESTRUCTURA ANUAL -->
      <template
        v-else-if="canBrowseSeason && activeTeamTab === 'annual'"
      >
        <section class="phases-strip">
          <div class="phases-header">
            <div>
              <p class="eyebrow">ESTRUCTURA ANUAL</p>
              <h3>
                Mesociclos de la temporada (haz clic en una fase o semana)
              </h3>
            </div>
            <span
              class="phase-badge"
              :style="{ background: phaseColorFor(currentPhase.phaseOrder) }"
            >
              {{ mesocycleLabel(currentPhase) }} · Semana
              {{ currentWeekNumber }} (Carga
              {{ currentWeekContext.loadIndex }}/10{{
                currentWeekContext.isDeload ? " · Descarga" : ""
              }})
            </span>
          </div>

          <div class="phase-list">
            <article
              v-for="ph in phases"
              :key="ph.id"
              class="phase-row"
              :class="{ active: ph.id === currentPhase.id }"
              :style="{ '--phase-color': phaseColorFor(ph.phaseOrder) }"
            >
              <div class="phase-row-header">
                <span class="phase-row-title">
                  <span class="eyebrow">{{ phaseKindLabel(ph) }}</span>
                  <strong>{{ ph.name }}</strong>
                  <small>Semanas {{ ph.weekStart }}–{{ ph.weekEnd }}</small>
                </span>
                <span v-if="ph.objective" class="phase-row-objective">
                  <span>Objetivo</span>
                  {{ ph.objective }}
                  <small v-if="ph.levelMix" class="phase-row-levels">
                    Bloque por niveles (0 · I-II · III-IV):
                    <strong
                      >{{ ph.levelMix.level0 }} · {{ ph.levelMix.level12 }} ·
                      {{ ph.levelMix.level34 }} %</strong
                    >
                  </small>
                </span>
              </div>
              <div class="week-grid" aria-label="Semanas de la fase">
                <button
                  v-for="weekNumber in phaseWeekNumbers(ph)"
                  :key="weekNumber"
                  type="button"
                  class="week-cell"
                  :class="{ current: weekNumber === currentWeekNumber }"
                  :aria-current="
                    weekNumber === currentWeekNumber ? 'true' : undefined
                  "
                  @click="selectPhaseWeek(weekNumber)"
                >
                  <span class="week-cell-number">Semana {{ weekNumber }}</span>
                  <span
                    v-if="weekNumber === currentWeekNumber"
                    class="week-cell-selected"
                    >Seleccionada</span
                  >
                  <span class="week-cell-date">{{
                    annualWeekLabel(weekNumber).replace(/^Semana \d+ · /, "")
                  }}</span>
                  <span v-if="ph.type !== 'holiday'" class="week-cell-load"
                    >Carga <strong>{{ ph.load }}/10</strong></span
                  >
                  <span v-else class="week-cell-load">Receso</span>
                  <span
                    v-if="
                      ph.type === 'training' &&
                      weekNumber === ph.weekEnd &&
                      ph.load <= 4
                    "
                    class="week-cell-deload"
                  >
                    Descarga
                  </span>
                </button>
              </div>
            </article>
          </div>
        </section>
      </template>

      <button
        v-if="!reviewEditorOpen"
        class="floating-note"
        type="button"
        :aria-label="
          activeWeekReview ? 'Editar nota semanal' : 'Añadir nota semanal'
        "
        @click="openFloatingNote"
      >
        <svg
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
        >
          <path d="M12 5v14M5 12h14" />
        </svg>
      </button>

      <section v-if="reviewEditorOpen" class="note-editor">
        <div>
          <p class="eyebrow">
            {{ activeWeekReview ? "EDITAR NOTA" : "NUEVA NOTA" }}
          </p>
          <h2>Semana del {{ formattedDate(displayedWeekStart) }}.</h2>
        </div>
        <div>
          <textarea
            ref="noteInput"
            v-model="reviewDraft"
            rows="4"
            placeholder="Carga percibida, asistencia, progresos, molestias…"
          ></textarea>
          <div class="review-actions">
            <button class="back" type="button" @click="closeReviewEditor">
              Cancelar
            </button>
            <button class="primary-button" type="button" @click="saveReview">
              Guardar nota
            </button>
          </div>
        </div>
      </section>
    </section>

    <div
      v-if="historyModalOpen"
      class="modal-backdrop"
      @click.self="closeHistory"
    >
      <section
        class="history-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="history-title"
      >
        <button
          class="close"
          type="button"
          aria-label="Cerrar historial"
          @click="closeHistory"
        >
          Cerrar ×
        </button>
        <p class="eyebrow">HISTORIAL DE NOTAS</p>
        <h2 id="history-title">Seguimiento de la temporada.</h2>
        <div class="history-layout">
          <nav class="history-navigation" aria-label="Notas por semana">
            <button
              v-for="review in seasonReviews"
              :key="review.id"
              type="button"
              :class="{ active: selectedHistoryReview?.id === review.id }"
              @click="selectedHistoryReviewId = review.id"
            >
              Semana del {{ formattedDate(review.weekStart) }}
            </button>
          </nav>
          <article v-if="selectedHistoryReview" class="history-note">
            <p class="eyebrow">
              SEMANA DEL {{ formattedDate(selectedHistoryReview.weekStart) }}
            </p>
            <p>{{ selectedHistoryReview.text }}</p>
          </article>
        </div>
      </section>
    </div>

    <!-- VISTA DETALLADA DE LA SESIÓN (Bloques de tiempo + Ejercicios) -->
    <section v-if="view === 'session' && session" class="page session-page">
      <button
        class="back"
        type="button"
        @click="
          view = 'team';
          session = null;
        "
      >
        ← Volver a la semana {{ session.weekNumber }}
      </button>
      <p v-if="selectedSeasonSession" class="eyebrow">
        SESIÓN {{ selectedSeasonSession.sessionNumber }} DE LA TEMPORADA ·
        SEMANA {{ selectedSeasonSession.weekNumber }} · DÍA
        {{ selectedSeasonSession.day.replace("dia", "") }} ·
        {{ formatDuration(session.session.totalSeconds).toUpperCase() }} TOTALES
      </p>
      <p v-else class="eyebrow">
        SESIÓN · {{ formatDuration(session.session.totalSeconds).toUpperCase() }} TOTALES
      </p>
      <p class="eyebrow">
        {{ mesocycleLabel(session.phase).toUpperCase() }} ·
        {{ planSectionLabel(session.session.section).toUpperCase() }}
      </p>
      <h1>{{ session.objective }}</h1>
      <p class="session-rationale">{{ session.rationale }}</p>

      <div class="session-overview" aria-label="Resumen de la sesión">
        <div>
          <span class="eyebrow">DURACIÓN</span>
          <strong>{{ formatDuration(session.session.totalSeconds) }}</strong>
        </div>
        <div>
          <span class="eyebrow">BLOQUES</span>
          <strong>{{ session.trainingBlocks.length }}</strong>
        </div>
        <div>
          <span class="eyebrow">EJERCICIOS</span>
          <strong>{{ sessionExerciseCount }}</strong>
        </div>
      </div>

      <!-- Barra de distribución de minutos por bloque -->
      <nav class="block-jump-nav" aria-label="Navegar por bloques de la sesión">
        <span class="eyebrow">ACCESO RÁPIDO</span>
        <a
          v-for="blk in session.trainingBlocks"
          :key="`jump-${blk.id}`"
          :href="`#session-block-${blk.id}`"
        >
          {{ blk.blockOrder }} · {{ blk.name }}
        </a>
      </nav>

      <div class="timebar-wrap">
        <span class="eyebrow"> DISTRIBUCIÓN DE TIEMPO </span>
        <div class="session-timebar">
          <div
            v-for="(blk, idx) in session.trainingBlocks"
            :key="blk.id"
            :style="{
              flex: blk.seconds,
              background: blockPalette[idx % blockPalette.length],
            }"
          >
            {{ blk.name }} ({{ formatDuration(blk.seconds) }})
          </div>
        </div>
      </div>

      <div class="blocks-stack">
        <section
          v-for="blk in session.trainingBlocks"
          :key="blk.id"
          class="session-block-card"
          :id="`session-block-${blk.id}`"
          :aria-label="`Bloque ${blk.blockOrder}: ${blk.name}`"
        >
          <header class="session-block-header">
            <div>
              <span class="eyebrow"> BLOQUE {{ blk.blockOrder }} </span>
              <h2>{{ blk.name }}</h2>
              <p>{{ blk.format }}</p>
            </div>
            <strong class="block-minutes-badge">{{ formatDuration(blk.seconds) }}</strong>
          </header>

          <ol class="exercise-list">
            <li v-for="item in blk.items" :key="item.id" class="exercise-card">
              <ExerciseImages
                :exercise-id="item.exercise.id"
                :exercise-name="item.exercise.name"
              />
              <div class="exercise-content">
                <div v-if="item.category" class="exercise-meta-top">
                  <span>{{ item.category }}</span>
                </div>
                <h3>{{ item.exercise.name }}</h3>
                <strong class="dose-pill">Dosis: {{ item.dose }}</strong>
                <p v-if="item.tip" class="cue-highlight">
                  <strong>Clave del entrenador:</strong>
                  {{ item.tip }}
                </p>
                <ul v-if="item.exercise.tips.length" class="how-list">
                  <li v-for="tip in item.exercise.tips" :key="tip">
                    {{ tip }}
                  </li>
                </ul>
                <div
                  v-if="item.exercise.easier || item.exercise.harder"
                  class="progression-row"
                >
                  <span v-if="item.exercise.easier">
                    <strong>Más fácil:</strong> {{ item.exercise.easier }}
                  </span>
                  <span v-if="item.exercise.harder">
                    <strong>Más difícil:</strong> {{ item.exercise.harder }}
                  </span>
                </div>
              </div>
            </li>
          </ol>
        </section>
      </div>
    </section>
  </main>
</template>

<style>
:root {
  --bg: #f2f4f8;
  --surface: #ffffff;
  --ink: #13233a;
  --muted: #5b6b80;
  --line: #d5dde8;
  --soft: #e6edf6;
  --accent: #ff7a1a;
  --button: #13233a;
}
* {
  box-sizing: border-box;
}
body {
  margin: 0;
  background: var(--bg);
  color: var(--ink);
  font-family: Inter, ui-sans-serif, system-ui, sans-serif;
}
button,
input,
select,
textarea {
  font: inherit;
}
button {
  cursor: pointer;
}
.app-shell {
  min-height: 100vh;
}
.database-loading-overlay {
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  place-items: center;
  padding: 24px;
  background: rgba(19, 35, 58, 0.22);
  backdrop-filter: blur(3px);
}
.database-loading-card {
  display: grid;
  justify-items: center;
  gap: 10px;
  max-width: 360px;
  padding: 28px 32px;
  border: 1px solid var(--line);
  border-radius: 14px;
  background: var(--surface);
  box-shadow: 0 18px 45px rgba(19, 35, 58, 0.18);
  text-align: center;
}
.database-loading-card span:last-child {
  color: var(--muted);
  font-size: 13px;
}
.loading-spinner {
  width: 32px;
  height: 32px;
  border: 3px solid var(--line);
  border-top-color: var(--accent);
  border-radius: 50%;
  animation: database-spinner 0.8s linear infinite;
}
@keyframes database-spinner {
  to {
    transform: rotate(360deg);
  }
}
.topbar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 72px;
  padding: 0 clamp(22px, 5vw, 76px);
  border-bottom: 1px solid var(--line);
  background: rgba(255, 255, 255, 0.92);
}
.brand {
  display: flex;
  align-items: center;
  gap: 9px;
  border: 0;
  color: var(--ink);
  background: transparent;
  font:
    700 21px "Barlow Condensed",
    "Arial Narrow",
    sans-serif;
}
.brand-ball,
.coach-avatar {
  display: grid;
  place-items: center;
  border-radius: 50%;
  color: #fff;
  background: var(--accent);
}
.brand-ball {
  width: 28px;
  height: 28px;
  font-size: 14px;
}
.coach-avatar {
  width: 29px;
  height: 29px;
  background: var(--button);
  font-size: 12px;
  font-weight: 700;
}
.topbar-right {
  display: flex;
  align-items: center;
  gap: 9px;
  color: var(--muted);
  font-size: 14px;
}
.desktop-account {
  display: flex;
  align-items: center;
  gap: 9px;
}
.mobile-account {
  display: none;
}
.mobile-account,
.other-actions {
  position: relative;
}
.account-menu,
.other-actions-menu {
  position: absolute;
  right: 0;
  z-index: 5;
  display: grid;
  gap: 8px;
  min-width: 220px;
  padding: 12px;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: var(--surface);
  box-shadow: 0 8px 24px #0002;
}
.account-menu button {
  text-align: left;
}
.other-actions summary {
  cursor: pointer;
  list-style: none;
}
.other-actions summary::-webkit-details-marker {
  display: none;
}
.logout-button {
  margin-left: 8px;
  border: 0;
  border-bottom: 1px solid currentColor;
  padding: 3px 0;
  color: var(--muted);
  background: transparent;
  font-size: 12px;
}
.logout-button:hover {
  color: var(--ink);
}
.season-sessions-scroll {
  overflow-x: auto;
}

.season-sessions-table {
  width: 100%;
  border-collapse: collapse;
}

.season-sessions-table th,
.season-sessions-table td {
  padding: 8px;
  text-align: left;
  border-bottom: 1px solid currentColor;
}

.auth-page {
  max-width: 560px;
}
.auth-page h1 {
  margin: 0;
  font:
    600 clamp(38px, 6vw, 56px) / 1 "Barlow Condensed",
    "Arial Narrow",
    sans-serif;
  letter-spacing: -0.045em;
}
.auth-page > p:not(.eyebrow) {
  margin: 16px 0 28px;
  color: var(--muted);
  line-height: 1.5;
}
.login-form {
  display: grid;
  gap: 15px;
  width: min(100%, 360px);
}
.login-form label {
  display: grid;
  gap: 7px;
  color: var(--muted);
  font-size: 13px;
  font-weight: 700;
}
.login-form input {
  width: 100%;
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 11px 12px;
  color: var(--ink);
  background: var(--surface);
}
.login-form .primary-button {
  justify-self: start;
}
.page {
  width: min(1080px, calc(100% - 44px));
  margin: 0 auto;
  padding: 54px 0 90px;
}
.eyebrow {
  margin: 0 0 8px;
  color: #3f6a9a;
  font-size: 11px;
  font-weight: 750;
  letter-spacing: 0.1em;
}
.heading-row,
.team-heading {
  display: flex;
  justify-content: space-between;
  align-items: end;
  gap: 28px;
}
.heading-row h1,
.form-page h1,
.team-heading h1 {
  margin: 0;
  font:
    600 clamp(40px, 6vw, 62px) / 0.96 "Barlow Condensed",
    "Arial Narrow",
    sans-serif;
  letter-spacing: 0.01em;
}
.heading-row p,
.form-page > p,
.team-heading > div > p {
  max-width: 560px;
  color: var(--muted);
  line-height: 1.55;
}
.primary-button,
.secondary-button {
  border-radius: 8px;
  padding: 11px 14px;
  font-weight: 700;
  font-size: 13px;
}
.primary-button {
  border: 1px solid var(--button);
  color: #fff;
  background: var(--button);
}
.secondary-button {
  border: 1px solid #bcc8d8;
  color: #2a3f5c;
  background: transparent;
}
.primary-button:hover {
  background: #1e3553;
}
.danger-button {
  border-radius: 8px;
  padding: 11px 14px;
  font-weight: 700;
  font-size: 13px;
  border: 1px solid #d97c6c;
  color: #a13422;
  background: #fff5f3;
}
.danger-button:hover {
  background: #fde8e4;
}
.heading-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
}
.role-badge {
  border: 1px solid #bcc8d8;
  border-radius: 999px;
  padding: 3px 9px;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.06em;
  color: #2a3f5c;
  background: #eef3fa;
}
.role-badge.admin {
  border-color: #ff7a1a;
  color: #fff;
  background: #ff7a1a;
}
.seasons-switcher-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  margin-top: 18px;
  font-size: 12px;
  color: var(--muted);
}
.season-pill-btn {
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 5px 12px;
  font-size: 12px;
  font-weight: 700;
  color: var(--muted);
  background: var(--surface);
}
.season-pill-btn.active {
  border-color: var(--button);
  color: #fff;
  background: var(--button);
}
.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(min(100%, 275px), 1fr));
  gap: 18px;
  margin-top: 16px;
}
.team-list-summary {
  margin: 16px 0 0;
  color: var(--muted);
  font-size: 13px;
  font-weight: 700;
}
.team-search {
  display: grid;
  gap: 7px;
  max-width: 360px;
  margin-top: 30px;
  color: var(--muted);
  font-size: 13px;
  font-weight: 700;
}
.team-search input {
  width: 100%;
  padding: 11px 12px;
  border: 1px solid var(--line);
  border-radius: 8px;
  color: var(--ink);
  background: var(--surface);
}
.season-progress {
  display: grid;
  gap: 8px;
  margin: 18px 0;
  color: var(--muted);
  font-size: 13px;
}
.season-progress div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
}
.season-progress progress {
  width: 100%;
  height: 10px;
  accent-color: var(--button);
}
.session-grid article.is-done {
  background: #eef0f4;
  border-color: #d3d8e0;
}
.week-outlook {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 14px;
  margin: 18px 0 24px;
}
.week-outlook-card {
  display: grid;
  gap: 6px;
  padding: 16px 18px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
}
.week-outlook-card strong {
  font-size: 17px;
}
.week-outlook-card p {
  margin: 0;
  color: var(--muted);
  font-size: 14px;
}
.computed-field {
  display: grid;
  gap: 7px;
  color: var(--muted);
  font-size: 13px;
  font-weight: 700;
}
.computed-field strong {
  padding: 11px 12px;
  border: 1px dashed var(--line);
  border-radius: 8px;
  color: var(--ink);
  background: var(--soft);
  font-size: 15px;
}
.computed-field small {
  font-weight: 400;
}
.date-field {
  position: relative;
  display: flex;
  gap: 6px;
  align-items: center;
}
.date-field input[type="text"] {
  flex: 1;
  min-width: 0;
}
.date-picker-button {
  flex: none;
  padding: 8px 10px;
  border: 1px solid #bcc8d8;
  border-radius: 8px;
  background: transparent;
  cursor: pointer;
}
.visually-hidden-picker {
  position: absolute;
  right: 0;
  bottom: 0;
  width: 1px;
  height: 1px;
  opacity: 0;
  pointer-events: none;
}
.floating-note {
  display: none;
}
.team-card {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 270px;
  padding: 22px;
  border: 1px solid var(--line);
  border-radius: 13px;
  color: var(--ink);
  background: var(--surface);
  text-align: left;
  transition:
    transform 0.18s,
    border-color 0.18s;
}
.team-card-main::after {
  content: "";
  position: absolute;
  inset: 0;
}
.team-card-footer {
  position: relative;
  z-index: 1;
  pointer-events: none;
}
.team-card-footer button {
  pointer-events: auto;
}
.team-card-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.team-card-top .team-avatar {
  display: grid;
  place-items: center;
  width: 38px;
  height: 38px;
  border-radius: 50%;
  color: white;
  background: var(--button);
  font-size: 13px;
}
.team-card.is-archived {
  opacity: 0.82;
  background: #f3f5f9;
}
.team-card:hover {
  transform: translateY(-3px);
  border-color: #8aa0b8;
}
.team-status {
  display: inline-block;
  border-radius: 999px;
  padding: 5px 9px;
  background: #edf2f9;
}
.team-status.team-status-archived {
  color: #6b4f36;
  background: #f5ede2;
}
.team-card-top span,
.team-card em {
  color: #5f7491;
  font-size: 11px;
  font-style: normal;
  font-weight: 700;
  letter-spacing: 0.06em;
}
.team-card-main {
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 8px;
  padding: 0;
  border: 0;
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: pointer;
}
.team-card h2 {
  margin: 5px 0 0;
  font:
    600 27px "Barlow Condensed",
    "Arial Narrow",
    sans-serif;
  letter-spacing: 0.01em;
}
.team-card p {
  margin: 0;
  color: var(--muted);
  font-size: 13px;
}
.team-card-meta {
  display: grid;
  gap: 6px;
  margin-top: auto;
  padding-top: 13px;
  border-top: 1px solid var(--line);
}
.team-card small {
  color: var(--muted);
}
.team-card em {
  margin-top: 10px;
  color: var(--accent);
}
.team-card-footer {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 8px;
  padding-top: 10px;
  border-top: 1px dashed var(--line);
}
.card-mini-btn {
  border: 1px solid #cdd6e2;
  border-radius: 6px;
  padding: 5px 9px;
  font-size: 11px;
  font-weight: 700;
  color: #2a3f5c;
  background: #f4f7fb;
}
.card-mini-btn:hover {
  background: #e5ebf3;
}
.card-mini-btn.restore {
  border-color: #5f7491;
  color: #13233a;
}
.card-mini-btn.danger {
  border-color: #f0a77f;
  color: #a13422;
  background: #fff5f3;
}
.card-mini-btn.danger:hover {
  background: #fde8e4;
}
.back,
.close {
  border: 0;
  padding: 0;
  color: #3d5a7a;
  background: transparent;
  text-decoration: underline;
}
.form-page {
  width: min(680px, calc(100% - 44px));
}
.form-page .back {
  margin-bottom: 30px;
}
.form-page form {
  display: grid;
  gap: 19px;
  margin-top: 28px;
  padding: 24px;
  border: 1px solid var(--line);
  border-radius: 13px;
  background: var(--surface);
}
.form-page label {
  display: grid;
  gap: 7px;
  color: #2f4663;
  font-size: 13px;
  font-weight: 700;
}
.form-page label small,
legend small {
  color: var(--muted);
  font-size: 11px;
  font-weight: 500;
}
.form-page input,
.form-page select,
.form-page textarea,
.review-section textarea {
  width: 100%;
  border: 1px solid #cdd6e2;
  border-radius: 8px;
  padding: 11px;
  color: var(--ink);
  background: #ffffff;
  resize: vertical;
}
.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 15px;
}
fieldset {
  margin: 0;
  padding: 0;
  border: 0;
}
legend {
  margin-bottom: 10px;
  color: #2f4663;
  font-size: 13px;
  font-weight: 700;
}
.day-pills {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
}
.day-pills input {
  position: absolute;
  opacity: 0;
}
.day-pills span {
  display: block;
  border: 1px solid #cdd6e2;
  border-radius: 999px;
  padding: 8px 10px;
  color: var(--muted);
  font-size: 12px;
}
.day-pills input:checked + span {
  border-color: var(--button);
  color: #fff;
  background: var(--button);
}
.day-pills input:disabled + span {
  opacity: 0.42;
}
.team-page .back {
  margin-bottom: 24px;
}

.season-summary {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  overflow: hidden;
  margin: 26px 0;
  border: 1px solid var(--line);
  border-radius: 12px;
}
.season-summary div {
  display: grid;
  gap: 6px;
  padding: 16px;
  background: var(--soft);
}
.season-summary div + div {
  border-left: 1px solid var(--line);
}
.season-summary span {
  color: #5f7491;
  font-size: 10px;
  font-weight: 750;
  letter-spacing: 0.08em;
}
.season-summary strong {
  font:
    600 16px "Barlow Condensed",
    "Arial Narrow",
    sans-serif;
}

/* Mesociclos de la temporada */
.phases-strip {
  margin: 22px 0 30px;
  padding: 18px;
  border: 1px solid var(--line);
  border-radius: 13px;
  background: var(--surface);
}
.phases-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 14px;
}
.phases-header h3 {
  margin: 0;
  font:
    600 20px "Barlow Condensed",
    "Arial Narrow",
    sans-serif;
}
.phase-badge {
  border-radius: 999px;
  padding: 6px 12px;
  color: #fff;
  font-size: 12px;
  font-weight: 700;
}
.phase-list {
  display: grid;
  gap: 12px;
}
.phase-row {
  overflow: hidden;
  border: 1px solid var(--line);
  border-left: 4px solid var(--phase-color);
  border-radius: 11px;
  background: var(--bg);
}
.phase-row.active {
  border-color: var(--button);
  border-left-color: var(--phase-color);
  background: var(--soft);
}
.phase-row-header {
  display: grid;
  grid-template-columns: minmax(180px, 0.9fr) minmax(220px, 1.5fr) auto;
  align-items: center;
  gap: 18px;
  width: 100%;
  padding: 15px 18px 13px;
  border: 0;
  border-bottom: 1px solid var(--line);
  color: var(--ink);
  background: transparent;
  text-align: left;
}
.phase-row-title,
.phase-row-objective {
  display: grid;
  gap: 4px;
}
.phase-row-title strong {
  font-size: 14px;
}
.phase-row-title small,
.phase-row-objective {
  color: var(--muted);
  font-size: 12px;
}
.phase-row-levels strong {
  color: var(--ink);
}
.phase-row-objective span {
  color: #5f7491;
  font-size: 10px;
  font-weight: 750;
  letter-spacing: 0.08em;
  text-transform: uppercase;
}
.week-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(145px, 1fr));
  gap: 8px;
  padding: 12px 14px 14px;
}
.week-cell {
  display: grid;
  gap: 4px;
  min-height: 78px;
  padding: 10px 11px;
  border: 1px solid #cdd6e2;
  border-radius: 7px;
  color: var(--ink);
  background: var(--surface);
  text-align: left;
}
.week-cell:hover {
  border-color: var(--accent);
  background: #f7f9fd;
}
.week-cell.current {
  border-color: var(--accent);
  box-shadow: inset 3px 0 0 var(--accent);
  background: #e6edf6;
}
.week-cell-number {
  font-size: 12px;
  font-weight: 800;
}
.week-cell-date {
  color: var(--muted);
  font-size: 11px;
  line-height: 1.25;
}
.week-cell-load,
.week-cell-load strong {
  color: var(--ink);
}
.week-cell-deload {
  justify-self: start;
  margin-top: 2px;
  padding: 2px 6px;
  border-radius: 4px;
  color: #9c4c21;
  background: #ffe9d6;
  font-size: 10px;
  font-weight: 800;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}

/* Subtabs */
.subtabs {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 26px;
  border-bottom: 1px solid var(--line);
  padding-bottom: 12px;
}
.subtabs button {
  border: 1px solid var(--line);
  border-radius: 8px;
  padding: 9px 14px;
  background: var(--surface);
  color: var(--muted);
  font-size: 13px;
  font-weight: 700;
}
.subtabs button.active {
  border-color: var(--button);
  background: var(--button);
  color: #fff;
}

.section-heading h2,
.review-section h2 {
  margin: 0;
  font:
    600 32px "Barlow Condensed",
    "Arial Narrow",
    sans-serif;
  letter-spacing: 0.01em;
}
.section-heading {
  display: flex;
  align-items: end;
  justify-content: space-between;
  gap: 18px;
}
.section-heading span,
.review-section span {
  color: var(--muted);
  font-size: 13px;
}
.phase-rules-banner {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin: 16px 0 6px;
}
.rule-chip {
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 5px 11px;
  background: var(--surface);
  font-size: 12px;
  font-weight: 600;
  color: var(--ink);
}
.plio-chip {
  background: var(--soft);
  border-color: #bccbdc;
}
.week-navigation {
  display: flex;
  flex: 0 0 auto;
  gap: 8px;
}
.week-navigation button {
  border: 1px solid var(--line);
  border-radius: 7px;
  padding: 8px 10px;
  color: var(--ink);
  background: var(--surface);
  font-size: 12px;
  font-weight: 700;
}
.week-navigation button:disabled {
  cursor: not-allowed;
  opacity: 0.45;
}
.session-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin: 20px 0 46px;
}
.session-grid article {
  display: grid;
  gap: 10px;
  min-height: 215px;
  padding: 18px;
  border: 1px solid var(--line);
  border-radius: 11px;
  background: var(--surface);
}
.session-grid article > span {
  color: #5f7491;
  font-size: 10px;
  font-weight: 750;
  letter-spacing: 0.08em;
}
.session-grid h3 {
  margin: 0;
  font:
    600 22px "Barlow Condensed",
    "Arial Narrow",
    sans-serif;
}
.session-focus {
  color: var(--ink) !important;
  font-weight: 600;
}
.session-grid p {
  margin: 0;
  color: var(--muted);
  font-size: 13px;
}
.card-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  align-self: end;
  margin-top: 6px;
}
.card-actions button {
  padding: 8px 11px;
  font-size: 12px;
}
.card-actions button:disabled {
  cursor: not-allowed;
  opacity: 0.45;
}
.holiday-fieldset > p {
  margin: 4px 0 0;
  color: var(--muted);
  font-size: 13px;
}
.holiday-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(210px, 1fr));
  gap: 10px;
  margin-top: 14px;
}
.holiday-option {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 12px 14px;
  border: 1px solid var(--line);
  border-radius: 10px;
  background: var(--surface);
  cursor: pointer;
}
.holiday-option:has(input:checked) {
  border-color: var(--accent);
  background: #fff6ef;
}
.holiday-option input {
  flex: none;
  margin-top: 3px;
}
.holiday-option-text {
  display: grid;
  gap: 2px;
  color: var(--ink);
  font-size: 13px;
  line-height: 1.35;
}
.holiday-option-text em {
  color: var(--muted);
  font-size: 12px;
  font-style: normal;
}
.holiday-actions {
  display: flex;
  justify-content: flex-end;
  margin-top: 18px;
  padding-top: 16px;
  border-top: 1px dashed var(--line);
}
.holiday-notice-card {
  margin: 20px 0 42px;
  padding: 24px;
  border: 1px dashed #8a93a5;
  border-radius: 12px;
  background: var(--surface);
}
.holiday-notice-card h3 {
  margin: 4px 0 8px;
  font:
    600 24px "Barlow Condensed",
    "Arial Narrow",
    sans-serif;
}

/* Team detail panels */
.panel-box {
  padding: 20px;
  border: 1px solid var(--line);
  border-radius: 12px;
  background: var(--surface);
}
.panel-box h2 {
  margin: 0 0 6px;
  font:
    600 26px "Barlow Condensed",
    "Arial Narrow",
    sans-serif;
}
.panel-lead {
  margin: 0 0 16px;
  color: var(--muted);
  font-size: 13px;
}
.roster-panel {
  margin-bottom: 48px;
}
.roster-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}
.roster-card {
  display: grid;
  gap: 4px;
  padding: 14px;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: var(--bg);
}
.roster-card small {
  color: var(--muted);
  font-size: 11px;
}
.review-section {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: 24px;
  padding: 24px;
  border-radius: 13px;
  background: var(--soft);
}
.review-section > div:last-child {
  display: grid;
  gap: 10px;
}
.review-buttons {
  align-content: center;
  justify-items: end;
}
.note-editor {
  display: grid;
  grid-template-columns: 0.8fr 1.2fr;
  gap: 24px;
  margin-top: 14px;
  padding: 24px;
  border: 1px solid var(--line);
  border-radius: 13px;
  background: var(--surface);
}
.note-editor h2 {
  margin: 0;
  font:
    600 28px "Barlow Condensed",
    "Arial Narrow",
    sans-serif;
  letter-spacing: 0.01em;
}
.note-editor > div:last-child {
  display: grid;
  gap: 10px;
}
.note-editor textarea {
  width: 100%;
  border: 1px solid #cdd6e2;
  border-radius: 8px;
  padding: 11px;
  color: var(--ink);
  background: #ffffff;
  resize: vertical;
}
.review-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 15px;
}
.modal-backdrop {
  position: fixed;
  z-index: 20;
  inset: 0;
  display: grid;
  place-items: center;
  padding: 20px;
  background: rgba(14, 28, 46, 0.46);
}
.history-modal {
  width: min(760px, 100%);
  max-height: min(700px, calc(100vh - 40px));
  overflow: auto;
  padding: 25px;
  border-radius: 14px;
  background: var(--surface);
  box-shadow: 0 24px 80px rgba(12, 26, 44, 0.28);
}
.history-modal .close {
  float: right;
}
.history-modal h2 {
  margin: 0;
  font:
    600 34px "Barlow Condensed",
    "Arial Narrow",
    sans-serif;
  letter-spacing: -0.045em;
}
.history-layout {
  display: grid;
  grid-template-columns: 190px 1fr;
  gap: 22px;
  margin-top: 25px;
}
.history-navigation {
  display: grid;
  align-content: start;
  gap: 7px;
}
.history-navigation button {
  border: 1px solid var(--line);
  border-radius: 7px;
  padding: 10px;
  color: var(--ink);
  background: transparent;
  text-align: left;
  font-size: 12px;
  font-weight: 700;
}
.history-navigation button.active {
  border-color: var(--button);
  color: #fff;
  background: var(--button);
}
.history-note {
  min-height: 180px;
  padding: 18px;
  border-radius: 10px;
  background: var(--soft);
}
.history-note > p:last-child {
  margin: 8px 0 0;
  line-height: 1.55;
}

/* Vista de sesión por bloques */
.session-page {
  width: min(1080px, calc(100% - 44px));
}
.session-page .back {
  display: inline-block;
  margin-bottom: 28px;
}
.session-page > h1 {
  margin: 0;
  font:
    600 clamp(36px, 6vw, 52px) / 0.98 "Barlow Condensed",
    "Arial Narrow",
    sans-serif;
  letter-spacing: 0.01em;
}
.session-rationale {
  max-width: 680px;
  margin: 12px 0 24px;
  color: var(--muted);
  line-height: 1.55;
}
.timebar-wrap {
  margin-bottom: 26px;
}
.session-timebar {
  display: flex;
  height: 34px;
  border-radius: 8px;
  overflow: hidden;
  border: 1px solid var(--line);
  margin-top: 6px;
}
.session-timebar div {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 8px;
  color: #fff;
  min-width: max-content;
  font-size: 11.5px;
  font-weight: 700;
  white-space: nowrap;
  overflow: hidden;
}
.blocks-stack {
  display: grid;
  gap: 24px;
}
.session-block-card {
  border: 1px solid var(--line);
  border-radius: 13px;
  overflow: hidden;
  background: var(--surface);
}
.session-block-header {
  display: flex;
  justify-content: space-between;
  align-items: start;
  gap: 16px;
  padding: 16px 20px;
  background: var(--soft);
  border-bottom: 1px solid var(--line);
}
.session-block-header h2 {
  margin: 2px 0 4px;
  font:
    600 24px "Barlow Condensed",
    "Arial Narrow",
    sans-serif;
}
.session-block-header p {
  margin: 0;
  color: var(--muted);
  font-size: 13px;
}
.block-minutes-badge {
  border-radius: 8px;
  padding: 6px 10px;
  background: var(--button);
  color: #fff;
  font-size: 13px;
}
.exercise-list {
  display: grid;
  gap: 12px;
  margin: 0;
  padding: 16px;
  list-style: none;
}
.exercise-card {
  display: grid;
  grid-template-columns: minmax(220px, 38%) 1fr;
  overflow: hidden;
  border: 1px solid var(--line);
  border-radius: 11px;
  background: #ffffff;
}
.exercise-content {
  padding: 14px 18px;
  display: grid;
  gap: 6px;
}
.exercise-meta-top {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 8px;
  color: #5f7491;
  font-size: 11px;
  font-weight: 750;
}
.exercise-meta-top code {
  font-weight: 600;
  color: var(--muted);
}
.exercise-content h3 {
  margin: 0;
  font:
    600 21px "Barlow Condensed",
    "Arial Narrow",
    sans-serif;
}
.dose-pill {
  display: inline-block;
  justify-self: start;
  border-radius: 6px;
  padding: 3px 8px;
  background: #ffe9d6;
  color: #b5431b;
  font-size: 12.5px;
}
.cue-highlight {
  margin: 2px 0;
  font-size: 13px;
  color: var(--ink);
}
.how-list {
  margin: 0;
  padding-left: 18px;
  color: var(--muted);
  font-size: 12.5px;
  line-height: 1.45;
}
.progression-row {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  padding-top: 6px;
  border-top: 1px solid var(--line);
  font-size: 12px;
  color: var(--muted);
}
.error {
  color: #be4527;
}
.data-unavailable-banner {
  display: flex;
  align-items: center;
  gap: 12px;
  margin: 16px auto 0;
  padding: 12px 16px;
  max-width: 1320px;
  border: 1px solid #f5bf94;
  border-radius: 10px;
  color: #7f321f;
  background: #fff4ea;
}
.data-unavailable-banner span {
  flex: 1;
  font-size: 13px;
}
.empty-state {
  margin-top: 34px;
  padding: 35px;
  border: 1px dashed #b7c4d6;
  border-radius: 13px;
  text-align: center;
}
.empty-state h2 {
  font:
    600 28px "Barlow Condensed",
    "Arial Narrow",
    sans-serif;
}
.connection-status {
  display: inline-flex;
  align-items: baseline;
  gap: 5px;
  color: #8d4d37;
  font-size: 12px;
  font-weight: 700;
}
.connection-status.connected {
  color: #2a3f5c;
}
.connection-status small {
  color: var(--muted);
  font-weight: 500;
}
.refresh-button {
  border: 1px solid var(--line);
  border-radius: 7px;
  padding: 6px 9px;
  color: var(--button);
  background: var(--surface);
  font-size: 12px;
  font-weight: 700;
}
.refresh-button:hover {
  border-color: var(--button);
  background: var(--soft);
}
.construction-notice {
  max-width: 48ch;
  margin: 8px 0 0;
  color: var(--muted);
  font-size: 13px;
  line-height: 1.45;
}
.microcycle-status {
  color: #3d5a7a !important;
  font-size: 12px !important;
}
.session-grid article.is-next {
  border-color: var(--accent);
  box-shadow: 0 0 0 3px rgba(255, 122, 26, 0.14);
}
.session-state-label {
  justify-self: start;
  border-radius: 999px;
  padding: 4px 8px;
  color: #9c4c21 !important;
  background: #ffe9d6;
  font-size: 10px !important;
  letter-spacing: 0.04em;
  text-transform: uppercase;
}
.week-cell-selected {
  justify-self: start;
  border-radius: 4px;
  padding: 2px 5px;
  color: var(--button);
  background: var(--soft);
  font-size: 10px;
  font-weight: 800;
}
.block-jump-nav {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 7px;
  margin: 0 0 22px;
  padding: 10px 12px;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: var(--surface);
}
.block-jump-nav .eyebrow {
  margin: 0 5px 0 0;
}
.block-jump-nav a {
  border: 1px solid var(--line);
  border-radius: 999px;
  padding: 6px 9px;
  color: var(--button);
  background: var(--soft);
  font-size: 12px;
  font-weight: 700;
  text-decoration: none;
}
.block-jump-nav a:hover {
  border-color: var(--accent);
}
.weekly-next-session {
  display: grid;
  gap: 5px;
  margin: 20px 0 12px;
  padding: 14px 16px;
  border-left: 4px solid var(--accent);
  border-radius: 8px;
  background: #ffe9d6;
}
.weekly-next-session strong {
  color: #7c3f24;
  font-size: 15px;
}
.session-overview {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
  margin: 20px 0 14px;
}
.session-overview > div {
  display: grid;
  gap: 4px;
  min-height: 66px;
  padding: 12px 14px;
  border: 1px solid var(--line);
  border-radius: 9px;
  background: var(--surface);
}
.session-overview strong {
  color: var(--button);
  font-size: 18px;
}
.session-block-card {
  scroll-margin-top: 150px;
}
button:focus-visible,
summary:focus-visible,
a:focus-visible,
input:focus-visible,
select:focus-visible,
textarea:focus-visible {
  outline: 3px solid rgba(255, 122, 26, 0.65);
  outline-offset: 2px;
}
@media (max-width: 820px) {
  .page {
    padding-top: 36px;
  }
  .heading-row,
  .team-heading,
  .section-heading,
  .review-section,
  .note-editor,
  .season-summary,
  .phase-row-header {
    grid-template-columns: 1fr;
    display: grid;
    align-items: start;
  }
  .season-summary div + div {
    border-top: 1px solid var(--line);
    border-left: 0;
  }
  .session-grid,
  .roster-grid {
    grid-template-columns: 1fr;
  }
  .data-unavailable-banner {
    align-items: flex-start;
    flex-direction: column;
  }
  .form-grid {
    grid-template-columns: 1fr;
  }
  .topbar {
    padding: 0 22px;
  }
  .exercise-card {
    grid-template-columns: 1fr;
  }
  .review-buttons {
    justify-items: start;
  }
  .history-layout {
    grid-template-columns: 1fr;
  }
}
@media (max-width: 520px) {
  .floating-note {
    position: fixed;
    right: max(18px, env(safe-area-inset-right));
    bottom: max(18px, env(safe-area-inset-bottom));
    z-index: 10;
    display: grid;
    place-items: center;
    width: 54px;
    height: 54px;
    border: 0;
    border-radius: 50%;
    color: #fff;
    background: var(--button);
    box-shadow: 0 4px 16px #0003;
  }
  .topbar {
    height: auto;
    min-height: 64px;
    padding: 12px 14px;
  }
  .topbar-right {
    gap: 6px;
    font-size: 12px;
  }
  .desktop-account,
  .is-signed-in .topbar-right > .connection-status,
  .is-signed-in .topbar-right > .refresh-button {
    display: none;
  }
  .mobile-account {
    display: block;
  }
  .mobile-account summary {
    display: grid;
    place-items: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    color: #fff;
    background: var(--button);
    cursor: pointer;
    list-style: none;
  }
  .mobile-account summary::-webkit-details-marker {
    display: none;
  }
  .other-actions {
    width: 100%;
  }
  .heading-actions,
  .heading-actions > button,
  .week-navigation,
  .week-navigation button {
    width: 100%;
  }
  .week-navigation,
  .heading-actions {
    display: grid;
  }
  .session-grid article {
    min-height: auto;
  }
  .week-grid {
    grid-template-columns: 1fr 1fr;
    padding: 10px;
  }
  .week-cell {
    min-height: 92px;
    padding: 9px;
  }
  .block-jump-nav {
    align-items: stretch;
    flex-direction: column;
  }
  .session-overview {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
  .session-overview > div:last-child {
    grid-column: 1 / -1;
  }
  .block-jump-nav a {
    text-align: center;
  }
  .session-block-header h2 {
    font-size: 21px;
  }
  .session-timebar div {
    min-width: 0;
    font-size: 10px;
  }
}
h1,
h2,
.brand {
  font-family: "Barlow Condensed", "Arial Narrow", sans-serif;
  text-transform: uppercase;
  letter-spacing: 0.01em;
}
</style>

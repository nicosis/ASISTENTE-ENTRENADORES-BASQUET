import {
  type AgeCategory,
  type HydratedSessionBlock,
  type PlanSessionRecord,
  type MesocycleRecord,
  type MacrocycleRecord,
  type TrainingDay,
} from "~/shared/training";

export type DayId = TrainingDay;
export type View =
  | "home"
  | "team"
  | "create-team"
  | "create-season"
  | "session";
export type TeamTab = "week" | "annual" | "assessments" | "roster";
export type CoachRole = "admin" | "coach";
export type TeamStatus = "active" | "archived";

export interface CoachProfile {
  id: string;
  name: string;
  role: CoachRole;
}

export interface Player {
  id: string;
  name: string;
}

export interface TeamPlayer {
  id: string;
  teamId: string;
  playerId: string;
  status: "active" | "inactive";
}

export interface TeamCoach {
  id: string;
  teamId: string;
  coachId: string;
  role: "owner" | "editor" | "viewer";
}

export interface Season {
  id: string;
  teamId: string;
  macrocycleId?: string;
  name: string;
  ageCategory: AgeCategory;
  startsAt: string;
  frequency: 1 | 2 | 3;
  /** Monday ISO dates of the holiday weeks; stored as rows of `season_holidays`. */
  holidayWeeks?: string[];
  context: string;
  status: "active" | "closed";
}

export interface Team {
  id: string;
  name: string;
  club: string;
  status: TeamStatus;
}

export interface WeeklyReview {
  id: string;
  /** Week it belongs to (`season_weeks.id`). */
  seasonWeekId: string;
  text: string;
}

export interface GeneratedSessionResponse {
  plan: MacrocycleRecord;
  phase: MesocycleRecord;
  weekNumber: number;
  weekInPhase: number;
  loadIndex: number;
  isDeload: boolean;
  session: PlanSessionRecord;
  objective: string;
  duration: number;
  rationale: string;
  trainingBlocks: HydratedSessionBlock[];
}

export interface SelectOption<T extends string> {
  value: T;
  label: string;
}

export const ageCategoryOptions: SelectOption<AgeCategory>[] = [
  { value: "alevin", label: "Alevín (U12)" },
  { value: "infantil", label: "Infantil (U14)" },
  { value: "cadete", label: "Cadete (U16)" },
  { value: "juvenil", label: "Juvenil (U18)" },
];

export const blockPalette: string[] = [
  "#69806f",
  "#e66b48",
  "#203d30",
  "#3b8f7f",
  "#7a5cc4",
];

export const weekdays: string[] = [
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
];

export function isAgeCategory(value: unknown): value is AgeCategory {
  return (
    value === "alevin" ||
    value === "infantil" ||
    value === "cadete" ||
    value === "juvenil"
  );
}

export function isTeamStatus(value: unknown): value is TeamStatus {
  return value === "active" || value === "archived";
}

export function asLocalDate(value: unknown): Date {
  if (value instanceof Date) return new Date(value.getTime());

  if (typeof value === "number" && Number.isFinite(value)) {
    const googleEpoch = Date.UTC(1899, 11, 30);
    const utcDate = new Date(googleEpoch + value * 86_400_000);
    return new Date(
      utcDate.getUTCFullYear(),
      utcDate.getUTCMonth(),
      utcDate.getUTCDate(),
    );
  }

  if (typeof value !== "string") return new Date(Number.NaN);

  const normalized = value.trim();
  const isoDate = /^(\d{4})-(\d{2})-(\d{2})$/.exec(normalized);
  if (isoDate) {
    return new Date(
      Number(isoDate[1]),
      Number(isoDate[2]) - 1,
      Number(isoDate[3]),
    );
  }

  const localizedDate = /^(\d{1,2})[\/-](\d{1,2})[\/-](\d{4})$/.exec(normalized);
  if (localizedDate) {
    return new Date(
      Number(localizedDate[3]),
      Number(localizedDate[2]) - 1,
      Number(localizedDate[1]),
    );
  }

  return new Date(normalized);
}

export function dateKey(date: Date): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

export function addDays(value: string, amount: number): string {
  const date = asLocalDate(value);
  date.setDate(date.getDate() + amount);
  return dateKey(date);
}

export function mondayFor(value: string): string {
  const date = asLocalDate(value);
  date.setDate(date.getDate() - ((date.getDay() + 6) % 7));
  return dateKey(date);
}

export function categoryLabelFor(ageCategory: AgeCategory): string {
  return ageCategoryOptions.find((item) => item.value === ageCategory)?.label || "Cadete (U16)";
}

export function coachIdFor(name: string): string {
  const hash = Array.from(name.trim().toUpperCase()).reduce(
    (acc, ch) => (acc * 31 + ch.charCodeAt(0)) % 9999,
    0,
  );
  return `ENT${String(Math.max(1, hash)).padStart(4, "0")}`;
}

export function nextId(
  prefix: string,
  existing: string[],
  digits = 4,
): string {
  const maxNum = existing.reduce((max, id) => {
    const match = id.match(/(\d+)$/);
    const num = match ? Number.parseInt(match[1] || "0", 10) : 0;
    return Number.isFinite(num) && num > max ? num : max;
  }, 0);
  return `${prefix.slice(0, 3).toUpperCase()}${String(maxNum + 1).padStart(digits, "0")}`;
}

export function nextMicrocycleId(existing: string[]): string {
  return nextId('MIC', existing, 6)
}

export function formattedDate(value: string): string {
  const date = asLocalDate(value);
  if (Number.isNaN(date.getTime())) return "Fecha no disponible";

  return new Intl.DateTimeFormat("es-ES", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
    .format(date)
    .replace(".", "");
}

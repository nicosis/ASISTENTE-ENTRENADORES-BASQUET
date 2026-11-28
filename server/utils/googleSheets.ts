import { createSign } from 'node:crypto'
import { sheetRangeWithHeader } from './sheetRanges.ts'
import {
  type AgeCategory,
  type ExerciseRecord,
  type Frequency,
  type MicrocycleRecord,
  type PhaseType,
  type PlanItemRecord,
  type MesocycleRecord,
  type MacrocycleRecord,
  type TestRecord,
  type TrainingCatalogTables,
  type TrainingDay,
} from '../../app/shared/training.ts'
import type { SeasonSessionRecord } from '../../app/shared/seasonSessions.ts'
import { parsePlanSection } from '../../app/shared/planSection.ts'

export interface GoogleSheetsCredentials {
  spreadsheetId: string
  clientEmail: string
  privateKey: string
}

export interface SheetCoachInput {
  id: string
  name: string
  role: 'admin' | 'coach'
}

export interface SheetPlayerInput {
  id: string
  name: string
}

export interface SheetTeamPlayerInput {
  id: string
  teamId: string
  playerId: string
  status: 'active' | 'inactive'
}

export interface SheetTeamInput {
  id: string
  name: string
  club: string
  status: 'active' | 'archived'
}

export interface SheetTeamCoachInput {
  id: string
  teamId: string
  coachId: string
  role: 'owner' | 'editor' | 'viewer'
}

export interface SheetSeasonInput {
  id: string
  teamId: string
  macrocycleId?: string
  name: string
  ageCategory: AgeCategory
  startsAt: string
  frequency: Frequency
  /** Monday ISO dates of the holiday weeks; stored as rows of `season_holidays`. */
  holidayWeeks?: string[]
  context: string
  status: 'active' | 'closed'
}

export interface SheetWeeklyReviewInput {
  id: string
  seasonWeekId: string
  text: string
}

export type SheetMicrocycleInput = MicrocycleRecord
export type SheetSeasonSessionInput = SeasonSessionRecord

export interface OperationalTablesPayload {
  coaches?: SheetCoachInput[]
  teams?: SheetTeamInput[]
  teamCoaches?: SheetTeamCoachInput[]
  players?: SheetPlayerInput[]
  teamPlayers?: SheetTeamPlayerInput[]
  seasons?: SheetSeasonInput[]
  reviews?: SheetWeeklyReviewInput[]
  microcycles?: SheetMicrocycleInput[]
  seasonSessions?: SheetSeasonSessionInput[]
}

export interface SheetsDatabaseSnapshot {
  source: 'google-sheets'
  fetchedAt: string
  spreadsheetId: string
  spreadsheetUrl: string
  catalog: TrainingCatalogTables
  operational: {
    coaches: SheetCoachInput[]
    teams: SheetTeamInput[]
    teamCoaches: SheetTeamCoachInput[]
    players: SheetPlayerInput[]
    teamPlayers: SheetTeamPlayerInput[]
    seasons: SheetSeasonInput[]
    reviews: SheetWeeklyReviewInput[]
    microcycles: SheetMicrocycleInput[]
    seasonSessions: SheetSeasonSessionInput[]
  }
}

interface GoogleTokenResponse {
  access_token?: string
  error?: string
  error_description?: string
}

interface SheetProperties {
  sheetId?: number
  title?: string
  gridProperties?: {
    rowCount?: number
    columnCount?: number
  }
}

interface SpreadsheetMetadata {
  spreadsheetId?: string
  properties?: {
    title?: string
  }
  sheets?: Array<{
    properties?: SheetProperties
  }>
  error?: {
    message?: string
  }
}

export interface SheetTableDefinition {
  title: string
  headers: string[]
  rows: Array<Array<string | number>>
  rgbColor: { red: number; green: number; blue: number }
}

export interface SyncSheetsResult {
  spreadsheetId: string
  spreadsheetTitle: string
  spreadsheetUrl: string
  syncedTables: Array<{
    table: string
    rowCount: number
  }>
}

const SHEET_TITLES = {
  planTemplates: 'plan_templates',
  planPhases: 'plan_phases',
  plan: 'plan',
  ejercicios: 'ejercicios',
  planTests: 'plan_tests',
  coaches: 'coaches',
  teams: 'teams',
  teamCoaches: 'team_coaches',
  players: 'players',
  teamPlayers: 'team_players',
  seasons: 'seasons',
  seasonHolidays: 'season_holidays',
  seasonWeeks: 'season_weeks',
  seasonSessions: 'season_sessions',
  weeklyReviews: 'weekly_reviews',
} as const

type SheetKey = keyof typeof SHEET_TITLES



function findExistingSheetTitle(
  key: SheetKey,
  existingTitles: ReadonlySet<string>,
): string | undefined {
  const title = SHEET_TITLES[key]
  return existingTitles.has(title) ? title : undefined
}


function normalizePrivateKey(rawKey: string): string {
  return rawKey.replace(/\\n/g, '\n').trim()
}

async function readJsonBody<T = unknown>(res: Response): Promise<T> {
  if (res.ok) return (await res.json()) as T
  return (await res.json().catch(() => ({}))) as T
}

export async function getGoogleAccessToken(
  credentials: GoogleSheetsCredentials,
): Promise<string> {
  const now = Math.floor(Date.now() / 1000)
  const header = Buffer.from(
    JSON.stringify({ alg: 'RS256', typ: 'JWT' }),
  ).toString('base64url')
  const payload = Buffer.from(
    JSON.stringify({
      iss: credentials.clientEmail,
      scope: 'https://www.googleapis.com/auth/spreadsheets',
      aud: 'https://oauth2.googleapis.com/token',
      exp: now + 3600,
      iat: now,
    }),
  ).toString('base64url')

  const signer = createSign('RSA-SHA256')
  signer.update(`${header}.${payload}`)
  const signature = signer.sign(
    normalizePrivateKey(credentials.privateKey),
    'base64url',
  )

  const response = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      grant_type: 'urn:ietf:params:oauth:grant-type:jwt-bearer',
      assertion: `${header}.${payload}.${signature}`,
    }),
  })

  const data = (await readJsonBody(response)) as GoogleTokenResponse
  if (!response.ok || !data.access_token) {
    throw new Error(
      data.error_description ||
        data.error ||
        'Failed to obtain Google OAuth2 access token.',
    )
  }

  return data.access_token
}

/** Sheet tables written by the app. The catalog tabs are edited in Google Sheets and never written here. */
export function buildOperationalSheetTables(
  operational?: OperationalTablesPayload,
): SheetTableDefinition[] {
  const activeCoaches =
    operational?.coaches !== undefined ? operational.coaches : []
  const activeTeams =
    operational?.teams !== undefined ? operational.teams : []
  const activePlayers =
    operational?.players !== undefined ? operational.players : []
  const activeTeamPlayers =
    operational?.teamPlayers !== undefined ? operational.teamPlayers : []
  const activeSeasons =
    operational?.seasons !== undefined ? operational.seasons : []
  const activeReviews =
    operational?.reviews !== undefined ? operational.reviews : []
  const activeMicrocycles =
    operational?.microcycles !== undefined ? operational.microcycles : []
  const activeSeasonSessions =
    operational?.seasonSessions !== undefined ? operational.seasonSessions : []

  return [
    {
      title: SHEET_TITLES.coaches,
      headers: ['id', 'name', 'role'],
      rows: activeCoaches.map((coach) => [coach.id, coach.name, coach.role]),
      rgbColor: { red: 0.28, green: 0.33, blue: 0.41 },
    },
    {
      title: SHEET_TITLES.teams,
      headers: [
        'id',
        'name',
        'club',
        'status',
      ],
      rows: activeTeams.map((team) => [
        team.id,
        team.name,
        team.club,
        team.status === 'archived' ? 'archived' : 'active',
      ]),
      rgbColor: { red: 0.13, green: 0.53, blue: 0.38 },
    },
    {
      title: SHEET_TITLES.teamCoaches,
      headers: ['id', 'team_id', 'coach_id', 'role'],
      rows: (operational?.teamCoaches ?? []).map((membership) => [
        membership.id, membership.teamId, membership.coachId, membership.role,
      ]),
      rgbColor: { red: 0.13, green: 0.53, blue: 0.38 },
    },
    {
      title: SHEET_TITLES.players,
      headers: ['id', 'name'],
      rows: activePlayers.map((player) => [player.id, player.name]),
      rgbColor: { red: 0.72, green: 0.35, blue: 0.18 },
    },
    {
      title: SHEET_TITLES.teamPlayers,
      headers: ['id', 'team_id', 'player_id', 'status'],
      rows: activeTeamPlayers.map((membership) => [
        membership.id, membership.teamId, membership.playerId, membership.status,
      ]),
      rgbColor: { red: 0.72, green: 0.35, blue: 0.18 },
    },
    {
      title: SHEET_TITLES.seasons,
      headers: ['id', 'team_id', 'plan_template_id', 'name', 'age_category', 'frequency', 'starts_at', 'context', 'status'],
      rows: activeSeasons.map((season) => [
        season.id,
        season.teamId,
        season.macrocycleId ?? '',
        season.name,
        season.ageCategory,
        season.frequency,
        season.startsAt,
        season.context,
        season.status,
      ]),
      rgbColor: { red: 0.16, green: 0.38, blue: 0.68 },
    },
    {
      title: SHEET_TITLES.seasonHolidays,
      headers: ['season_id', 'week_start'],
      rows: activeSeasons.flatMap((season) =>
        [...new Set(season.holidayWeeks ?? [])].sort().map((weekStart) => [season.id, weekStart]),
      ),
      rgbColor: { red: 0.16, green: 0.38, blue: 0.68 },
    },
    {
      title: SHEET_TITLES.seasonWeeks,
      headers: ['id', 'season_id', 'week_number', 'week_start', 'week_end', 'plan_phase_id', 'status'],
      rows: activeMicrocycles.map((item) => [
        item.id,
        item.seasonId,
        item.weekNumber,
        item.weekStart,
        item.weekEnd,
        item.mesocycleId,
        item.status,
      ]),
      rgbColor: { red: 0.18, green: 0.56, blue: 0.42 },
    },
    {
      title: SHEET_TITLES.seasonSessions,
      headers: ['id', 'season_id', 'session_number', 'week_number', 'day', 'plan_phase_id', 'plan_session_id', 'done_at', 'section'],
      rows: activeSeasonSessions.map((item) => [
        item.id,
        item.seasonId,
        item.sessionNumber,
        item.weekNumber,
        item.day,
        item.mesocycleId,
        item.sessionId,
        item.doneAt ?? '',
        item.section ?? '',
      ]),
      rgbColor: { red: 0.45, green: 0.3, blue: 0.7 },
    },
    {
      title: SHEET_TITLES.weeklyReviews,
      headers: ['id', 'season_week_id', 'text'],
      rows: activeReviews.map((review) => [review.id, review.seasonWeekId, review.text]),
      rgbColor: { red: 0.78, green: 0.45, blue: 0.18 },
    },
  ]
}

const OPERATIONAL_KEY_TITLES: ReadonlyArray<readonly [keyof OperationalTablesPayload, string]> = [
  ['coaches', SHEET_TITLES.coaches],
  ['teams', SHEET_TITLES.teams],
  ['teamCoaches', SHEET_TITLES.teamCoaches],
  ['players', SHEET_TITLES.players],
  ['teamPlayers', SHEET_TITLES.teamPlayers],
  ['seasons', SHEET_TITLES.seasons],
  // Holiday weeks travel inside each season and are stored as their own tab.
  ['seasons', SHEET_TITLES.seasonHolidays],
  ['microcycles', SHEET_TITLES.seasonWeeks],
  ['seasonSessions', SHEET_TITLES.seasonSessions],
  ['reviews', SHEET_TITLES.weeklyReviews],
]

/** Rejects payloads that try to write the catalog: it is edited only in Google Sheets. */
function assertOperationalOnly(payload: unknown): void {
  if (!payload || typeof payload !== 'object') return
  const record = payload as Record<string, unknown>
  if (record.catalog !== undefined || record.includeCatalog === true) {
    throw new Error('El catálogo no se escribe desde la aplicación: se edita directamente en Google Sheets.')
  }
}

interface CachedDatabaseEntry {
  expiresAt: number
  snapshot: SheetsDatabaseSnapshot
}

let cachedDatabase: CachedDatabaseEntry | null = null
const CACHE_TTL_MS = 15_000

export function invalidateSheetsDatabaseCache(): void {
  cachedDatabase = null
}

interface BatchGetValueRange {
  range?: string
  values?: string[][]
}

interface BatchGetResponse {
  valueRanges?: BatchGetValueRange[]
  error?: {
    message?: string
  }
}

function parseTeamCoachRole(value: string): SheetTeamCoachInput['role'] {
  if (value === 'owner' || value === 'editor') return value
  return 'viewer'
}

function parseFrequency(value: number): Frequency {
  return value === 2 || value === 3 ? value : 1
}

function splitPipeList(raw: string): string[] {
  if (!raw.trim()) return []
  return raw
    .split('|')
    .map((item) => item.trim())
    .filter(Boolean)
}

type HeaderRow = Record<string, string>

/** Turns the rows of a tab read from A1 into records keyed by lower-cased header name. */
export function rowsByHeader(rows: string[][]): HeaderRow[] {
  const [header = [], ...body] = rows
  const keys = header.map((cell) => (typeof cell === 'string' ? cell.trim().toLowerCase() : ''))
  return body.map((row) =>
    Object.fromEntries(
      keys.flatMap((key, index) =>
        key ? [[key, typeof row[index] === 'string' ? row[index].trim() : '']] : [],
      ),
    ),
  )
}

function fieldNumber(record: HeaderRow, key: string, fallback = 0): number {
  const raw = record[key] ?? ''
  if (!raw) return fallback
  const parsed = Number(raw.replace(',', '.'))
  return Number.isFinite(parsed) ? parsed : fallback
}

/** Parses the `plan` tab; rows without id, exercise, mesocycle or a valid A/B section are skipped. */
export function parsePlanRows(rows: string[][]): PlanItemRecord[] {
  return rowsByHeader(rows).flatMap((record) => {
    const section = (record.seccion ?? '').toUpperCase()
    const mesocycleOrder = fieldNumber(record, 'mesociclo')
    if (!record.id || !record.ejercicio_id || mesocycleOrder < 1 || (section !== 'A' && section !== 'B')) {
      if (Object.values(record).some(Boolean)) {
        console.warn(`[sheets-db] Fila de plan ignorada: ${JSON.stringify(record).slice(0, 120)}`)
      }
      return []
    }
    return [{
      id: record.id,
      mesocycleOrder,
      block: record.bloque ?? '',
      section,
      category: record.categoria ?? '',
      itemNumber: fieldNumber(record, 'numero_ejercicio', 1),
      exerciseId: record.ejercicio_id,
      description: record.descripcion ?? '',
      load: record.carga ?? '',
      seconds: fieldNumber(record, 'tiempo'),
    }]
  })
}

/** Parses the `ejercicios` tab; rows without ejercicio_id are skipped. */
export function parseEjerciciosRows(rows: string[][]): ExerciseRecord[] {
  return rowsByHeader(rows).flatMap((record) =>
    record.ejercicio_id
      ? [{
          id: record.ejercicio_id,
          name: record.nombre ?? '',
          tips: [record.tip_01, record.tip_02, record.tip_03].filter((tip): tip is string => Boolean(tip)),
          easier: record.progresion_facil ?? '',
          harder: record.progresion_dificil ?? '',
        }]
      : [],
  )
}

function parseAgeCategory(raw: string): AgeCategory {
  if (
    raw === 'alevin' ||
    raw === 'infantil' ||
    raw === 'cadete' ||
    raw === 'juvenil'
  ) {
    return raw
  }
  return 'cadete'
}

function parsePhaseType(raw: string): PhaseType {
  if (raw === 'assessment') return 'assessment'
  return raw === 'holiday' ? 'holiday' : 'training'
}

function parseMicrocycleStatus(raw: string): MicrocycleRecord['status'] {
  if (raw === 'active' || raw === 'completed') return raw
  return 'planned'
}

function parseTrainingDay(raw: string): TrainingDay {
  if (raw === 'dia1' || raw === 'dia2' || raw === 'dia3') {
    return raw
  }
  return 'dia1'
}

async function isSheetEmpty(
  baseUrl: string,
  authHeaders: Record<string, string>,
  title: string,
): Promise<boolean> {
  const res = await fetch(`${baseUrl}/values/${encodeURIComponent(title)}!A1:Z`, { headers: authHeaders })
  if (!res.ok) throw new Error(`No se pudo leer la pestaña ${title} (${res.status}).`)
  const body = await readJsonBody<{ values?: unknown[][] }>(res)
  return !body.values?.length
}

async function fetchRowsByTab(
  credentials: GoogleSheetsCredentials,
): Promise<Map<string, string[][]>> {
  const token = await getGoogleAccessToken(credentials)
  const baseUrl = `https://sheets.googleapis.com/v4/spreadsheets/${credentials.spreadsheetId}`
  const authHeaders = { Authorization: `Bearer ${token}` }
  const metadataRes = await fetch(baseUrl, { headers: authHeaders })
  const metadata = (await readJsonBody(metadataRes)) as SpreadsheetMetadata
  if (!metadataRes.ok) {
    throw new Error(
      metadata.error?.message ||
        `Unable to read spreadsheet (${metadataRes.status}).`,
    )
  }

  const existingTitles = new Set(
    (metadata.sheets || [])
      .map((sheet) => sheet.properties?.title)
      .filter((title): title is string => Boolean(title)),
  )
  const sheetKeys = Object.keys(SHEET_TITLES) as SheetKey[]
  const rangesToRead = sheetKeys.flatMap((key) => {
    const title = findExistingSheetTitle(key, existingTitles)
    return title ? [{ key, title }] : []
  })

  const params = new URLSearchParams()
  for (const range of rangesToRead) {
    params.append('ranges', sheetRangeWithHeader(range.title))
  }

  const url = `${baseUrl}/values:batchGet?${params.toString()}`
  const res = await fetch(url, {
    headers: authHeaders,
  })

  const data = (await readJsonBody(res)) as BatchGetResponse
  if (!res.ok) {
    throw new Error(
      data.error?.message ||
        `Unable to read tables from Google Sheets (${res.status}).`,
    )
  }

  const rowsByTab = new Map<string, string[][]>()
  const ranges = data.valueRanges || []
  rangesToRead.forEach((range, idx) => {
    const rawValues = ranges[idx]?.values || []
    const nonEmptyRows = rawValues.filter((row) =>
      row.some((cell) => typeof cell === 'string' && cell.trim().length > 0),
    )
    rowsByTab.set(SHEET_TITLES[range.key], nonEmptyRows)
  })

  return rowsByTab
}

const field = (record: HeaderRow, key: string, fallback = ''): string => record[key] || fallback

/** Level mix of a phase from its three percent columns; undefined unless all three are numbers. */
function parseLevelMix(record: HeaderRow): MesocycleRecord['levelMix'] {
  const cells = ['level_0_pct', 'level_1_2_pct', 'level_3_4_pct'].map((key) => field(record, key).trim())
  if (cells.some((cell) => !cell)) return undefined
  const values = cells.map((cell) => Number(cell.replace('%', '').replace(',', '.')))
  if (values.some((value) => !Number.isFinite(value))) return undefined
  const [level0, level12, level34] = values as [number, number, number]
  return { level0, level12, level34 }
}

export function parseCatalogTables(rowsByTab: Map<string, string[][]>): TrainingCatalogTables {
  const records = (title: string) => rowsByHeader(rowsByTab.get(title) || [])

  const macrocycles: MacrocycleRecord[] = records(SHEET_TITLES.planTemplates).map((record) => ({
    id: field(record, 'id'),
    name: field(record, 'name'),
    ageCategory: parseAgeCategory(field(record, 'age_category')),
    totalWeeks: fieldNumber(record, 'total_weeks', 18),
  })).filter((item) => item.id)

  const mesocycles: MesocycleRecord[] = records(SHEET_TITLES.planPhases).map((record) => ({
    id: field(record, 'id'),
    macrocycleId: field(record, 'plan_template_id'),
    phaseOrder: fieldNumber(record, 'phase_order', 1),
    type: parsePhaseType(field(record, 'type')),
    name: field(record, 'name'),
    weekStart: fieldNumber(record, 'week_start', 1),
    weekEnd: fieldNumber(record, 'week_end', 1),
    objective: field(record, 'objective'),
    load: fieldNumber(record, 'load', 0),
    levelMix: parseLevelMix(record),
  })).filter((item) => item.id)

  const tests: TestRecord[] = records(SHEET_TITLES.planTests).map((record) => ({
    id: field(record, 'id'),
    macrocycleId: field(record, 'plan_template_id'),
    testOrder: fieldNumber(record, 'test_order', 1),
    name: field(record, 'name'),
    protocol: field(record, 'protocol'),
    milestoneWeeks: splitPipeList(field(record, 'milestone_weeks')),
  })).filter((item) => item.id)

  return {
    macrocycles,
    mesocycles,
    planItems: parsePlanRows(rowsByTab.get(SHEET_TITLES.plan) || []),
    exercises: parseEjerciciosRows(rowsByTab.get(SHEET_TITLES.ejercicios) || []),
    tests,
  }
}

/** Parses the operational tabs, each read with its header row, by column name. */
export function parseOperationalTables(rowsByTab: Map<string, string[][]>): SheetsDatabaseSnapshot['operational'] {
  const records = (title: string) => rowsByHeader(rowsByTab.get(title) || [])

  const coaches: SheetCoachInput[] = records(SHEET_TITLES.coaches).map((record) => ({
    id: field(record, 'id'),
    name: field(record, 'name', 'Entrenador'),
    role: field(record, 'role') === 'admin' ? 'admin' as const : 'coach' as const,
  })).filter((coach) => coach.id)

  const teams: SheetTeamInput[] = records(SHEET_TITLES.teams).map((record) => ({
    id: field(record, 'id'),
    name: field(record, 'name'),
    club: field(record, 'club'),
    status: field(record, 'status') === 'archived' ? 'archived' as const : 'active' as const,
  })).filter((team) => team.id)

  const teamCoaches: SheetTeamCoachInput[] = records(SHEET_TITLES.teamCoaches).map((record) => ({
    id: field(record, 'id'),
    teamId: field(record, 'team_id'),
    coachId: field(record, 'coach_id'),
    role: parseTeamCoachRole(field(record, 'role')),
  })).filter((membership) => membership.id && membership.teamId && membership.coachId)

  const players: SheetPlayerInput[] = records(SHEET_TITLES.players).map((record) => ({
    id: field(record, 'id'),
    name: field(record, 'name'),
  })).filter((player) => player.id && player.name)

  const teamPlayers: SheetTeamPlayerInput[] = records(SHEET_TITLES.teamPlayers).map((record) => ({
    id: field(record, 'id'),
    teamId: field(record, 'team_id'),
    playerId: field(record, 'player_id'),
    status: field(record, 'status') === 'inactive' ? 'inactive' as const : 'active' as const,
  })).filter((membership) => membership.id && membership.teamId && membership.playerId)

  const holidaysBySeason = new Map<string, string[]>()
  for (const record of records(SHEET_TITLES.seasonHolidays)) {
    const seasonId = field(record, 'season_id')
    const weekStart = field(record, 'week_start')
    if (!seasonId || !weekStart) continue
    holidaysBySeason.set(seasonId, [...(holidaysBySeason.get(seasonId) ?? []), weekStart])
  }

  const seasons: SheetSeasonInput[] = records(SHEET_TITLES.seasons).map((record) => {
    const id = field(record, 'id')
    return {
      id,
      teamId: field(record, 'team_id'),
      macrocycleId: field(record, 'plan_template_id'),
      name: field(record, 'name'),
      ageCategory: parseAgeCategory(field(record, 'age_category')),
      startsAt: field(record, 'starts_at', '2026-10-12'),
      frequency: parseFrequency(fieldNumber(record, 'frequency', 1)),
      context: field(record, 'context'),
      status: field(record, 'status') === 'closed' ? 'closed' as const : 'active' as const,
      holidayWeeks: [...new Set(holidaysBySeason.get(id) ?? [])].sort(),
    }
  }).filter((season) => season.id)

  const microcycles: SheetMicrocycleInput[] = records(SHEET_TITLES.seasonWeeks).map((record) => ({
    id: field(record, 'id'),
    seasonId: field(record, 'season_id'),
    mesocycleId: field(record, 'plan_phase_id'),
    weekNumber: fieldNumber(record, 'week_number', 1),
    weekStart: field(record, 'week_start'),
    weekEnd: field(record, 'week_end'),
    status: parseMicrocycleStatus(field(record, 'status')),
  })).filter((week) => week.id && week.seasonId)

  const seasonSessions: SheetSeasonSessionInput[] = records(SHEET_TITLES.seasonSessions).map((record) => ({
    id: field(record, 'id'),
    seasonId: field(record, 'season_id'),
    sessionNumber: fieldNumber(record, 'session_number', 0),
    weekNumber: fieldNumber(record, 'week_number', 1),
    day: parseTrainingDay(field(record, 'day')),
    mesocycleId: field(record, 'plan_phase_id'),
    sessionId: field(record, 'plan_session_id'),
    // Rows written before the column existed read back with no section chosen.
    section: parsePlanSection(field(record, 'section')),
    doneAt: field(record, 'done_at'),
  })).filter((session) => session.id && session.seasonId)

  const reviews: SheetWeeklyReviewInput[] = records(SHEET_TITLES.weeklyReviews).map((record) => ({
    id: field(record, 'id'),
    seasonWeekId: field(record, 'season_week_id'),
    text: field(record, 'text'),
  })).filter((review) => review.id && review.seasonWeekId)

  return { coaches, teams, teamCoaches, players, teamPlayers, seasons, reviews, microcycles, seasonSessions }
}

export async function readDatabaseFromGoogleSheets(
  credentials: GoogleSheetsCredentials,
  options?: { forceRefresh?: boolean },
): Promise<SheetsDatabaseSnapshot> {
  if (
    !options?.forceRefresh &&
    cachedDatabase &&
    cachedDatabase.expiresAt > Date.now() &&
    cachedDatabase.snapshot.spreadsheetId === credentials.spreadsheetId
  ) {
    return cachedDatabase.snapshot
  }

  const rowsByTab = await fetchRowsByTab(credentials)
  const snapshot: SheetsDatabaseSnapshot = {
    source: 'google-sheets',
    fetchedAt: new Date().toISOString(),
    spreadsheetId: credentials.spreadsheetId,
    spreadsheetUrl: `https://docs.google.com/spreadsheets/d/${credentials.spreadsheetId}/edit`,
    catalog: parseCatalogTables(rowsByTab),
    operational: parseOperationalTables(rowsByTab),
  }

  cachedDatabase = {
    expiresAt: Date.now() + CACHE_TTL_MS,
    snapshot,
  }

  return snapshot
}


export async function syncTrainingTablesToGoogleSheets(
  credentials: GoogleSheetsCredentials,
  operational?: OperationalTablesPayload,
): Promise<SyncSheetsResult> {
  assertOperationalOnly(operational)
  const token = await getGoogleAccessToken(credentials)
  const baseUrl = `https://sheets.googleapis.com/v4/spreadsheets/${credentials.spreadsheetId}`
  const authHeaders = {
    Authorization: `Bearer ${token}`,
    'Content-Type': 'application/json',
  }

  const metaRes = await fetch(baseUrl, { headers: authHeaders })
  const metadata = (await readJsonBody(metaRes)) as SpreadsheetMetadata
  if (!metaRes.ok) {
    throw new Error(
      metadata.error?.message ||
        `Unable to read spreadsheet (${metaRes.status}).`,
    )
  }

  const suppliedOperationalTitles = new Set(
    OPERATIONAL_KEY_TITLES
      .filter(([key]) => operational?.[key] !== undefined)
      .map(([, title]) => title),
  )
  const allTables = buildOperationalSheetTables(operational).filter(table => suppliedOperationalTitles.has(table.title))

  const existingByTitle = new Map<string, number>()
  for (const sheet of metadata.sheets || []) {
    const title = sheet.properties?.title
    const id = sheet.properties?.sheetId
    if (title && typeof id === 'number') {
      existingByTitle.set(title, id)
    }
  }

  const tables = allTables

  const createRequests: Array<Record<string, unknown>> = []
  for (const table of tables) {
    if (!existingByTitle.has(table.title)) {
      createRequests.push({
        addSheet: {
          properties: {
            title: table.title,
            gridProperties: {
              rowCount: Math.max(100, table.rows.length + 20),
              columnCount: Math.max(15, table.headers.length + 2),
              frozenRowCount: 1,
            },
            tabColorStyle: {
              rgbColor: table.rgbColor,
            },
          },
        },
      })
    }
  }

  if (createRequests.length > 0) {
    const addRes = await fetch(`${baseUrl}:batchUpdate`, {
      method: 'POST',
      headers: authHeaders,
      body: JSON.stringify({ requests: createRequests }),
    })
    if (!addRes.ok) {
      const errBody = (await readJsonBody(addRes)) as SpreadsheetMetadata
      throw new Error(
        errBody.error?.message || 'Failed to create missing sheets.',
      )
    }
  }

  const refreshedRes = await fetch(baseUrl, { headers: authHeaders })
  if (!refreshedRes.ok) {
    const errBody = (await readJsonBody(refreshedRes)) as SpreadsheetMetadata
    throw new Error(
      errBody.error?.message || `Unable to refresh spreadsheet (${refreshedRes.status}).`,
    )
  }
  const refreshedMeta = (await readJsonBody(refreshedRes)) as SpreadsheetMetadata
  const sheetIdsByTitle = new Map<string, number>()
  for (const sheet of refreshedMeta.sheets || []) {
    const title = sheet.properties?.title
    const id = sheet.properties?.sheetId
    if (title && typeof id === 'number') {
      sheetIdsByTitle.set(title, id)
    }
  }

  const writeRequests: Array<Record<string, unknown>> = []
  const formatRequests: Array<Record<string, unknown>> = []
  for (const table of tables) {
    const sheetId = sheetIdsByTitle.get(table.title)
    if (typeof sheetId !== 'number') {
      throw new Error(`Missing Google Sheets tab: ${table.title}.`)
    }
    if (table.rows.some((row) => row.length !== table.headers.length)) {
      throw new Error(`Invalid row width in Google Sheets table: ${table.title}.`)
    }
    const sheet = refreshedMeta.sheets?.find(
      (item) => item.properties?.title === table.title,
    )?.properties
    const clearRowCount = Math.max(
      sheet?.gridProperties?.rowCount ?? 100,
      table.rows.length + 1,
    )
    const clearColumnCount = Math.max(
      sheet?.gridProperties?.columnCount ?? table.headers.length,
      table.headers.length,
    )

    if (
      clearRowCount > (sheet?.gridProperties?.rowCount ?? 0) ||
      clearColumnCount > (sheet?.gridProperties?.columnCount ?? 0)
    ) {
      writeRequests.push({
        updateSheetProperties: {
          properties: {
            sheetId,
            gridProperties: {
              rowCount: clearRowCount,
              columnCount: clearColumnCount,
            },
          },
          fields: 'gridProperties.rowCount,gridProperties.columnCount',
        },
      })
    }
    writeRequests.push({
      updateCells: {
        range: {
          sheetId,
          startRowIndex: 0,
          endRowIndex: clearRowCount,
          startColumnIndex: 0,
          endColumnIndex: clearColumnCount,
        },
        fields: 'userEnteredValue',
      },
    })
    writeRequests.push({
      updateCells: {
        start: { sheetId, rowIndex: 0, columnIndex: 0 },
        rows: [table.headers, ...table.rows].map((row) => ({
          values: row.map((value) => ({
            userEnteredValue:
              typeof value === 'number'
                ? { numberValue: value }
                : { stringValue: value },
          })),
        })),
        fields: 'userEnteredValue',
      },
    })

    formatRequests.push(
      {
        updateSheetProperties: {
          properties: {
            sheetId,
            gridProperties: { frozenRowCount: 1 },
            tabColorStyle: { rgbColor: table.rgbColor },
          },
          fields: 'gridProperties.frozenRowCount,tabColorStyle',
        },
      },
      {
        repeatCell: {
          range: {
            sheetId,
            startRowIndex: 0,
            endRowIndex: 1,
            startColumnIndex: 0,
            endColumnIndex: table.headers.length,
          },
          cell: {
            userEnteredFormat: {
              backgroundColor: table.rgbColor,
              textFormat: {
                bold: true,
                foregroundColor: { red: 1, green: 1, blue: 1 },
              },
            },
          },
          fields: 'userEnteredFormat(backgroundColor,textFormat)',
        },
      },
      {
        autoResizeDimensions: {
          dimensions: {
            sheetId,
            dimension: 'COLUMNS',
            startIndex: 0,
            endIndex: table.headers.length,
          },
        },
      },
    )
  }

  const defaultTitle = ['Hoja 1', 'Sheet1'].find((title) => sheetIdsByTitle.has(title))
  const defaultSheetId = !defaultTitle ? undefined : sheetIdsByTitle.get(defaultTitle)
  if (
    typeof defaultSheetId === 'number' &&
    defaultTitle &&
    sheetIdsByTitle.size > 1 &&
    await isSheetEmpty(baseUrl, authHeaders, defaultTitle)
  ) {
    formatRequests.push({
      deleteSheet: { sheetId: defaultSheetId },
    })
  }

  const writeRes = await fetch(`${baseUrl}:batchUpdate`, {
    method: 'POST',
    headers: authHeaders,
    body: JSON.stringify({ requests: [...writeRequests, ...formatRequests] }),
  })
  if (!writeRes.ok) {
    const errBody = (await readJsonBody(writeRes)) as SpreadsheetMetadata
    throw new Error(
      errBody.error?.message || 'Failed to update table values and formatting in Google Sheets.',
    )
  }

  invalidateSheetsDatabaseCache()

  return {
    spreadsheetId: credentials.spreadsheetId,
    spreadsheetTitle: refreshedMeta.properties?.title || 'Pizarra Basquet DB',
    spreadsheetUrl: `https://docs.google.com/spreadsheets/d/${credentials.spreadsheetId}/edit`,
    syncedTables: tables.map((table) => ({
      table: table.title,
      rowCount: table.rows.length,
    })),
  }
}

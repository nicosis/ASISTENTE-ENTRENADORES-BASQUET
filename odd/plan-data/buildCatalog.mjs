import { readFile, writeFile } from 'node:fs/promises'
import { parseCsv } from './csv.mjs'
import { parseEjerciciosRows, parsePlanRows } from '../../server/utils/googleSheets.ts'

const sessions = JSON.parse(await readFile(new URL('./sessions.json', import.meta.url), 'utf8'))
const macrocycleId = 'CAD27'
const pad2 = value => String(value).padStart(2, '0')

const phaseDefinitions = [
  { name: 'Reencuentro y tests', range: [1, 3], type: 'training', effort: [4, 5], objective: 'Volver a moverse después del verano, medir el punto de partida y aprender (o recordar) la técnica de los ejercicios básicos.' },
  { name: 'Construcción', range: [4, 6], type: 'training', effort: [5, 6], objective: 'Construir la base de fuerza y aprender a frenar y cambiar de dirección antes de que empiece la liga.' },
  { name: 'Fuerza base', range: [7, 10], type: 'training', effort: [6, 7], objective: 'Fuerza a 1 pierna con carga y saltos con contramovimiento. Empieza la competición: el bloque no se recorta, se adapta.' },
  { name: 'Fuerza y potencia', range: [11, 14], type: 'training', effort: [7, 7], objective: 'Convertir la fuerza en potencia: saltos desde el cajón, lanzamientos rotacionales y primeros contrastes fuerza + salto.' },
  { name: 'Potencia y velocidad', range: [15, 20], type: 'training', effort: [7, 8], objective: 'Saltos reactivos, aceleración y 1x1 a toda pista. Llegar a Navidad con el mejor nivel del primer tramo.' },
  { name: 'Reentrada y fuerza', range: [21, 24], type: 'training', effort: [6, 7], objective: 'Volver de Navidad sin lesiones, repetir los tests y recuperar la fuerza del primer tramo.' },
  { name: 'Potencia reactiva', range: [25, 28], type: 'training', effort: [7, 8], objective: 'Contactos cortos con el suelo, salidas de contraataque y recuperaciones defensivas a máxima velocidad.' },
  { name: 'Pico de rendimiento', range: [29, 33], type: 'training', effort: [8, 8], objective: 'La carga más alta de la temporada: fuerza pesada con pocas reps, contraste y 1x1 a toda pista.' },
  { name: 'Transferencia', range: [34, 37], type: 'training', effort: [7, 7], objective: 'Llevar la fuerza y la potencia a las acciones de juego: más situaciones con balón y decisiones, menos volumen en la sala.' },
  { name: 'Fases finales', range: [38, 41], type: 'training', effort: [6, 7], objective: 'Llegar frescos a las fases finales: mantener la fuerza y la potencia con el mínimo volumen y cuidar los tejidos.' },
  { name: 'Combine final', range: [42, 42], type: 'assessment', effort: [0, 0], objective: 'Combine final, comparación con agosto y enero.' },
]

const phaseId = phase => `${macrocycleId}-MES${pad2(phase.order)}`
const macrocycles = [{ id: macrocycleId, name: 'Plan anual cadete · 42 semanas', ageCategory: 'cadete', totalWeeks: 42 }]
const mesocycles = phaseDefinitions.map((phase, index) => {
  const [start, end] = phase.range
  const [low, high] = phase.effort
  // One intensity per phase: midpoint of the PDF effort band (0 for holidays and assessments).
  const load = low === 0 ? 0 : (low + high) / 2
  return {
    id: phaseId({ order: index + 1 }), macrocycleId, phaseOrder: index + 1,
    type: phase.type, name: phase.name,
    weekStart: start, weekEnd: end, objective: phase.objective, load,
  }
})

// Plan and exercises come from the master workbook, exported tab by tab as CSV.
const planItems = parsePlanRows(parseCsv(await readFile(new URL('./master/plan.csv', import.meta.url), 'utf8')))
const exercises = parseEjerciciosRows(parseCsv(await readFile(new URL('./master/ejercicios.csv', import.meta.url), 'utf8')))

const tests = sessions.combineProtocol.tests.map(test => ({
  id: `${macrocycleId}-T${String(test.order).padStart(2, '0')}`,
  macrocycleId, testOrder: test.order, name: test.name, protocol: test.instructionsSourceText,
  milestoneWeeks: ['S1', 'S21', 'S42'],
}))

const catalog = { macrocycles, mesocycles, planItems, exercises, tests }
const knownExercises = new Set(exercises.map(item => item.id))
const unknownExercises = [...new Set(planItems.map(item => item.exerciseId).filter(id => !knownExercises.has(id)))]
const knownPhases = new Set(mesocycles.map(item => item.phaseOrder))
const unknownPhases = [...new Set(planItems.map(item => item.mesocycleOrder).filter(order => !knownPhases.has(order)))]
if (mesocycles.length !== 11 || mesocycles[0].weekStart !== 1 || mesocycles.at(-1).weekEnd !== 42) throw new Error('Annual phases do not cover the 42-week model.')
if (tests.length !== 7) throw new Error('The combine protocol must have 7 tests.')
if (unknownExercises.length) throw new Error(`plan.csv references unknown exercises: ${unknownExercises.join(', ')}`)
if (unknownPhases.length) throw new Error(`plan.csv references unknown mesocycles: ${unknownPhases.join(', ')}`)

await writeFile(new URL('./catalog.json', import.meta.url), `${JSON.stringify(catalog, null, 2)}\n`, 'utf8')
const plannedPhases = [...new Set(planItems.map(item => item.mesocycleOrder))].sort((a, b) => a - b)
console.log(JSON.stringify({ macrocycles: macrocycles.length, phases: mesocycles.length, plannedPhases, planItems: planItems.length, exercises: exercises.length, tests: tests.length }, null, 2))

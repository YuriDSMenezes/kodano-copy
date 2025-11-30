/**
 * Utilitário para verificar feriados bancários brasileiros
 */

export interface BankHoliday {
  date: Date
  name: string
}

/**
 * Lista de feriados bancários fixos no Brasil
 * Nota: Feriados móveis (Páscoa, Carnaval) precisam ser calculados anualmente
 */
const FIXED_BANK_HOLIDAYS: Array<{ month: number; day: number; name: string }> = [
  { month: 0, day: 1, name: "Confraternização Universal" }, // 1 de Janeiro
  { month: 3, day: 21, name: "Tiradentes" }, // 21 de Abril
  { month: 4, day: 1, name: "Dia do Trabalhador" }, // 1 de Maio
  { month: 8, day: 7, name: "Independência do Brasil" }, // 7 de Setembro
  { month: 9, day: 12, name: "Nossa Senhora Aparecida" }, // 12 de Outubro
  { month: 10, day: 2, name: "Finados" }, // 2 de Novembro
  { month: 10, day: 15, name: "Proclamação da República" }, // 15 de Novembro
  { month: 11, day: 25, name: "Natal" }, // 25 de Dezembro
]

/**
 * Calcula a data da Páscoa para um determinado ano (algoritmo de Meeus/Jones/Butcher)
 */
function calculateEaster(year: number): Date {
  const a = year % 19
  const b = Math.floor(year / 100)
  const c = year % 100
  const d = Math.floor(b / 4)
  const e = b % 4
  const f = Math.floor((b + 8) / 25)
  const g = Math.floor((b - f + 1) / 3)
  const h = (19 * a + b - d - g + 15) % 30
  const i = Math.floor(c / 4)
  const k = c % 4
  const l = (32 + 2 * e + 2 * i - h - k) % 7
  const m = Math.floor((a + 11 * h + 22 * l) / 451)
  const month = Math.floor((h + l - 7 * m + 114) / 31) - 1
  const day = ((h + l - 7 * m + 114) % 31) + 1
  return new Date(year, month, day)
}

/**
 * Calcula feriados móveis baseados na Páscoa
 */
function getMovableHolidays(year: number): Array<{ date: Date; name: string }> {
  const easter = calculateEaster(year)
  const holidays: Array<{ date: Date; name: string }> = []

  // Carnaval (47 dias antes da Páscoa)
  const carnival = new Date(easter)
  carnival.setDate(easter.getDate() - 47)
  holidays.push({ date: carnival, name: "Carnaval" })

  // Sexta-feira Santa (2 dias antes da Páscoa)
  const goodFriday = new Date(easter)
  goodFriday.setDate(easter.getDate() - 2)
  holidays.push({ date: goodFriday, name: "Sexta-feira Santa" })

  // Corpus Christi (60 dias após a Páscoa)
  const corpusChristi = new Date(easter)
  corpusChristi.setDate(easter.getDate() + 60)
  holidays.push({ date: corpusChristi, name: "Corpus Christi" })

  return holidays
}

/**
 * Retorna todos os feriados bancários para um determinado ano
 */
export function getBankHolidays(year: number): BankHoliday[] {
  const holidays: BankHoliday[] = []

  // Feriados fixos
  FIXED_BANK_HOLIDAYS.forEach(({ month, day, name }) => {
    holidays.push({
      date: new Date(year, month, day),
      name,
    })
  })

  // Feriados móveis
  const movableHolidays = getMovableHolidays(year)
  movableHolidays.forEach(({ date, name }) => {
    holidays.push({ date, name })
  })

  return holidays.sort((a, b) => a.date.getTime() - b.date.getTime())
}

/**
 * Verifica se uma data é feriado bancário
 */
export function isBankHoliday(date: Date): boolean {
  const year = date.getFullYear()
  const holidays = getBankHolidays(year)
  
  return holidays.some((holiday) => {
    return (
      holiday.date.getDate() === date.getDate() &&
      holiday.date.getMonth() === date.getMonth() &&
      holiday.date.getFullYear() === date.getFullYear()
    )
  })
}

/**
 * Retorna o nome do feriado se a data for feriado bancário
 */
export function getBankHolidayName(date: Date): string | null {
  const year = date.getFullYear()
  const holidays = getBankHolidays(year)
  
  const holiday = holidays.find((h) => {
    return (
      h.date.getDate() === date.getDate() &&
      h.date.getMonth() === date.getMonth() &&
      h.date.getFullYear() === date.getFullYear()
    )
  })

  return holiday ? holiday.name : null
}

/**
 * Verifica se uma data é dia útil bancário (não é sábado, domingo ou feriado)
 */
export function isBankBusinessDay(date: Date): boolean {
  const dayOfWeek = date.getDay()
  
  // Sábado (6) ou Domingo (0) não são dias úteis
  if (dayOfWeek === 0 || dayOfWeek === 6) {
    return false
  }

  // Feriados não são dias úteis
  if (isBankHoliday(date)) {
    return false
  }

  return true
}


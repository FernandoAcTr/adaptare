export function formatDate(date: string | Date) {
  const _date = new Date(date)

  return _date.toLocaleDateString('es-MX', {
    timeZone: 'America/Mexico_City',
    month: 'long',
    day: '2-digit',
    year: '2-digit',
    weekday: 'long',
  })
}

export function formatDateTime(date: string | Date) {
  const _date = new Date(date)

  return _date.toLocaleDateString('es-MX', {
    timeZone: 'America/Mexico_City',
    month: 'long',
    day: '2-digit',
    year: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    weekday: 'long',
    hour12: false,
  })
}

export function toLocalDate(date: string | Date): Date {
  const _date = new Date(date)

  const newDate = new Date(_date.getTime() - _date.getTimezoneOffset() * 60000)
  return newDate
}

export function toUTCDate(date: string | Date): Date {
  const _date = new Date(date)

  const newDate = new Date(_date.getTime() + _date.getTimezoneOffset() * 60000)
  return newDate
}

export function isSameDay(date1: string | Date, date2: string | Date) {
  const _date1 = new Date(date1)
  const _date2 = new Date(date2)

  return (
    _date1.getDate() === _date2.getDate() &&
    _date1.getMonth() === _date2.getMonth() &&
    _date1.getFullYear() === _date2.getFullYear()
  )
}

export function toYYYYMMDD(date: string | Date = new Date()): string {
  return new Date(date).toISOString().split('T')[0]
}

export function addDays(date: string | Date, days: number): Date {
  const _date = new Date(date)
  _date.setDate(_date.getDate() + days)
  return _date
}
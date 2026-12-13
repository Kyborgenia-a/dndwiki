const dateFormatter = new Intl.DateTimeFormat('lt-LT', { year: 'numeric', month: 'long', day: 'numeric' })
const dateTimeFormatter = new Intl.DateTimeFormat('lt-LT', {
  year: 'numeric',
  month: '2-digit',
  day: '2-digit',
  hour: '2-digit',
  minute: '2-digit',
})

// The API returns UTC times without a zone suffix; treat them as UTC.
const toDate = (value: string) => new Date(/[zZ]|[+-]\d\d:\d\d$/.test(value) ? value : `${value}Z`)

export const formatDate = (value: string) => dateFormatter.format(toDate(value))

export const formatDateTime = (value: string) => dateTimeFormatter.format(toDate(value))

export const initials = (name: string) =>
  name
    .split(/[_.\-\s]+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join('')

export const excerpt = (text: string, maxLength: number) =>
  text.length <= maxLength ? text : `${text.slice(0, maxLength).trimEnd()}…`

export const pluralize = (count: number, one: string, few: string, many: string) => {
  const lastTwo = count % 100
  const last = count % 10
  if (last === 1 && lastTwo !== 11) return `${count} ${one}`
  if (last >= 2 && last <= 9 && (lastTwo < 11 || lastTwo > 19)) return `${count} ${few}`
  return `${count} ${many}`
}

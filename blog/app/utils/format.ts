export function formatPostDate(date: string): string {
  const parsed = new Date(date)
  if (Number.isNaN(parsed.getTime()))
    return ''
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'Indian/Maldives',
  }).format(parsed)
}

/**
 * Get today's date in YYYY-MM-DD format (client-side timezone)
 * CRITICAL: Always call this from client-side to use user's timezone
 */
export function getTodayDate(): string {
  return new Date().toLocaleDateString('en-CA') // YYYY-MM-DD format
}

/**
 * Get yesterday's date in YYYY-MM-DD format
 */
export function getYesterdayDate(): string {
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  return yesterday.toLocaleDateString('en-CA')
}

/**
 * Validate check date
 * - Must not be in the future
 * - Must be within last 7 days
 */
export function validateCheckDate(dateStr: string): { valid: boolean; error?: string } {
  const checkDate = new Date(dateStr + 'T00:00:00') // Force local timezone
  const today = new Date(getTodayDate() + 'T00:00:00')

  // Reject future dates
  if (checkDate > today) {
    return { valid: false, error: '미래 날짜는 체크할 수 없습니다' }
  }

  // Reject past > 7 days
  const maxPastDays = 7
  const pastLimit = new Date(today)
  pastLimit.setDate(pastLimit.getDate() - maxPastDays)

  if (checkDate < pastLimit) {
    return { valid: false, error: '최근 7일 이내만 체크 가능합니다' }
  }

  return { valid: true }
}

/**
 * Get start of current week (Sunday)
 */
export function getWeekStart(): Date {
  const today = new Date()
  const weekStart = new Date(today)
  weekStart.setDate(today.getDate() - today.getDay()) // Sunday
  weekStart.setHours(0, 0, 0, 0)
  return weekStart
}

/**
 * Format date string for display
 */
export function formatDate(dateStr: string): string {
  const date = new Date(dateStr + 'T00:00:00')
  return date.toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'long'
  })
}

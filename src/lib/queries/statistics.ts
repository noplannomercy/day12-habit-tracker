import { db } from '@/lib/db'
import { habits, habitLogs } from '@/lib/db/schema'
import { eq, and, gte, lte, sql, isNull } from 'drizzle-orm'

export interface HeatmapDayData {
  date: string
  completionRate: number
  habitsCompleted: number
  totalHabits: number
}

/**
 * Get monthly heatmap data
 * @param year - Year (e.g., 2026)
 * @param month - Month (1-12)
 * @param habitId - Optional: filter by specific habit
 * @returns Array of daily completion data
 */
export async function getMonthlyHeatmapData(
  year: number,
  month: number,
  habitId?: string
): Promise<HeatmapDayData[]> {
  // Get start and end dates for the month
  const startDate = `${year}-${String(month).padStart(2, '0')}-01`
  const lastDay = new Date(year, month, 0).getDate()
  const endDate = `${year}-${String(month).padStart(2, '0')}-${String(lastDay).padStart(2, '0')}`

  // Get active habits count (total habits for completion rate)
  const activeHabitsQuery = habitId
    ? db.select({ count: sql<number>`1` }).from(habits).where(eq(habits.id, habitId))
    : db.select({ count: sql<number>`count(*)` }).from(habits).where(eq(habits.isArchived, false))

  const activeHabitsResult = await activeHabitsQuery
  const totalHabits = habitId ? 1 : Number(activeHabitsResult[0]?.count || 0)

  if (totalHabits === 0) {
    return []
  }

  // Get logs for the month (grouped by date)
  const logsQuery = habitId
    ? db
        .select({
          date: habitLogs.date,
          count: sql<number>`count(distinct ${habitLogs.habitId})`,
        })
        .from(habitLogs)
        .where(
          and(
            eq(habitLogs.habitId, habitId),
            gte(habitLogs.date, startDate),
            lte(habitLogs.date, endDate)
          )
        )
        .groupBy(habitLogs.date)
    : db
        .select({
          date: habitLogs.date,
          count: sql<number>`count(distinct ${habitLogs.habitId})`,
        })
        .from(habitLogs)
        .innerJoin(habits, eq(habitLogs.habitId, habits.id))
        .where(
          and(
            eq(habits.isArchived, false),
            gte(habitLogs.date, startDate),
            lte(habitLogs.date, endDate)
          )
        )
        .groupBy(habitLogs.date)

  const logsResult = await logsQuery

  // Create a map of date -> completed count
  const logsByDate = logsResult.reduce((acc, log) => {
    acc[log.date] = Number(log.count)
    return acc
  }, {} as Record<string, number>)

  // Generate all days in the month
  const days: HeatmapDayData[] = []
  for (let day = 1; day <= lastDay; day++) {
    const date = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`
    const habitsCompleted = logsByDate[date] || 0
    const completionRate = totalHabits > 0 ? habitsCompleted / totalHabits : 0

    days.push({
      date,
      completionRate,
      habitsCompleted,
      totalHabits,
    })
  }

  return days
}

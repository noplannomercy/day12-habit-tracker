import { db } from '@/lib/db'
import { habits } from '@/lib/db/schema'
import { eq, desc } from 'drizzle-orm'

/**
 * Get all active habits (is_archived = false)
 * Ordered by created_at DESC (newest first)
 */
export async function getActiveHabits() {
  return await db
    .select()
    .from(habits)
    .where(eq(habits.isArchived, false))
    .orderBy(desc(habits.createdAt))
}

/**
 * Get habit by ID
 */
export async function getHabitById(id: string) {
  const result = await db
    .select()
    .from(habits)
    .where(eq(habits.id, id))
    .limit(1)
  
  return result[0] || null
}

/**
 * Get all archived habits (is_archived = true)
 * Ordered by updated_at DESC (recently archived first)
 */
export async function getArchivedHabits() {
  return await db
    .select()
    .from(habits)
    .where(eq(habits.isArchived, true))
    .orderBy(desc(habits.updatedAt))
}

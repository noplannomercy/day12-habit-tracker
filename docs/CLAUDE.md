# Habit Tracker - Implementation Guide for Claude

## Tech Stack
- **Framework**: Next.js 14 (App Router), TypeScript
- **Database**: PostgreSQL + Drizzle ORM
- **UI**: shadcn/ui, Tailwind CSS
- **Charts**: Recharts

## Commands
```bash
npm run dev              # Development server
npm run build            # Production build (CRITICAL: Run after each Phase)
npm run db:generate      # Generate migration
npm run db:migrate       # Run migration
npm run db:studio        # Database GUI
```

## Project Structure
```
src/
├── app/(tabs)/          # Pages: today, calendar, statistics, habits
├── components/          # UI components (ui/, habits/, calendar/, statistics/)
├── lib/
│   ├── db/              # schema.ts, index.ts, migrations/
│   ├── actions/         # Server actions (habits.ts, logs.ts)
│   ├── queries/         # DB queries
│   └── utils/           # streak.ts, heatmap.ts, date.ts
```

## TDD Workflow (CRITICAL)
**YOU MUST follow this workflow for EVERY Phase:**
1. Implement feature
2. Run `npm run build` (MANDATORY)
3. Fix ALL TypeScript/build errors
4. ONLY proceed to next Phase when build succeeds with 0 errors

## Implementation Phases
- **Phase 1**: Setup + DB (habits, habit_logs tables) → `npm run build`
- **Phase 2**: Habit CRUD + Archive → `npm run build`
- **Phase 3**: Daily Check + Streak → `npm run build`
- **Phase 4**: Heatmap Calendar → `npm run build`
- **Phase 5**: Statistics + Charts → `npm run build`

## Streak Calculation Rules
```typescript
// CRITICAL: Streak logic
- currentStreak = 어제까지 끊김 없이 체크된 연속 일수
- 오늘 체크 안 해도 streak 유지 (오늘이 아직 안 끝남)
- 어제 체크 안 했으면 → streak = 0 (리셋)
- longestStreak = 역대 최대 연속 일수
```

## Heatmap Color Rules
```typescript
completionRate === 0      → 'bg-gray-100'  // 0%
completionRate <= 0.25    → 'bg-green-200' // 1-25%
completionRate <= 0.50    → 'bg-green-400' // 26-50%
completionRate <= 0.75    → 'bg-green-600' // 51-75%
completionRate > 0.75     → 'bg-green-800' // 76-100%
```

## Critical Rules

### ALWAYS
- Run `npm run build` after EVERY Phase completion
- Use Server Components by default (no "use client" unless interactive)
- Use Server Actions for mutations (NO API routes)
- Filter archived habits: `WHERE is_archived = false`
- Handle unique constraint error (habit_id + date)

### NEVER
- Skip `npm run build` validation
- Store streak in database (calculate from logs)
- Allow duplicate check (same habit + same date)
- Use raw SQL without Drizzle ORM

### YOU MUST
- Create indexes: is_archived, category, habit_id, date
- Use CASCADE DELETE (habit → logs)
- Validate input with Zod schema
- Return error objects from Server Actions: `{ success: boolean, error?: string }`

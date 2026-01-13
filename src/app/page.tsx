import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div className="flex min-h-screen items-center justify-center">
      <div className="text-center">
        <h1 className="text-4xl font-bold mb-4">🎯 Habit Tracker</h1>
        <p className="text-muted-foreground mb-8">
          습관 추적 및 관리 앱
        </p>
        <div className="flex flex-wrap gap-3 justify-center">
          <Link href="/today">
            <Button size="lg">오늘의 습관</Button>
          </Link>
          <Link href="/calendar">
            <Button size="lg" variant="outline">캘린더</Button>
          </Link>
          <Link href="/habits">
            <Button size="lg" variant="outline">습관 관리</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}

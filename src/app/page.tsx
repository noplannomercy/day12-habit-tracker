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
        <Link href="/habits">
          <Button size="lg">시작하기</Button>
        </Link>
      </div>
    </div>
  );
}

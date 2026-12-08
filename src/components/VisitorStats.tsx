import { Component, type ReactNode, useEffect, useState } from "react";
import {
  initAndFetchVisitorStats,
  refreshVisitorStats,
  type VisitorStatsData,
} from "@/lib/visitor-stats";

const HEARTBEAT_INTERVAL_MS = 90_000;

interface ErrorBoundaryState {
  hasError: boolean;
}

class VisitorStatsErrorBoundary extends Component<{ children: ReactNode }, ErrorBoundaryState> {
  override state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  override componentDidCatch(error: unknown): void {
    console.error("VisitorStats boundary caught error:", error);
  }

  override render() {
    if (this.state.hasError) {
      return <VisitorStatsLayout stats={null} />;
    }
    return this.props.children;
  }
}

function formatStat(value: number | undefined): string {
  if (value === undefined) return "—";
  return String(value);
}

function VisitorStatsLayout({ stats }: { stats: VisitorStatsData | null }) {
  return (
    <div aria-label="إحصائيات الزيارات" className="mb-8">
      <h3 className="flex items-center gap-3 text-xl font-bold text-brand-ink">
        <span aria-hidden="true" className="h-6 w-1 shrink-0 bg-gold" />
        الزيارات
      </h3>
      <dl className="mt-4 space-y-2.5 text-sm text-brand-ink/90 tabular-nums">
        <div className="flex items-center gap-1.5">
          <dt>المتواجدون حالياً:</dt>
          <dd className="font-bold text-brand-ink">{formatStat(stats?.online)}</dd>
        </div>
        <div className="flex items-center gap-1.5">
          <dt>زيارات اليوم:</dt>
          <dd className="font-bold text-brand-ink">{formatStat(stats?.today)}</dd>
        </div>
        <div className="flex items-center gap-1.5">
          <dt>زيارات الأسبوع:</dt>
          <dd className="font-bold text-brand-ink">{formatStat(stats?.week)}</dd>
        </div>
        <div className="flex items-center gap-1.5">
          <dt>إجمالي الزيارات:</dt>
          <dd className="font-bold text-brand-ink">{formatStat(stats?.total)}</dd>
        </div>
      </dl>
    </div>
  );
}

function VisitorStatsInner() {
  const [stats, setStats] = useState<VisitorStatsData | null>(null);
  const [asyncError, setAsyncError] = useState<Error | null>(null);

  if (asyncError) {
    throw asyncError;
  }

  useEffect(() => {
    let active = true;
    let clockOffsetMs = 0;

    void initAndFetchVisitorStats()
      .then((result) => {
        if (!active) return;
        clockOffsetMs = result.clockOffsetMs;
        setStats(result.stats);
      })
      .catch((error: unknown) => {
        if (!active) return;
        setAsyncError(error instanceof Error ? error : new Error(String(error)));
      });

    const intervalId = window.setInterval(() => {
      if (document.visibilityState !== "visible") return;
      void refreshVisitorStats(clockOffsetMs)
        .then((nextStats) => {
          if (active) setStats(nextStats);
        })
        .catch((error: unknown) => {
          if (active) {
            setAsyncError(error instanceof Error ? error : new Error(String(error)));
          }
        });
    }, HEARTBEAT_INTERVAL_MS);

    return () => {
      active = false;
      window.clearInterval(intervalId);
    };
  }, []);

  return <VisitorStatsLayout stats={stats} />;
}

export function VisitorStats() {
  return (
    <VisitorStatsErrorBoundary>
      <VisitorStatsInner />
    </VisitorStatsErrorBoundary>
  );
}

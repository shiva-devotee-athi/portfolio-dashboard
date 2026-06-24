"use client";

import { useStocks } from "@/hooks/useStocks";
import { SummaryBar } from "@/components/SummaryBar";
import { PortfolioTable } from "@/components/PortfolioTable";

export default function DashboardPage() {
  const { sectors, totals, asOf, degraded, isLoading, isError } = useStocks();

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <header className="mb-6">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent">
          Portfolio dashboard
        </p>
        <h1 className="mt-1 text-2xl font-semibold text-ink-900">
          Priyanshu&rsquo;s holds
        </h1>
        <p className="mt-1 text-sm text-ink-400">
          Live CMP from Yahoo Finance · P/E earnings from Google Finance
          refresh every 15 sec
        </p>
      </header>

      <section className="mb-6">
        <SummaryBar
          totals={totals}
          asOf={asOf}
          degraded={degraded}
          isLoading={isLoading}
        />
      </section>

      {isError ? (
        <div className="rounded-xl border border-loss/30 bg-loss/5 p-6 text-sm text-loss">
          Market Data is unavailable right no. The dashboard recover
          automatically on the next Refresh.
        </div>
      ) : sectors.length === 0 ? (
        <TableSkeleton />
      ) : (
        <PortfolioTable sectors={sectors} />
      )}
    </main>
  );
}

function TableSkeleton() {
  return (
    <div className="space-y-2">
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={i}
          className="h-10 animate-pulse rounded-lg bg-ink-100"
          style={{ animationDelay: `${i * 60}ms` }}
        />
      ))}
    </div>
  );
}

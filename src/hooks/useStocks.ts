"use client";

import useSWR from "swr";
import { useMemo } from "react";
import type { StocksApiResponse, SectorSummary } from "@/types/portfolio";
import { summarizeBySector, portfolioTotals } from "@/lib/portfolioCalculations";


const REFRESH_MS = 15_000;

const fetcher = async (url: string): Promise<StocksApiResponse> => {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Request failed: ${res.status}`);
  return res.json();
};

export function useStocks() {
  const { data, error, isLoading, mutate } = useSWR<StocksApiResponse>(
    "/api/stocks",
    fetcher,
    {
      refreshInterval: REFRESH_MS,
      revalidateOnFocus: false,
      keepPreviousData: true,
      dedupingInterval: 2_000,
    },
  );

  const sectors: SectorSummary[] = useMemo(
    () => (data ? summarizeBySector(data.holdings) : []),
    [data],
  );

  const totals = useMemo(
    () => (data ? portfolioTotals(data.holdings) : null),
    [data],
  );

  return {
    sectors,
    totals,
    asOf: data?.asOf ?? null,
    degraded: data?.degraded ?? false,
    isLoading,
    isError: Boolean(error),
    refresh: mutate,
  };
}

"use client";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { useEffect, useState } from "react";

import type { Campaign } from "@/app/utils/mocks/mockData";

export default function Home() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadCampaigns() {
      try {
        const response = await fetch("/api/campaign");

        if (!response.ok) {
          throw new Error("Failed to fetch campaigns.");
        }

        const { data } = await response.json();
        console.log("Fetched campaigns:", data);
        setCampaigns(data);
      } catch (err) {
        setError(
          err instanceof Error
            ? err.message
            : "Unexpected error loading campaigns.",
        );
      }
    }

    loadCampaigns();
  }, []);

  return (
    <>
      <header className="flex h-14 shrink-0 items-center gap-3 border-b px-4 sm:px-6">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium">Dashboard</p>
          <p className="truncate text-xs text-muted-foreground">
            Campaign performance overview
          </p>
        </div>
      </header>
      <main className="flex flex-1 flex-col gap-6 bg-muted/30 p-4 sm:p-6">
        {error ? (
          <p className="text-sm text-red-600">{error}</p>
        ) : (
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[32%]">Nombre</TableHead>
                <TableHead className="w-[12%]">Estado</TableHead>
                <TableHead className="w-[14%] text-right">
                  Presupuesto total
                </TableHead>
                <TableHead className="w-[14%] text-right">
                  Gasto hasta ahora
                </TableHead>
                <TableHead className="w-[20%] text-right">
                  Barra de progreso de presupuesto (gasto / total)
                </TableHead>
                <TableHead className="w-[8%] text-right">CTR</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campaigns.map((campaign) => (
                <TableRow key={campaign.id}>
                  <TableCell className="font-medium">{campaign.name}</TableCell>
                  <TableCell>{campaign.status}</TableCell>
                  <TableCell className="text-right">
                    ${campaign.budgetTotal.toFixed(2)}
                  </TableCell>
                  <TableCell className="text-right">
                    ${campaign.budgetSpent.toFixed(2)}
                  </TableCell>
                  <TableCell className="text-right">
                    {Math.round(
                      (campaign.budgetSpent / campaign.budgetTotal) * 100,
                    )}
                    %
                  </TableCell>
                  <TableCell className="text-right">
                    {Math.round(
                      (campaign.clicks / campaign.impressions) * 100 || 0,
                    )}
                    %
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        )}
      </main>
    </>
  );
}

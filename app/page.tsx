"use client";

import SplitView from "@/lib/components/SplitView";
import { dashboardData } from "@/lib/data";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-gray-100">
      <SplitView
        title={dashboardData.title}
        framing={dashboardData.framing}
        columns={dashboardData.columns}
      />
    </main>
  );
}

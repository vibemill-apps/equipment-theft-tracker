"use client";

import { useState } from "react";
import type { Stat } from "@/lib/data";

interface StatBlockProps {
  stat: Stat;
  accentClass: string;
}

export default function StatBlock({ stat, accentClass }: StatBlockProps) {
  const [showDelta, setShowDelta] = useState(false);

  return (
    <div
      className="relative rounded-xl bg-white p-4 shadow-md border border-gray-100 cursor-pointer transition-all hover:shadow-lg hover:-translate-y-0.5"
      onClick={() => setShowDelta(!showDelta)}
    >
      <div className={`w-2 h-full absolute left-0 top-0 rounded-l-xl bg-gradient-to-b ${accentClass}`} />
      <div className="ml-3">
        <p className="text-xs font-medium text-gray-500 uppercase tracking-wider">
          {stat.label}
        </p>
        <p className="mt-1 text-2xl font-bold text-gray-800">
          {stat.value}
          <span className="ml-1 text-sm font-normal text-gray-500">{stat.unit}</span>
        </p>
        {showDelta && stat.deltaValue && (
          <div className="mt-2 p-2 bg-gray-100 rounded-lg text-sm">
            <span className="font-semibold text-gray-700">Δ {stat.deltaValue}</span>
            {stat.deltaLabel && (
              <span className="text-gray-500 ml-1">({stat.deltaLabel})</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

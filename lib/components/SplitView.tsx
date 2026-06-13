import type { Column } from "@/lib/data";
import StatBlock from "@/lib/components/StatBlock";

interface SplitViewProps {
  title: string;
  framing: string;
  columns: [Column, Column];
}

export default function SplitView({ title, framing, columns }: SplitViewProps) {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900">{title}</h1>
        <p className="mt-2 text-lg text-gray-600 max-w-2xl mx-auto">{framing}</p>
      </div>

      {/* Split columns */}
      <div className="flex flex-col md:flex-row gap-0 md:gap-6 relative">
        {/* Divider – visible only on md+ */}
        <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent" />

        {columns.map((col, idx) => (
          <div
            key={col.id}
            className={`flex-1 p-4 rounded-2xl ${col.bgClass} border border-gray-200/60`}
          >
            <h2 className="text-xl font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span
                className={`inline-block w-3 h-3 rounded-full bg-gradient-to-br ${col.accentClass}`}
              />
              {col.label}
            </h2>
            <div className="space-y-3">
              {col.stats.map((stat) => (
                <StatBlock key={stat.id} stat={stat} accentClass={col.accentClass} />
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Synthesis paragraph */}
      <div className="mt-10 p-5 bg-white rounded-xl shadow-sm border border-gray-200 text-center">
        <p className="text-gray-700 text-base">
          <span className="font-semibold">Synthesis:</span> While the planned logistics expected seamless delivery, the
          actual theft of ~50 items (including match boots and tournament balls) has disrupted preparations.
          Two individuals are in custody; the investigation continues. The FA is working to replace stolen gear
          before the squad&apos;s first training session.
        </p>
      </div>
    </div>
  );
}

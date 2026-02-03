"use client";

import { motion } from "framer-motion";

type FilterType = "all" | "income" | "expense";
type DateRange = { from: string; to: string } | null;

interface FiltersProps {
  typeFilter: FilterType;
  setTypeFilter: (v: FilterType) => void;
  dateRange: DateRange;
  setDateRange: React.Dispatch<React.SetStateAction<DateRange>>;
}

export function Filters({
  typeFilter,
  setTypeFilter,
  dateRange,
  setDateRange,
}: FiltersProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-wrap items-center gap-4"
    >
      <div className="flex rounded-xl overflow-hidden border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800/50 p-0.5">
        {(["all", "income", "expense"] as const).map((value) => (
          <button
            key={value}
            type="button"
            onClick={() => setTypeFilter(value)}
            className={`px-4 py-2 text-sm font-medium rounded-lg transition ${
              typeFilter === value
                ? "bg-slate-900 dark:bg-white text-white dark:text-slate-900"
                : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100"
            }`}
          >
            {value === "all" ? "Все" : value === "income" ? "Доходы" : "Расходы"}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <input
          type="date"
          value={dateRange?.from ?? ""}
          onChange={(e) =>
            setDateRange((prev) => ({
              from: e.target.value,
              to: prev?.to ?? "",
            }))
          }
          className="rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
        />
        <span className="text-slate-400">—</span>
        <input
          type="date"
          value={dateRange?.to ?? ""}
          onChange={(e) =>
            setDateRange((prev) => ({
              from: prev?.from ?? "",
              to: e.target.value,
            }))
          }
          className="rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-2 text-sm text-slate-900 dark:text-slate-100"
        />
        {(dateRange?.from || dateRange?.to) && (
          <button
            type="button"
            onClick={() => setDateRange(null)}
            className="text-sm text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
          >
            Сбросить даты
          </button>
        )}
      </div>
    </motion.div>
  );
}

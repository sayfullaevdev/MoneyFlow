"use client";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import type { Transaction } from "@/lib/types";

function formatMoney(n: number) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "UZS",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);
}

export function ChartByDay({ transactions }: { transactions: Transaction[] }) {
  const byDay = transactions.reduce<
    Record<string, { income: number; expense: number; date: string }>
  >((acc, t) => {
    const d = new Date(t.created_at);
    const key = d.toISOString().slice(0, 10);
    const dayLabel = d.toLocaleDateString("ru-RU", {
      day: "2-digit",
      month: "short",
    });
    if (!acc[key]) acc[key] = { income: 0, expense: 0, date: dayLabel };
    if (t.type === "income") acc[key].income += Number(t.amount);
    else acc[key].expense += Number(t.amount);
    return acc;
  }, {});

  const data = Object.entries(byDay)
    .map(([key, v]) => ({
      day: v.date,
      income: v.income,
      expense: v.expense,
      balance: v.income - v.expense,
      _sort: key,
    }))
    .sort((a, b) => a._sort.localeCompare(b._sort));

  if (data.length === 0) {
    return (
      <div className="h-64 flex items-center justify-center text-slate-500 dark:text-slate-400 text-sm">
        Нет данных за выбранный период
      </div>
    );
  }

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 5, right: 5, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgb(16 185 129)" stopOpacity={0.4} />
              <stop offset="100%" stopColor="rgb(16 185 129)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" className="stroke-slate-200 dark:stroke-slate-700" />
          <XAxis
            dataKey="day"
            tick={{ fontSize: 12 }}
            stroke="currentColor"
            className="text-slate-500"
          />
          <YAxis
            tickFormatter={(v) => (v >= 1000 ? `${v / 1000}k` : String(v))}
            tick={{ fontSize: 12 }}
            stroke="currentColor"
            className="text-slate-500"
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "var(--tw-bg-opacity)",
              border: "1px solid rgba(255,255,255,0.1)",
              borderRadius: "12px",
            }}
            formatter={(value: number) => [formatMoney(value), ""]}
            labelFormatter={(label) => `День: ${label}`}
          />
          <Area
            type="monotone"
            dataKey="balance"
            stroke="rgb(16 185 129)"
            strokeWidth={2}
            fill="url(#balanceGradient)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

"use client";

import { useState, useCallback } from "react";
import { motion } from "framer-motion";
import { Wallet, TrendingUp, TrendingDown, Pencil, Check } from "lucide-react";
import { toast } from "sonner";

function formatMoney(n: number) {
  return new Intl.NumberFormat("ru-RU", {
    style: "currency",
    currency: "UZS",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);
}

function formatWithSpaces(n: number): string {
  if (!n || Number.isNaN(n)) return "";
  const str = Math.floor(n).toString();
  return str.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
function parseAmount(s: string): number {
  const digits = s.replace(/\s/g, "").replace(/\D/g, "");
  return digits === "" ? 0 : Number(digits);
}

export function BalanceCards({
  balance,
  initialBalance,
  onInitialBalanceSave,
  income,
  expense,
}: {
  balance: number;
  initialBalance: number;
  onInitialBalanceSave: (value: number) => Promise<void>;
  income: number;
  expense: number;
}) {
  const [editingInitial, setEditingInitial] = useState(false);
  const [initialInput, setInitialInput] = useState(formatWithSpaces(initialBalance));
  const [saving, setSaving] = useState(false);

  const handleSaveInitial = useCallback(async () => {
    const value = parseAmount(initialInput);
    setSaving(true);
    try {
      await onInitialBalanceSave(value);
      setInitialInput(formatWithSpaces(value));
      setEditingInitial(false);
      toast.success("Начальный баланс сохранён");
    } catch (e) {
      toast.error(e instanceof Error ? e.message : "Ошибка сохранения");
    } finally {
      setSaving(false);
    }
  }, [initialInput, onInitialBalanceSave]);

  const cards = [
    {
      label: "Баланс",
      value: formatMoney(balance),
      sub: "начальный + доход − расход",
      icon: Wallet,
      className: "text-slate-900 dark:text-slate-100",
      bg: "from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800",
    },
    {
      label: "Доход",
      value: formatMoney(income),
      icon: TrendingUp,
      className: "text-emerald-600 dark:text-emerald-400",
      bg: "from-emerald-50 to-emerald-100 dark:from-emerald-900/30 dark:to-emerald-800/20",
    },
    {
      label: "Расход",
      value: formatMoney(expense),
      icon: TrendingDown,
      className: "text-red-600 dark:text-red-400",
      bg: "from-red-50 to-red-100 dark:from-red-900/30 dark:to-red-800/20",
    },
  ];

  return (
    <div className="space-y-4">
      <div className="glass-card p-4 md:p-5 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-700 dark:to-slate-800 rounded-2xl">
        <div className="flex items-center justify-between gap-2">
          <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
            Начальный баланс
          </span>
          {editingInitial ? (
            <div className="flex items-center gap-2 flex-1 justify-end flex-wrap">
              <input
                type="text"
                inputMode="numeric"
                value={initialInput}
                onChange={(e) => setInitialInput(formatWithSpaces(parseAmount(e.target.value)))}
                onKeyDown={(e) => e.key === "Enter" && handleSaveInitial()}
                className="w-28 sm:w-36 rounded-lg border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 px-3 py-1.5 text-right text-slate-900 dark:text-slate-100"
              />
              <button
                type="button"
                onClick={handleSaveInitial}
                disabled={saving}
                className="p-2 rounded-lg bg-emerald-500 text-white hover:bg-emerald-600 disabled:opacity-50"
                aria-label="Сохранить"
              >
                <Check className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => { setEditingInitial(false); setInitialInput(formatWithSpaces(initialBalance)); }}
                className="p-2 rounded-lg text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700"
                aria-label="Отмена"
              >
                ✕
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => { setEditingInitial(true); setInitialInput(formatWithSpaces(initialBalance)); }}
              className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100"
            >
              <span className="font-semibold">{formatMoney(initialBalance)}</span>
              <Pencil className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {cards.map((card, i) => (
          <motion.div
            key={card.label}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
            className={`glass-card p-4 md:p-5 bg-gradient-to-br ${card.bg}`}
          >
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {card.label}
              </span>
              <card.icon className={`w-5 h-5 ${card.className}`} />
            </div>
            <p className={`mt-2 text-xl font-bold ${card.className}`}>
              {card.value}
            </p>
            {"sub" in card && card.sub && (
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{card.sub}</p>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

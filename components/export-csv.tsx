"use client";

import { useCallback } from "react";
import { Download } from "lucide-react";
import type { Transaction } from "@/lib/types";
import { toast } from "sonner";

function formatDate(s: string) {
  return new Date(s).toLocaleDateString("ru-RU");
}

export function ExportCsv({ transactions }: { transactions: Transaction[] }) {
  const exportCsv = useCallback(() => {
    if (transactions.length === 0) {
      toast.info("Нет данных для экспорта");
      return;
    }
    const headers = ["Дата", "Тип", "Описание", "Сумма"];
    const rows = transactions.map((t) => [
      formatDate(t.created_at),
      t.type === "income" ? "Доход" : "Расход",
      `"${t.title.replace(/"/g, '""')}"`,
      String(t.amount),
    ]);
    const csv = [headers.join(";"), ...rows.map((r) => r.join(";"))].join("\n");
    const blob = new Blob(["\uFEFF" + csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `transactions-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("CSV скачан");
  }, [transactions]);

  return (
    <button
      type="button"
      onClick={exportCsv}
      className="inline-flex items-center gap-2 rounded-xl glass px-4 py-2.5 text-sm font-medium hover:opacity-90 transition"
    >
      <Download className="w-4 h-4" />
      Экспорт CSV
    </button>
  );
}

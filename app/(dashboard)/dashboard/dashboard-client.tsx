"use client";

import { useState, useMemo } from "react";
import { createClient } from "@/lib/supabase/client";
import type { Transaction } from "@/lib/types";
import { BalanceCards } from "@/components/balance-cards";
import { AddTransactionForm } from "@/components/add-transaction-form";
import { TransactionList } from "@/components/transaction-list";
import { Filters } from "@/components/filters";
import { ChartByDay } from "@/components/chart-by-day";
import { ExpensePieChart } from "@/components/expense-pie-chart";
import { ExportCsv } from "@/components/export-csv";
import { motion, AnimatePresence } from "framer-motion";

type FilterType = "all" | "income" | "expense";
type DateRange = { from: string; to: string } | null;

interface DashboardClientProps {
  initialTransactions: Transaction[];
  userId: string;
  initialBalance: number;
}

export function DashboardClient({
  initialTransactions,
  userId,
  initialBalance: initialBalanceProp,
}: DashboardClientProps) {
  const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
  const [typeFilter, setTypeFilter] = useState<FilterType>("all");
  const [dateRange, setDateRange] = useState<DateRange>(null);
  const [initialBalance, setInitialBalance] = useState(initialBalanceProp);

  const filtered = useMemo(() => {
    let list = [...transactions];
    if (typeFilter === "income") list = list.filter((t) => t.type === "income");
    if (typeFilter === "expense") list = list.filter((t) => t.type === "expense");
    if (dateRange?.from) {
      list = list.filter((t) => new Date(t.created_at) >= new Date(dateRange.from));
    }
    if (dateRange?.to) {
      const to = new Date(dateRange.to);
      to.setHours(23, 59, 59, 999);
      list = list.filter((t) => new Date(t.created_at) <= to);
    }
    return list.sort(
      (a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime()
    );
  }, [transactions, typeFilter, dateRange]);

  const stats = useMemo(() => {
    const income = filtered
      .filter((t) => t.type === "income")
      .reduce((s, t) => s + Number(t.amount), 0);
    const expense = filtered
      .filter((t) => t.type === "expense")
      .reduce((s, t) => s + Number(t.amount), 0);
    const balance = initialBalance + income - expense;
    return { balance, income, expense };
  }, [filtered, initialBalance]);

  async function addTransaction(t: Omit<Transaction, "id" | "user_id" | "created_at">) {
    const supabase = createClient();
    const amount = Number(t.amount);
    if (!Number.isFinite(amount) || amount <= 0) throw new Error("Некорректная сумма");
    const { data, error } = await supabase
      .from("transactions")
      .insert({
        user_id: userId,
        type: t.type,
        amount,
        title: String(t.title).trim(),
      })
      .select()
      .single();
    if (error) throw new Error(error.message);
    setTransactions((prev) => [data, ...prev]);
  }

  async function deleteTransaction(id: string) {
    const supabase = createClient();
    await supabase.from("transactions").delete().eq("id", id);
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  }

  async function saveInitialBalance(value: number) {
    const supabase = createClient();
    const { error } = await supabase
      .from("user_settings")
      .upsert({ user_id: userId, initial_balance: value, updated_at: new Date().toISOString() }, { onConflict: "user_id" });
    if (error) throw new Error(error.message);
    setInitialBalance(value);
  }

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <h1 className="text-2xl font-bold">Дашборд</h1>
        <ExportCsv transactions={filtered} />
      </div>

      <BalanceCards
        balance={stats.balance}
        initialBalance={initialBalance}
        onInitialBalanceSave={saveInitialBalance}
        income={stats.income}
        expense={stats.expense}
      />

      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-4 md:p-6"
      >
        <h2 className="text-lg font-semibold mb-4">Новая операция</h2>
        <AddTransactionForm onSubmit={addTransaction} />
      </motion.section>

      <Filters
        typeFilter={typeFilter}
        setTypeFilter={setTypeFilter}
        dateRange={dateRange}
        setDateRange={setDateRange}
      />

      <div className="grid md:grid-cols-2 gap-6">
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="glass-card p-4 md:p-6"
        >
          <h2 className="text-lg font-semibold mb-4">По дням</h2>
          <ChartByDay transactions={filtered} />
        </motion.section>
        <motion.section
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card p-4 md:p-6"
        >
          <h2 className="text-lg font-semibold mb-4">Расходы по категориям</h2>
          <ExpensePieChart transactions={filtered} />
        </motion.section>
      </div>

      <motion.section
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="glass-card p-4 md:p-6"
      >
        <h2 className="text-lg font-semibold mb-4">Операции</h2>
        <AnimatePresence mode="popLayout">
          <TransactionList
            transactions={filtered}
            onDelete={deleteTransaction}
            emptyMessage="Нет операций. Добавьте первую."
          />
        </AnimatePresence>
      </motion.section>
    </div>
  );
}

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { DashboardClient } from "./dashboard-client";

export default async function DashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: transactions } = await supabase
    .from("transactions")
    .select("*")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  let initialBalance = 0;
  try {
    const { data: settings } = await supabase
      .from("user_settings")
      .select("initial_balance")
      .eq("user_id", user.id)
      .maybeSingle();
    initialBalance = settings?.initial_balance != null ? Number(settings.initial_balance) : 0;
  } catch {
    // Таблица user_settings может ещё не существовать — выполните миграцию 002_user_settings.sql
  }

  return (
    <DashboardClient
      initialTransactions={transactions ?? []}
      userId={user.id}
      initialBalance={initialBalance}
    />
  );
}

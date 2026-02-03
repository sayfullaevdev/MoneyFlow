import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Logo from "@/app/public/Logo.png";

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-6">
      <div className="glass-card p-10 max-w-md w-full text-center space-y-6">
        <div className="flex flex-col items-center gap-3">
          <Image
            src={Logo}
            alt="Расчёт"
            width={72}
            height={72}
            priority
            className="rounded-2xl"
          />
          <h1 className="text-3xl font-bold">Расчёт</h1>
        </div>
        <p className="text-slate-600 dark:text-slate-400">
          Учёт доходов и расходов. Вход в личный кабинет.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link
            href="/login"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-3 font-medium hover:opacity-90 transition"
          >
            Войти
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/signup"
            className="inline-flex items-center justify-center rounded-xl border border-slate-300 dark:border-slate-600 px-6 py-3 font-medium hover:bg-slate-100 dark:hover:bg-slate-800 transition"
          >
            Регистрация
          </Link>
        </div>
      </div>
    </main>
  );
}

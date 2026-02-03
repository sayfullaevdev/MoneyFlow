"use client";

import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { toast } from "sonner";
import { motion } from "framer-motion";
import { Plus, Loader2 } from "lucide-react";
import type { TransactionType } from "@/lib/types";

function formatAmountDisplay(n: number): string {
  if (!n || Number.isNaN(n)) return "";
  const str = Math.floor(n).toString();
  return str.replace(/\B(?=(\d{3})+(?!\d))/g, " ");
}
function parseAmountInput(s: string): number {
  const digits = s.replace(/\s/g, "").replace(/\D/g, "");
  return digits === "" ? 0 : Number(digits);
}

const schema = z.object({
  title: z.string().min(1, "Введите описание"),
  amount: z.coerce.number().positive("Сумма должна быть больше 0"),
  type: z.enum(["income", "expense"]),
});

type FormData = z.infer<typeof schema>;

interface AddTransactionFormProps {
  onSubmit: (data: {
    title: string;
    amount: number;
    type: TransactionType;
  }) => Promise<void>;
}

export function AddTransactionForm({ onSubmit }: AddTransactionFormProps) {
  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { type: "expense", amount: 0 },
  });

  async function submit(data: FormData) {
    try {
      await onSubmit(data);
      toast.success("Операция добавлена");
      reset();
    } catch (e) {
      const message = e instanceof Error ? e.message : "Ошибка при добавлении";
      toast.error(message);
    }
  }

  return (
    <form onSubmit={handleSubmit(submit)} className="flex flex-col sm:flex-row gap-4">
      <div className="flex-1">
        <input
          {...register("title")}
          placeholder="Описание"
          className="w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 px-4 py-2.5 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:ring-2 focus:ring-emerald-500 outline-none"
        />
        {errors.title && (
          <p className="mt-1 text-sm text-red-500">{errors.title.message}</p>
        )}
      </div>
      <div className="w-full sm:w-40">
        <Controller
          name="amount"
          control={control}
          render={({ field }) => (
            <input
              type="text"
              inputMode="numeric"
              placeholder="Сумма"
              value={formatAmountDisplay(field.value)}
              onChange={(e) => field.onChange(parseAmountInput(e.target.value))}
              onBlur={field.onBlur}
              className="w-full rounded-xl border border-slate-200 dark:border-slate-600 bg-white dark:bg-slate-800 px-4 py-2.5 text-slate-900 dark:text-slate-100 placeholder:text-slate-400 focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          )}
        />
        {errors.amount && (
          <p className="mt-1 text-sm text-red-500">{errors.amount.message}</p>
        )}
      </div>
      <div className="flex gap-2">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            {...register("type")}
            type="radio"
            value="income"
            className="w-4 h-4 text-emerald-500"
          />
          <span className="text-sm">Доход</span>
        </label>
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            {...register("type")}
            type="radio"
            value="expense"
            className="w-4 h-4 text-red-500"
          />
          <span className="text-sm">Расход</span>
        </label>
      </div>
      <motion.button
        type="submit"
        disabled={isSubmitting}
        whileTap={{ scale: 0.98 }}
        className="rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 px-6 py-2.5 font-medium flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50 transition"
      >
        {isSubmitting ? (
          <Loader2 className="w-5 h-5 animate-spin" />
        ) : (
          <>
            <Plus className="w-5 h-5" />
            Добавить
          </>
        )}
      </motion.button>
    </form>
  );
}

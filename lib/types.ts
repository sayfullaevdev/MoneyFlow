export type TransactionType = "income" | "expense";

export interface Transaction {
  id: string;
  user_id: string;
  type: TransactionType;
  amount: number;
  title: string;
  created_at: string;
}

export interface TransactionInsert {
  user_id: string;
  type: TransactionType;
  amount: number;
  title: string;
}

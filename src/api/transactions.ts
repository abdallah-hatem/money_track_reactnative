import apiClient from "./client";

export interface Transaction {
  id: string;
  amount: number;
  type: "income" | "expense";
  category: string;
  description: string;
  date: string;
}

export const getTransactions = async (
  email: string,
): Promise<Transaction[]> => {
  const response = await apiClient.get(`/transactions?email=${email}`);
  return response.data;
};

export const addTransaction = async (data: {
  amount: number;
  type: "income" | "expense";
  description: string;
  email: string;
  category?: string;
}) => {
  const response = await apiClient.post("/transactions", data);
  return response.data;
};

export const parseTransaction = async (data: {
  text: string;
  email: string;
}) => {
  const response = await apiClient.post("/transactions/parse", data);
  return response.data;
};

export const getDailySummary = async (email: string) => {
  const response = await apiClient.get(`/summary/today?email=${email}`);
  return response.data;
};

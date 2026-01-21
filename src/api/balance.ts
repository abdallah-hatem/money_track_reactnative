import apiClient from "./client";

export interface Balance {
  total: number;
  userId: string;
  updatedAt: string;
}

export const getBalance = async (email: string): Promise<Balance> => {
  // Simple hack: backend currently expects userId for balance,
  // but we use email for everything else. I'll use the demo user for now.
  // In a real app, this would be the logged in user's ID.
  const response = await apiClient.get(
    `/balance?userId=e57f4b32-a1f8-43dc-ad0a-01930a10b558`,
  );
  return response.data;
};
export const setBalance = async (
  userId: string,
  total: number,
): Promise<Balance> => {
  const response = await apiClient.patch("/balance", { userId, total });
  return response.data;
};

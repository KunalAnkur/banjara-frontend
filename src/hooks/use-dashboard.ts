import { useQuery } from "@tanstack/react-query";
import { dashboardApi } from "@/lib/api";

export const useDashboardStats = (period?: "today" | "7days" | "30days") => {
  return useQuery({
    queryKey: ["dashboard-stats", period],
    queryFn: async () => {
      const response = await dashboardApi.getStats(period);
      return response.data;
    },
  });
};


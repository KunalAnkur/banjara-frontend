import { useQuery } from "@tanstack/react-query";
import { homeApi } from "@/lib/api";

export const useHomeData = () => {
  return useQuery({
    queryKey: ["home-data"],
    queryFn: async () => {
      const response = await homeApi.getHomeData();
      return response.data;
    },
  });
};


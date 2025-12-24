import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { kitchenRequirementsApi, KitchenRequirement } from "@/lib/api";
import { toast } from "sonner";

export const useKitchenRequirements = (params?: {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
  sortBy?: string;
  order?: "asc" | "desc";
}) => {
  return useQuery({
    queryKey: ["kitchen-requirements", params],
    queryFn: async () => {
      const response = await kitchenRequirementsApi.getAll(params);
      return response.data;
    },
  });
};

export const useKitchenRequirement = (id: string) => {
  return useQuery({
    queryKey: ["kitchen-requirement", id],
    queryFn: async () => {
      const response = await kitchenRequirementsApi.getById(id);
      return response.data;
    },
    enabled: !!id,
  });
};

export const useCreateKitchenRequirement = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      return kitchenRequirementsApi.create(formData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["kitchen-requirements"] });
      toast.success("Requirement submitted successfully!");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to submit requirement");
    },
  });
};

export const useUpdateKitchenRequirementStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      status,
    }: {
      id: string;
      status: "New" | "Processing" | "Delivered" | "Closed";
    }) => {
      return kitchenRequirementsApi.updateStatus(id, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["kitchen-requirements"] });
      toast.success("Status updated successfully");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to update status");
    },
  });
};

export const useDeleteKitchenRequirement = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      return kitchenRequirementsApi.delete(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["kitchen-requirements"] });
      toast.success("Requirement deleted successfully");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to delete requirement");
    },
  });
};


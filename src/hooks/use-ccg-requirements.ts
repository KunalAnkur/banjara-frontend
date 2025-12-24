import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { ccgRequirementsApi, CCGRequirement } from "@/lib/api";
import { toast } from "sonner";

export const useCCGRequirements = (params?: {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
  sortBy?: string;
  order?: "asc" | "desc";
}) => {
  return useQuery({
    queryKey: ["ccg-requirements", params],
    queryFn: async () => {
      const response = await ccgRequirementsApi.getAll(params);
      return response.data;
    },
  });
};

export const useCCGRequirement = (id: string) => {
  return useQuery({
    queryKey: ["ccg-requirement", id],
    queryFn: async () => {
      const response = await ccgRequirementsApi.getById(id);
      return response.data;
    },
    enabled: !!id,
  });
};

export const useCreateCCGRequirement = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      return ccgRequirementsApi.create(formData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ccg-requirements"] });
      toast.success("Requirement submitted successfully!");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to submit requirement");
    },
  });
};

export const useUpdateCCGRequirementStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      status,
    }: {
      id: string;
      status: "New" | "Processing" | "Delivered" | "Closed";
    }) => {
      return ccgRequirementsApi.updateStatus(id, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ccg-requirements"] });
      toast.success("Status updated successfully");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to update status");
    },
  });
};

export const useDeleteCCGRequirement = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      return ccgRequirementsApi.delete(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["ccg-requirements"] });
      toast.success("Requirement deleted successfully");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to delete requirement");
    },
  });
};


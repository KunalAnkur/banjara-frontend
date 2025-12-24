import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { staffRequirementsApi, StaffRequirement } from "@/lib/api";
import { toast } from "sonner";

export const useStaffRequirements = (params?: {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
  sortBy?: string;
  order?: "asc" | "desc";
}) => {
  return useQuery({
    queryKey: ["staff-requirements", params],
    queryFn: async () => {
      const response = await staffRequirementsApi.getAll(params);
      return response.data;
    },
  });
};

export const useStaffRequirement = (id: string) => {
  return useQuery({
    queryKey: ["staff-requirement", id],
    queryFn: async () => {
      const response = await staffRequirementsApi.getById(id);
      return response.data;
    },
    enabled: !!id,
  });
};

export const useCreateStaffRequirement = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      return staffRequirementsApi.create(formData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["staff-requirements"] });
      toast.success("Requirement submitted successfully!");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to submit requirement");
    },
  });
};

export const useUpdateStaffRequirementStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      status,
    }: {
      id: string;
      status: "New" | "Contacted" | "Hired" | "Closed";
    }) => {
      return staffRequirementsApi.updateStatus(id, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["staff-requirements"] });
      toast.success("Status updated successfully");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to update status");
    },
  });
};

export const useDeleteStaffRequirement = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      return staffRequirementsApi.delete(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["staff-requirements"] });
      toast.success("Requirement deleted successfully");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to delete requirement");
    },
  });
};


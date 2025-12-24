import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { jobSeekersApi, JobSeeker } from "@/lib/api";
import { toast } from "sonner";

export const useJobSeekers = (params?: {
  page?: number;
  limit?: number;
  status?: string;
  search?: string;
  sortBy?: string;
  order?: "asc" | "desc";
}) => {
  return useQuery({
    queryKey: ["job-seekers", params],
    queryFn: async () => {
      const response = await jobSeekersApi.getAll(params);
      return response.data;
    },
  });
};

export const useJobSeeker = (id: string) => {
  return useQuery({
    queryKey: ["job-seeker", id],
    queryFn: async () => {
      const response = await jobSeekersApi.getById(id);
      return response.data;
    },
    enabled: !!id,
  });
};

export const useCreateJobSeeker = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (formData: FormData) => {
      return jobSeekersApi.create(formData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["job-seekers"] });
      toast.success("Application submitted successfully!");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to submit application");
    },
  });
};

export const useUpdateJobSeekerStatus = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      status,
    }: {
      id: string;
      status: "New" | "Contacted" | "Closed";
    }) => {
      return jobSeekersApi.updateStatus(id, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["job-seekers"] });
      toast.success("Status updated successfully");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to update status");
    },
  });
};

export const useDeleteJobSeeker = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      return jobSeekersApi.delete(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["job-seekers"] });
      toast.success("Job seeker deleted successfully");
    },
    onError: (error: Error) => {
      toast.error(error.message || "Failed to delete job seeker");
    },
  });
};


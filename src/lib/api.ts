import { apiClient, ApiResponse, PaginatedResponse } from "./api-client";

// Types
export interface Admin {
  id: string;
  email: string;
  name: string;
  role: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  admin: Admin;
}

export interface JobSeeker {
  id: string;
  photoUrl?: string;
  fullName: string;
  age?: number;
  location?: string;
  jobProfile: string;
  experienceYears: number;
  phone: string;
  lastSalary?: number;
  expectedSalary?: number;
  resumeUrl?: string;
  status: "New" | "Contacted" | "Closed";
  createdAt: string;
}

export interface StaffRequirement {
  id: string;
  photoUrl?: string;
  hotelName: string;
  location?: string;
  ownerName: string;
  contactNumber: string;
  requirementsDocUrl?: string;
  status: "New" | "Contacted" | "Hired" | "Closed";
  createdAt: string;
}

export interface KitchenRequirement {
  id: string;
  photoUrl?: string;
  hotelName: string;
  location?: string;
  ownerName: string;
  contactNumber: string;
  requirementsDocUrl?: string;
  status: "New" | "Processing" | "Delivered" | "Closed";
  createdAt: string;
}

export interface CCGRequirement {
  id: string;
  photoUrl?: string;
  hotelName: string;
  location?: string;
  ownerName: string;
  contactNumber: string;
  requirementsDocUrl?: string;
  status: "New" | "Processing" | "Delivered" | "Closed";
  createdAt: string;
}

export interface DashboardStats {
  period: string;
  totalSubmissions: number;
  categories: {
    jobSeekers: {
      total: number;
      new: number;
      contacted: number;
      closed: number;
    };
    staffRequirements: {
      total: number;
      new: number;
      contacted: number;
      hired: number;
      closed: number;
    };
    kitchenRequirements: {
      total: number;
      new: number;
      processing: number;
      delivered: number;
      closed: number;
    };
    ccgRequirements: {
      total: number;
      new: number;
      processing: number;
      delivered: number;
      closed: number;
    };
  };
  chartData: Array<{ name: string; value: number }>;
}

// Auth API
export const authApi = {
  login: async (credentials: LoginRequest): Promise<ApiResponse<LoginResponse>> => {
    return apiClient.post<LoginResponse>("/auth/login", credentials);
  },

  logout: async (): Promise<ApiResponse<void>> => {
    return apiClient.post<void>("/auth/logout");
  },

  getMe: async (): Promise<ApiResponse<Admin>> => {
    return apiClient.get<Admin>("/auth/me");
  },
};

// Job Seekers API
export const jobSeekersApi = {
  create: async (formData: FormData): Promise<ApiResponse<Partial<JobSeeker>>> => {
    return apiClient.post<Partial<JobSeeker>>("/job-seekers", formData);
  },

  getAll: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
    search?: string;
    sortBy?: string;
    order?: "asc" | "desc";
  }): Promise<ApiResponse<PaginatedResponse<JobSeeker>>> => {
    const queryParams: Record<string, string> = {};
    if (params?.page) queryParams.page = params.page.toString();
    if (params?.limit) queryParams.limit = params.limit.toString();
    if (params?.status) queryParams.status = params.status;
    if (params?.search) queryParams.search = params.search;
    if (params?.sortBy) queryParams.sortBy = params.sortBy;
    if (params?.order) queryParams.order = params.order;

    return apiClient.get<PaginatedResponse<JobSeeker>>("/job-seekers", queryParams);
  },

  getById: async (id: string): Promise<ApiResponse<JobSeeker>> => {
    return apiClient.get<JobSeeker>(`/job-seekers/${id}`);
  },

  updateStatus: async (
    id: string,
    status: "New" | "Contacted" | "Closed"
  ): Promise<ApiResponse<JobSeeker>> => {
    return apiClient.patch<JobSeeker>(`/job-seekers/${id}/status`, { status });
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    return apiClient.delete<void>(`/job-seekers/${id}`);
  },
};

// Staff Requirements API
export const staffRequirementsApi = {
  create: async (formData: FormData): Promise<ApiResponse<Partial<StaffRequirement>>> => {
    return apiClient.post<Partial<StaffRequirement>>("/staff-requirements", formData);
  },

  getAll: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
    search?: string;
    sortBy?: string;
    order?: "asc" | "desc";
  }): Promise<ApiResponse<PaginatedResponse<StaffRequirement>>> => {
    const queryParams: Record<string, string> = {};
    if (params?.page) queryParams.page = params.page.toString();
    if (params?.limit) queryParams.limit = params.limit.toString();
    if (params?.status) queryParams.status = params.status;
    if (params?.search) queryParams.search = params.search;
    if (params?.sortBy) queryParams.sortBy = params.sortBy;
    if (params?.order) queryParams.order = params.order;

    return apiClient.get<PaginatedResponse<StaffRequirement>>(
      "/staff-requirements",
      queryParams
    );
  },

  getById: async (id: string): Promise<ApiResponse<StaffRequirement>> => {
    return apiClient.get<StaffRequirement>(`/staff-requirements/${id}`);
  },

  updateStatus: async (
    id: string,
    status: "New" | "Contacted" | "Hired" | "Closed"
  ): Promise<ApiResponse<StaffRequirement>> => {
    return apiClient.patch<StaffRequirement>(`/staff-requirements/${id}/status`, { status });
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    return apiClient.delete<void>(`/staff-requirements/${id}`);
  },
};

// Kitchen Requirements API
export const kitchenRequirementsApi = {
  create: async (formData: FormData): Promise<ApiResponse<Partial<KitchenRequirement>>> => {
    return apiClient.post<Partial<KitchenRequirement>>("/kitchen-requirements", formData);
  },

  getAll: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
    search?: string;
    sortBy?: string;
    order?: "asc" | "desc";
  }): Promise<ApiResponse<PaginatedResponse<KitchenRequirement>>> => {
    const queryParams: Record<string, string> = {};
    if (params?.page) queryParams.page = params.page.toString();
    if (params?.limit) queryParams.limit = params.limit.toString();
    if (params?.status) queryParams.status = params.status;
    if (params?.search) queryParams.search = params.search;
    if (params?.sortBy) queryParams.sortBy = params.sortBy;
    if (params?.order) queryParams.order = params.order;

    return apiClient.get<PaginatedResponse<KitchenRequirement>>(
      "/kitchen-requirements",
      queryParams
    );
  },

  getById: async (id: string): Promise<ApiResponse<KitchenRequirement>> => {
    return apiClient.get<KitchenRequirement>(`/kitchen-requirements/${id}`);
  },

  updateStatus: async (
    id: string,
    status: "New" | "Processing" | "Delivered" | "Closed"
  ): Promise<ApiResponse<KitchenRequirement>> => {
    return apiClient.patch<KitchenRequirement>(`/kitchen-requirements/${id}/status`, {
      status,
    });
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    return apiClient.delete<void>(`/kitchen-requirements/${id}`);
  },
};

// CCG Requirements API
export const ccgRequirementsApi = {
  create: async (formData: FormData): Promise<ApiResponse<Partial<CCGRequirement>>> => {
    return apiClient.post<Partial<CCGRequirement>>("/ccg-requirements", formData);
  },

  getAll: async (params?: {
    page?: number;
    limit?: number;
    status?: string;
    search?: string;
    sortBy?: string;
    order?: "asc" | "desc";
  }): Promise<ApiResponse<PaginatedResponse<CCGRequirement>>> => {
    const queryParams: Record<string, string> = {};
    if (params?.page) queryParams.page = params.page.toString();
    if (params?.limit) queryParams.limit = params.limit.toString();
    if (params?.status) queryParams.status = params.status;
    if (params?.search) queryParams.search = params.search;
    if (params?.sortBy) queryParams.sortBy = params.sortBy;
    if (params?.order) queryParams.order = params.order;

    return apiClient.get<PaginatedResponse<CCGRequirement>>("/ccg-requirements", queryParams);
  },

  getById: async (id: string): Promise<ApiResponse<CCGRequirement>> => {
    return apiClient.get<CCGRequirement>(`/ccg-requirements/${id}`);
  },

  updateStatus: async (
    id: string,
    status: "New" | "Processing" | "Delivered" | "Closed"
  ): Promise<ApiResponse<CCGRequirement>> => {
    return apiClient.patch<CCGRequirement>(`/ccg-requirements/${id}/status`, { status });
  },

  delete: async (id: string): Promise<ApiResponse<void>> => {
    return apiClient.delete<void>(`/ccg-requirements/${id}`);
  },
};

// Dashboard API
export const dashboardApi = {
  getStats: async (period?: "today" | "7days" | "30days"): Promise<ApiResponse<DashboardStats>> => {
    const params: Record<string, string> = {};
    if (period) params.period = period;
    return apiClient.get<DashboardStats>("/dashboard/stats", params);
  },
};

// Home API Types
export interface OccupiedPerson {
  name: string;
  image: string;
}

export interface VerifiedResort {
  name: string;
  logo: string;
  address?: string;
}

export interface HomeData {
  occupiedPeople: OccupiedPerson[];
  verifiedResorts: VerifiedResort[];
}

// Home API
export const homeApi = {
  getHomeData: async (): Promise<ApiResponse<HomeData>> => {
    return apiClient.get<HomeData>("/home");
  },
};


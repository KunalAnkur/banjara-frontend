import { useState, useEffect } from "react";
import { useStaffRequirements, useUpdateStaffRequirementStatus, useDeleteStaffRequirement } from "@/hooks/use-staff-requirements";
import { useKitchenRequirements, useUpdateKitchenRequirementStatus, useDeleteKitchenRequirement } from "@/hooks/use-kitchen-requirements";
import { useCCGRequirements, useUpdateCCGRequirementStatus, useDeleteCCGRequirement } from "@/hooks/use-ccg-requirements";
import { useDebounce } from "@/hooks/use-debounce";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Filter, Eye, Download, Building2, ChevronDown, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";

type StaffStatus = "New" | "Contacted" | "Hired" | "Closed";
type KitchenStatus = "New" | "Processing" | "Delivered" | "Closed";
type CCGStatus = "New" | "Processing" | "Delivered" | "Closed";

interface BusinessRequirement {
  id: string;
  photo: string | null;
  hotelName: string;
  location: string;
  ownerName: string;
  phone: string;
  requirements: string | null;
  date: string;
  status: string;
}

interface AdminDataTableProps {
  title: string;
  subtitle: string;
  data: BusinessRequirement[];
  statuses: string[];
  statusColors: Record<string, string>;
  onStatusChange: (id: string, newStatus: string) => void;
  onDelete?: (id: string, onSuccess?: () => void) => void;
  isDeleting?: boolean;
  isLoading?: boolean;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  statusFilter: string;
  setStatusFilter: (filter: string) => void;
}

const defaultStatusColors: Record<string, string> = {
  New: "bg-blue-500 text-white",
  Contacted: "bg-amber-500 text-white",
  Processing: "bg-purple-500 text-white",
  Hired: "bg-green-500 text-white",
  Delivered: "bg-emerald-500 text-white",
  Closed: "bg-gray-500 text-white",
};

const AdminDataTable = ({ 
  title, 
  subtitle, 
  data, 
  statuses, 
  statusColors, 
  onStatusChange,
  onDelete,
  isDeleting = false,
  isLoading = false,
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
}: AdminDataTableProps) => {
  const [selectedItem, setSelectedItem] = useState<BusinessRequirement | null>(null);
  const [deleteItemId, setDeleteItemId] = useState<string | null>(null);
  
  
  // Use debounced search - trigger API call when search changes
  // The parent component handles the API call with the searchQuery

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-display font-bold text-foreground">{title}</h1>
        <p className="text-muted-foreground mt-1">{subtitle}</p>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by hotel name or location..."
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <Filter className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                {statuses.map((status) => (
                  <SelectItem key={status} value={status}>{status}</SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Photo</TableHead>
                <TableHead>Hotel Name</TableHead>
                <TableHead className="hidden md:table-cell">Location</TableHead>
                <TableHead className="hidden lg:table-cell">Owner Name</TableHead>
                <TableHead className="hidden xl:table-cell">Contact</TableHead>
                <TableHead className="hidden lg:table-cell">Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="w-10 h-10 rounded-lg" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                    <TableCell className="hidden md:table-cell"><Skeleton className="h-4 w-24" /></TableCell>
                    <TableCell className="hidden lg:table-cell"><Skeleton className="h-4 w-28" /></TableCell>
                    <TableCell className="hidden xl:table-cell"><Skeleton className="h-4 w-28" /></TableCell>
                    <TableCell className="hidden lg:table-cell"><Skeleton className="h-4 w-24" /></TableCell>
                    <TableCell><Skeleton className="h-6 w-20" /></TableCell>
                    <TableCell><Skeleton className="h-8 w-16 ml-auto" /></TableCell>
                  </TableRow>
                ))
              ) : (
                data.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell>
                      <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center overflow-hidden">
                        {item.photo ? (
                          <img src={item.photo} alt={item.hotelName} className="w-full h-full object-cover" />
                        ) : (
                          <Building2 className="w-5 h-5 text-muted-foreground" />
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{item.hotelName}</TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">{item.location || "-"}</TableCell>
                    <TableCell className="hidden lg:table-cell">{item.ownerName}</TableCell>
                    <TableCell className="hidden xl:table-cell text-muted-foreground">{item.phone}</TableCell>
                    <TableCell className="hidden lg:table-cell text-muted-foreground">
                      {item.date ? format(new Date(item.date), "MMM dd, yyyy") : "-"}
                    </TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 p-0">
                            <Badge className={`${statusColors[item.status] || defaultStatusColors[item.status]} cursor-pointer`}>
                              {item.status}
                              <ChevronDown className="w-3 h-3 ml-1" />
                            </Badge>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {statuses.map((status) => (
                            <DropdownMenuItem
                              key={status}
                              onClick={() => onStatusChange(item.id, status)}
                              className={item.status === status ? "bg-muted" : ""}
                            >
                              <Badge className={statusColors[status] || defaultStatusColors[status]}>{status}</Badge>
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => setSelectedItem(item)}>
                          <Eye className="w-4 h-4" />
                        </Button>
                        {item.requirements && (
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => window.open(item.requirements, '_blank')}
                          >
                            <Download className="w-4 h-4" />
                          </Button>
                        )}
                        {onDelete && (
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => setDeleteItemId(item.id)}
                            className="text-destructive hover:text-destructive"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          {!isLoading && data.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No requirements found
            </div>
          )}
        </CardContent>
      </Card>

      {/* Detail Modal - Full Form Data */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">Requirement Details</DialogTitle>
          </DialogHeader>
          {selectedItem && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-xl bg-secondary flex items-center justify-center overflow-hidden">
                  {selectedItem.photo ? (
                    <img src={selectedItem.photo} alt={selectedItem.hotelName} className="w-full h-full object-cover" />
                  ) : (
                    <Building2 className="w-10 h-10 text-muted-foreground" />
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{selectedItem.hotelName}</h3>
                  <p className="text-muted-foreground">{selectedItem.location}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-muted/50 p-3 rounded-lg">
                  <p className="text-muted-foreground text-xs">Owner Name</p>
                  <p className="font-medium">{selectedItem.ownerName}</p>
                </div>
                <div className="bg-muted/50 p-3 rounded-lg">
                  <p className="text-muted-foreground text-xs">Contact</p>
                  <p className="font-medium">{selectedItem.phone}</p>
                </div>
                <div className="bg-muted/50 p-3 rounded-lg">
                  <p className="text-muted-foreground text-xs">Submitted On</p>
                  <p className="font-medium">{selectedItem.date ? format(new Date(selectedItem.date), "MMM dd, yyyy") : "-"}</p>
                </div>
                <div className="bg-muted/50 p-3 rounded-lg">
                  <p className="text-muted-foreground text-xs">Status</p>
                  <Badge className={statusColors[selectedItem.status] || defaultStatusColors[selectedItem.status]}>
                    {selectedItem.status}
                  </Badge>
                </div>
              </div>

              {selectedItem.requirements && (
                <Button 
                  variant="secondary" 
                  className="w-full"
                  onClick={() => window.open(selectedItem.requirements, '_blank')}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Requirements
                </Button>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      {onDelete && (
        <AlertDialog open={!!deleteItemId} onOpenChange={(open) => !open && setDeleteItemId(null)}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete this requirement entry from the system.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={() => {
                  if (deleteItemId && onDelete) {
                    onDelete(deleteItemId, () => {
                      setDeleteItemId(null);
                    });
                  }
                }}
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                disabled={isDeleting}
              >
                {isDeleting ? "Deleting..." : "Delete"}
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      )}
    </div>
  );
};

// Staff Requirements with full data
const staffStatuses: StaffStatus[] = ["New", "Contacted", "Hired", "Closed"];
const staffStatusColors: Record<string, string> = {
  New: "bg-blue-500 text-white",
  Contacted: "bg-amber-500 text-white",
  Hired: "bg-green-500 text-white",
  Closed: "bg-gray-500 text-white",
};

export const AdminStaff = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [page, setPage] = useState(1);
  const limit = 10;

  // Debounce search query to avoid too many API calls
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const { data, isLoading } = useStaffRequirements({
    page,
    limit,
    status: statusFilter === "all" ? undefined : statusFilter,
    search: debouncedSearchQuery || undefined,
    sortBy: "createdAt",
    order: "desc",
  });

  const updateStatusMutation = useUpdateStaffRequirementStatus();
  const deleteMutation = useDeleteStaffRequirement();

  const staffData: BusinessRequirement[] = (data?.items || []).map((item) => ({
    id: item.id,
    photo: item.photoUrl || null,
    hotelName: item.hotelName,
    location: item.location || "",
    ownerName: item.ownerName,
    phone: item.contactNumber,
    requirements: item.requirementsDocUrl || null,
    date: item.createdAt,
    status: item.status,
  }));

  const total = data?.pagination?.total || 0;

  const handleStatusChange = (id: string, newStatus: string) => {
    updateStatusMutation.mutate({ id, status: newStatus as "New" | "Contacted" | "Hired" | "Closed" });
  };

  const handleDelete = (id: string, onSuccess?: () => void) => {
    deleteMutation.mutate(id, {
      onSuccess: () => {
        onSuccess?.();
      },
    });
  };

  return (
    <AdminDataTable 
      title="Staff Requirements" 
      subtitle={`${total} total requirements`}
      data={staffData}
      statuses={staffStatuses}
      statusColors={staffStatusColors}
      onStatusChange={handleStatusChange}
      onDelete={handleDelete}
      isDeleting={deleteMutation.isPending}
      isLoading={isLoading}
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      statusFilter={statusFilter}
      setStatusFilter={setStatusFilter}
    />
  );
};

// Kitchen Equipment with full data
const kitchenStatuses: KitchenStatus[] = ["New", "Processing", "Delivered", "Closed"];
const kitchenStatusColors: Record<string, string> = {
  New: "bg-blue-500 text-white",
  Processing: "bg-purple-500 text-white",
  Delivered: "bg-emerald-500 text-white",
  Closed: "bg-gray-500 text-white",
};

export const AdminKitchen = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [page, setPage] = useState(1);
  const limit = 10;

  // Debounce search query to avoid too many API calls
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const { data, isLoading } = useKitchenRequirements({
    page,
    limit,
    status: statusFilter === "all" ? undefined : statusFilter,
    search: debouncedSearchQuery || undefined,
    sortBy: "createdAt",
    order: "desc",
  });

  const updateStatusMutation = useUpdateKitchenRequirementStatus();
  const deleteMutation = useDeleteKitchenRequirement();

  const kitchenData: BusinessRequirement[] = (data?.items || []).map((item) => ({
    id: item.id,
    photo: item.photoUrl || null,
    hotelName: item.hotelName,
    location: item.location || "",
    ownerName: item.ownerName,
    phone: item.contactNumber,
    requirements: item.requirementsDocUrl || null,
    date: item.createdAt,
    status: item.status,
  }));

  const total = data?.pagination?.total || 0;

  const handleStatusChange = (id: string, newStatus: string) => {
    updateStatusMutation.mutate({ id, status: newStatus as "New" | "Processing" | "Delivered" | "Closed" });
  };

  const handleDelete = (id: string, onSuccess?: () => void) => {
    deleteMutation.mutate(id, {
      onSuccess: () => {
        onSuccess?.();
      },
    });
  };

  return (
    <AdminDataTable 
      title="Kitchen Equipment" 
      subtitle={`${total} total requirements`}
      data={kitchenData}
      statuses={kitchenStatuses}
      statusColors={kitchenStatusColors}
      onStatusChange={handleStatusChange}
      onDelete={handleDelete}
      isDeleting={deleteMutation.isPending}
      isLoading={isLoading}
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      statusFilter={statusFilter}
      setStatusFilter={setStatusFilter}
    />
  );
};

// CCG Requirements with full data
const ccgStatuses: CCGStatus[] = ["New", "Processing", "Delivered", "Closed"];
const ccgStatusColors: Record<string, string> = {
  New: "bg-blue-500 text-white",
  Processing: "bg-purple-500 text-white",
  Delivered: "bg-emerald-500 text-white",
  Closed: "bg-gray-500 text-white",
};

export const AdminCCG = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [page, setPage] = useState(1);
  const limit = 10;

  // Debounce search query to avoid too many API calls
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const { data, isLoading } = useCCGRequirements({
    page,
    limit,
    status: statusFilter === "all" ? undefined : statusFilter,
    search: debouncedSearchQuery || undefined,
    sortBy: "createdAt",
    order: "desc",
  });

  const updateStatusMutation = useUpdateCCGRequirementStatus();
  const deleteMutation = useDeleteCCGRequirement();

  const ccgData: BusinessRequirement[] = (data?.items || []).map((item) => ({
    id: item.id,
    photo: item.photoUrl || null,
    hotelName: item.hotelName,
    location: item.location || "",
    ownerName: item.ownerName,
    phone: item.contactNumber,
    requirements: item.requirementsDocUrl || null,
    date: item.createdAt,
    status: item.status,
  }));

  const total = data?.pagination?.total || 0;

  const handleStatusChange = (id: string, newStatus: string) => {
    updateStatusMutation.mutate({ id, status: newStatus as "New" | "Processing" | "Delivered" | "Closed" });
  };

  const handleDelete = (id: string, onSuccess?: () => void) => {
    deleteMutation.mutate(id, {
      onSuccess: () => {
        onSuccess?.();
      },
    });
  };

  return (
    <AdminDataTable 
      title="CCG Requirements" 
      subtitle={`${total} Cutlery, Crockery & Glassware requirements`}
      data={ccgData}
      statuses={ccgStatuses}
      statusColors={ccgStatusColors}
      onStatusChange={handleStatusChange}
      onDelete={handleDelete}
      isDeleting={deleteMutation.isPending}
      isLoading={isLoading}
      searchQuery={searchQuery}
      setSearchQuery={setSearchQuery}
      statusFilter={statusFilter}
      setStatusFilter={setStatusFilter}
    />
  );
};

export default AdminDataTable;

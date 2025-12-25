import { useState } from "react";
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
import { Search, Filter, Eye, Download, User, ChevronDown, Trash2 } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useJobSeekers, useUpdateJobSeekerStatus, useDeleteJobSeeker } from "@/hooks/use-job-seekers";
import { JobSeeker } from "@/lib/api";
import { Skeleton } from "@/components/ui/skeleton";
import { format } from "date-fns";
import { useDebounce } from "@/hooks/use-debounce";

type JobSeekerStatus = "New" | "Contacted" | "Closed";
const jobSeekerStatuses: JobSeekerStatus[] = ["New", "Contacted", "Closed"];

const statusColors: Record<JobSeekerStatus, string> = {
  New: "bg-blue-500 text-white",
  Contacted: "bg-amber-500 text-white",
  Closed: "bg-gray-500 text-white",
};

const AdminJobSeekers = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedSeeker, setSelectedSeeker] = useState<JobSeeker | null>(null);
  const [deleteSeekerId, setDeleteSeekerId] = useState<string | null>(null);
  const [page, setPage] = useState(1);
  const limit = 10;

  // Debounce search query to avoid too many API calls
  const debouncedSearchQuery = useDebounce(searchQuery, 500);

  const { data, isLoading } = useJobSeekers({
    page,
    limit,
    status: statusFilter === "all" ? undefined : statusFilter,
    search: debouncedSearchQuery || undefined,
    sortBy: "createdAt",
    order: "desc",
  });

  const updateStatusMutation = useUpdateJobSeekerStatus();
  const deleteMutation = useDeleteJobSeeker();

  const jobSeekers = data?.items || [];
  const total = data?.pagination?.total || 0;

  const handleStatusChange = (id: string, newStatus: JobSeekerStatus) => {
    updateStatusMutation.mutate({ id, status: newStatus });
  };

  const handleDelete = (id: string) => {
    deleteMutation.mutate(id, {
      onSuccess: () => {
        setDeleteSeekerId(null);
      },
    });
  };

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-display font-bold text-foreground">Job Seekers</h1>
        <p className="text-muted-foreground mt-1">{total} total applications</p>
      </div>

      {/* Filters */}
      <Card className="mb-6">
        <CardContent className="p-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search by name or location..."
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
                <SelectItem value="New">New</SelectItem>
                <SelectItem value="Contacted">Contacted</SelectItem>
                <SelectItem value="Closed">Closed</SelectItem>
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
                <TableHead>Full Name</TableHead>
                <TableHead className="hidden md:table-cell">Age</TableHead>
                <TableHead className="hidden md:table-cell">Location</TableHead>
                <TableHead className="hidden lg:table-cell">Job Profile</TableHead>
                <TableHead className="hidden lg:table-cell">Experience</TableHead>
                <TableHead className="hidden xl:table-cell">Phone</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="w-10 h-10 rounded-full" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                    <TableCell className="hidden md:table-cell"><Skeleton className="h-4 w-16" /></TableCell>
                    <TableCell className="hidden md:table-cell"><Skeleton className="h-4 w-24" /></TableCell>
                    <TableCell className="hidden lg:table-cell"><Skeleton className="h-4 w-20" /></TableCell>
                    <TableCell className="hidden lg:table-cell"><Skeleton className="h-4 w-16" /></TableCell>
                    <TableCell className="hidden xl:table-cell"><Skeleton className="h-4 w-28" /></TableCell>
                    <TableCell><Skeleton className="h-6 w-20" /></TableCell>
                    <TableCell><Skeleton className="h-8 w-16 ml-auto" /></TableCell>
                  </TableRow>
                ))
              ) : (
                jobSeekers.map((seeker) => (
                  <TableRow key={seeker.id}>
                    <TableCell>
                      <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center overflow-hidden">
                        {seeker.photoUrl ? (
                          <img src={seeker.photoUrl} alt={seeker.fullName} className="w-full h-full object-cover" />
                        ) : (
                          <User className="w-5 h-5 text-muted-foreground" />
                        )}
                      </div>
                    </TableCell>
                    <TableCell className="font-medium">{seeker.fullName}</TableCell>
                    <TableCell className="hidden md:table-cell">{seeker.age || "-"} {seeker.age ? "yrs" : ""}</TableCell>
                    <TableCell className="hidden md:table-cell text-muted-foreground">{seeker.location || "-"}</TableCell>
                    <TableCell className="hidden lg:table-cell">{seeker.jobProfile}</TableCell>
                    <TableCell className="hidden lg:table-cell">{seeker.experienceYears} yrs</TableCell>
                    <TableCell className="hidden xl:table-cell text-muted-foreground">{seeker.phone}</TableCell>
                    <TableCell>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 p-0">
                            <Badge className={`${statusColors[seeker.status as JobSeekerStatus]} cursor-pointer`}>
                              {seeker.status}
                              <ChevronDown className="w-3 h-3 ml-1" />
                            </Badge>
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          {jobSeekerStatuses.map((status) => (
                            <DropdownMenuItem
                              key={status}
                              onClick={() => handleStatusChange(seeker.id, status)}
                              className={seeker.status === status ? "bg-muted" : ""}
                            >
                              <Badge className={statusColors[status]}>{status}</Badge>
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <Button variant="ghost" size="icon" onClick={() => setSelectedSeeker(seeker)}>
                          <Eye className="w-4 h-4" />
                        </Button>
                        {seeker.resumeUrl && (
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => window.open(seeker.resumeUrl, '_blank')}
                          >
                            <Download className="w-4 h-4" />
                          </Button>
                        )}
                        <Button 
                          variant="ghost" 
                          size="icon"
                          onClick={() => setDeleteSeekerId(seeker.id)}
                          className="text-destructive hover:text-destructive"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>

          {!isLoading && jobSeekers.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No job seekers found
            </div>
          )}
        </CardContent>
      </Card>

      {/* Detail Modal - Full Form Data */}
      <Dialog open={!!selectedSeeker} onOpenChange={() => setSelectedSeeker(null)}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">Applicant Details</DialogTitle>
          </DialogHeader>
          {selectedSeeker && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-full bg-secondary flex items-center justify-center overflow-hidden">
                  {selectedSeeker.photoUrl ? (
                    <img src={selectedSeeker.photoUrl} alt={selectedSeeker.fullName} className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-10 h-10 text-muted-foreground" />
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{selectedSeeker.fullName}</h3>
                  <p className="text-muted-foreground">{selectedSeeker.jobProfile}</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-muted/50 p-3 rounded-lg">
                  <p className="text-muted-foreground text-xs">Age</p>
                  <p className="font-medium">{selectedSeeker.age ? `${selectedSeeker.age} years` : "-"}</p>
                </div>
                <div className="bg-muted/50 p-3 rounded-lg">
                  <p className="text-muted-foreground text-xs">Location</p>
                  <p className="font-medium">{selectedSeeker.location || "-"}</p>
                </div>
                <div className="bg-muted/50 p-3 rounded-lg">
                  <p className="text-muted-foreground text-xs">Work Experience</p>
                  <p className="font-medium">{selectedSeeker.experienceYears} years</p>
                </div>
                <div className="bg-muted/50 p-3 rounded-lg">
                  <p className="text-muted-foreground text-xs">Phone Number</p>
                  <p className="font-medium">{selectedSeeker.phone}</p>
                </div>
                <div className="bg-muted/50 p-3 rounded-lg">
                  <p className="text-muted-foreground text-xs">Last Salary</p>
                  <p className="font-medium">{selectedSeeker.lastSalary ? `₹${selectedSeeker.lastSalary}/month` : "-"}</p>
                </div>
                <div className="bg-muted/50 p-3 rounded-lg">
                  <p className="text-muted-foreground text-xs">Expected Salary</p>
                  <p className="font-medium">{selectedSeeker.expectedSalary ? `₹${selectedSeeker.expectedSalary}/month` : "-"}</p>
                </div>
                <div className="bg-muted/50 p-3 rounded-lg">
                  <p className="text-muted-foreground text-xs">Applied On</p>
                  <p className="font-medium">{selectedSeeker.createdAt ? format(new Date(selectedSeeker.createdAt), "MMM dd, yyyy") : "-"}</p>
                </div>
                <div className="bg-muted/50 p-3 rounded-lg">
                  <p className="text-muted-foreground text-xs">Status</p>
                  <Badge className={statusColors[selectedSeeker.status as JobSeekerStatus]}>
                    {selectedSeeker.status}
                  </Badge>
                </div>
              </div>

              {selectedSeeker.resumeUrl && (
                <Button 
                  variant="secondary" 
                  className="w-full"
                  onClick={() => window.open(selectedSeeker.resumeUrl, '_blank')}
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Resume
                </Button>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <AlertDialog open={!!deleteSeekerId} onOpenChange={(open) => !open && setDeleteSeekerId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the job seeker entry from the system.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => deleteSeekerId && handleDelete(deleteSeekerId)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
};

export default AdminJobSeekers;

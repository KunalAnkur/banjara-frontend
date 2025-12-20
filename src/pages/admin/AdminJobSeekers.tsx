import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Filter, Eye, Download, User } from "lucide-react";

// Mock data
const mockJobSeekers = [
  { id: 1, name: "Rajesh Kumar", location: "Mumbai", profile: "Chef", phone: "+91 98765 43210", date: "2024-01-15", status: "New" },
  { id: 2, name: "Priya Sharma", location: "Delhi", profile: "Server", phone: "+91 98765 43211", date: "2024-01-14", status: "Contacted" },
  { id: 3, name: "Amit Patel", location: "Ahmedabad", profile: "Manager", phone: "+91 98765 43212", date: "2024-01-13", status: "Closed" },
  { id: 4, name: "Sneha Reddy", location: "Hyderabad", profile: "Bartender", phone: "+91 98765 43213", date: "2024-01-12", status: "New" },
  { id: 5, name: "Vikram Singh", location: "Jaipur", profile: "Housekeeping", phone: "+91 98765 43214", date: "2024-01-11", status: "New" },
];

type Status = "New" | "Contacted" | "Closed";

const statusColors: Record<Status, string> = {
  New: "bg-primary text-primary-foreground",
  Contacted: "bg-accent text-accent-foreground",
  Closed: "bg-muted text-muted-foreground",
};

const AdminJobSeekers = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedSeeker, setSelectedSeeker] = useState<typeof mockJobSeekers[0] | null>(null);

  const filteredSeekers = mockJobSeekers.filter((seeker) => {
    const matchesSearch = seeker.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          seeker.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || seeker.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-display font-bold text-foreground">Job Seekers</h1>
        <p className="text-muted-foreground mt-1">{mockJobSeekers.length} total applications</p>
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
                <TableHead>Profile</TableHead>
                <TableHead>Name</TableHead>
                <TableHead className="hidden md:table-cell">Location</TableHead>
                <TableHead className="hidden lg:table-cell">Job Profile</TableHead>
                <TableHead className="hidden lg:table-cell">Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredSeekers.map((seeker) => (
                <TableRow key={seeker.id}>
                  <TableCell>
                    <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                      <User className="w-5 h-5 text-muted-foreground" />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{seeker.name}</TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">{seeker.location}</TableCell>
                  <TableCell className="hidden lg:table-cell">{seeker.profile}</TableCell>
                  <TableCell className="hidden lg:table-cell text-muted-foreground">{seeker.date}</TableCell>
                  <TableCell>
                    <Badge className={statusColors[seeker.status as Status]}>
                      {seeker.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => setSelectedSeeker(seeker)}>
                        <Eye className="w-4 h-4" />
                      </Button>
                      <Button variant="ghost" size="icon">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>

          {filteredSeekers.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No job seekers found
            </div>
          )}
        </CardContent>
      </Card>

      {/* Detail Modal */}
      <Dialog open={!!selectedSeeker} onOpenChange={() => setSelectedSeeker(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display">Applicant Details</DialogTitle>
          </DialogHeader>
          {selectedSeeker && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
                  <User className="w-8 h-8 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{selectedSeeker.name}</h3>
                  <p className="text-muted-foreground">{selectedSeeker.profile}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Location</p>
                  <p className="font-medium">{selectedSeeker.location}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium">{selectedSeeker.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Applied On</p>
                  <p className="font-medium">{selectedSeeker.date}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge className={statusColors[selectedSeeker.status as Status]}>
                    {selectedSeeker.status}
                  </Badge>
                </div>
              </div>
              <div className="flex gap-2 pt-4">
                <Button variant="secondary" className="flex-1">
                  <Download className="w-4 h-4 mr-2" />
                  Download Resume
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default AdminJobSeekers;

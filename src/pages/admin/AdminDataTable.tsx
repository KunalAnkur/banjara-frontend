import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Search, Filter, Eye, Download, Building2 } from "lucide-react";

interface BusinessRequirement {
  id: number;
  hotelName: string;
  location: string;
  ownerName: string;
  phone: string;
  date: string;
  status: "New" | "Contacted" | "Closed";
}

interface AdminDataTableProps {
  title: string;
  subtitle: string;
  data: BusinessRequirement[];
}

const statusColors = {
  New: "bg-primary text-primary-foreground",
  Contacted: "bg-accent text-accent-foreground",
  Closed: "bg-muted text-muted-foreground",
};

const AdminDataTable = ({ title, subtitle, data }: AdminDataTableProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [selectedItem, setSelectedItem] = useState<BusinessRequirement | null>(null);

  const filteredData = data.filter((item) => {
    const matchesSearch = item.hotelName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          item.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "all" || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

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
                <TableHead>Logo</TableHead>
                <TableHead>Hotel Name</TableHead>
                <TableHead className="hidden md:table-cell">Location</TableHead>
                <TableHead className="hidden lg:table-cell">Owner</TableHead>
                <TableHead className="hidden lg:table-cell">Date</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredData.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>
                    <div className="w-10 h-10 rounded-lg bg-secondary flex items-center justify-center">
                      <Building2 className="w-5 h-5 text-muted-foreground" />
                    </div>
                  </TableCell>
                  <TableCell className="font-medium">{item.hotelName}</TableCell>
                  <TableCell className="hidden md:table-cell text-muted-foreground">{item.location}</TableCell>
                  <TableCell className="hidden lg:table-cell">{item.ownerName}</TableCell>
                  <TableCell className="hidden lg:table-cell text-muted-foreground">{item.date}</TableCell>
                  <TableCell>
                    <Badge className={statusColors[item.status]}>
                      {item.status}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex items-center justify-end gap-2">
                      <Button variant="ghost" size="icon" onClick={() => setSelectedItem(item)}>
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

          {filteredData.length === 0 && (
            <div className="text-center py-12 text-muted-foreground">
              No requirements found
            </div>
          )}
        </CardContent>
      </Card>

      {/* Detail Modal */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display">Requirement Details</DialogTitle>
          </DialogHeader>
          {selectedItem && (
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 rounded-lg bg-secondary flex items-center justify-center">
                  <Building2 className="w-8 h-8 text-muted-foreground" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg">{selectedItem.hotelName}</h3>
                  <p className="text-muted-foreground">{selectedItem.location}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Owner</p>
                  <p className="font-medium">{selectedItem.ownerName}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Phone</p>
                  <p className="font-medium">{selectedItem.phone}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Submitted On</p>
                  <p className="font-medium">{selectedItem.date}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Status</p>
                  <Badge className={statusColors[selectedItem.status]}>
                    {selectedItem.status}
                  </Badge>
                </div>
              </div>
              <div className="flex gap-2 pt-4">
                <Button variant="secondary" className="flex-1">
                  <Download className="w-4 h-4 mr-2" />
                  Download Document
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
};

// Staff Requirements Page
const staffData: BusinessRequirement[] = [
  { id: 1, hotelName: "Grand Palace Hotel", location: "Mumbai", ownerName: "Vikram Shah", phone: "+91 98765 43210", date: "2024-01-15", status: "New" },
  { id: 2, hotelName: "Royal Inn", location: "Delhi", ownerName: "Anita Gupta", phone: "+91 98765 43211", date: "2024-01-14", status: "Contacted" },
  { id: 3, hotelName: "Sunset Resort", location: "Goa", ownerName: "James D'Souza", phone: "+91 98765 43212", date: "2024-01-13", status: "New" },
];

export const AdminStaff = () => (
  <AdminDataTable 
    title="Staff Requirements" 
    subtitle={`${staffData.length} total requirements`}
    data={staffData}
  />
);

// Kitchen Equipment Page
const kitchenData: BusinessRequirement[] = [
  { id: 1, hotelName: "The Oberoi", location: "Bangalore", ownerName: "Suresh Menon", phone: "+91 98765 43210", date: "2024-01-15", status: "New" },
  { id: 2, hotelName: "Cafe Mocha", location: "Pune", ownerName: "Ritu Kapoor", phone: "+91 98765 43211", date: "2024-01-14", status: "New" },
];

export const AdminKitchen = () => (
  <AdminDataTable 
    title="Kitchen Equipment" 
    subtitle={`${kitchenData.length} total requirements`}
    data={kitchenData}
  />
);

// CCG Requirements Page
const ccgData: BusinessRequirement[] = [
  { id: 1, hotelName: "Taj Mahal Palace", location: "Mumbai", ownerName: "Rahul Mehra", phone: "+91 98765 43210", date: "2024-01-15", status: "New" },
  { id: 2, hotelName: "ITC Grand", location: "Chennai", ownerName: "Lakshmi Iyer", phone: "+91 98765 43211", date: "2024-01-14", status: "Contacted" },
  { id: 3, hotelName: "Marriott", location: "Hyderabad", ownerName: "Arun Reddy", phone: "+91 98765 43212", date: "2024-01-13", status: "Closed" },
];

export const AdminCCG = () => (
  <AdminDataTable 
    title="CCG Requirements" 
    subtitle={`${ccgData.length} Cutlery, Crockery & Glassware requirements`}
    data={ccgData}
  />
);

export default AdminDataTable;

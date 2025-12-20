import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Briefcase, Users, ChefHat, Wine } from "lucide-react";

// Mock data - in production this would come from database
const stats = [
  { label: "Job Applications", count: 24, icon: Briefcase, color: "bg-terracotta-light text-primary" },
  { label: "Staff Requirements", count: 12, icon: Users, color: "bg-gold-light text-accent" },
  { label: "Kitchen Equipment", count: 8, icon: ChefHat, color: "bg-sage-light text-sage" },
  { label: "CCG Requirements", count: 15, icon: Wine, color: "bg-secondary text-secondary-foreground" },
];

const AdminDashboard = () => {
  return (
    <div className="p-6 lg:p-8">
      <div className="mb-8">
        <h1 className="text-2xl lg:text-3xl font-display font-bold text-foreground">Dashboard</h1>
        <p className="text-muted-foreground mt-1">Overview of all submissions</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
        {stats.map((stat, index) => (
          <Card 
            key={stat.label}
            className="hover:shadow-elevated transition-shadow opacity-0 animate-fade-up"
            style={{ animationDelay: `${0.1 + index * 0.1}s`, animationFillMode: "forwards" }}
          >
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">
                {stat.label}
              </CardTitle>
              <div className={`p-2 rounded-lg ${stat.color}`}>
                <stat.icon className="w-5 h-5" />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold font-display">{stat.count}</div>
              <p className="text-xs text-muted-foreground mt-1">Total submissions</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Activity Placeholder */}
      <div className="mt-8">
        <h2 className="text-xl font-display font-semibold mb-4">Recent Activity</h2>
        <Card>
          <CardContent className="p-6">
            <p className="text-muted-foreground text-center py-8">
              Connect to database to see recent submissions
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AdminDashboard;

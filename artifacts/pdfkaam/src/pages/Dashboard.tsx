import { useEffect } from "react";
import { Link, useLocation } from "wouter";
import { useGetDashboard } from "@workspace/api-client-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../components/ui/table";
import { Wallet, CheckCircle2, AlertCircle, Download, CreditCard, Crown, ArrowRight } from "lucide-react";
import { Skeleton } from "../components/ui/skeleton";
import { format } from "date-fns";
import { useAuth } from "../hooks/useAuth";

export default function Dashboard() {
  const { isLoggedIn, loading: authLoading } = useAuth();
  const [, navigate] = useLocation();
  const { data: dashboard, isLoading } = useGetDashboard();

  useEffect(() => {
    if (!authLoading && !isLoggedIn) {
      navigate("/login");
    }
  }, [authLoading, isLoggedIn, navigate]);

  if (authLoading || isLoading) {
    return (
      <div className="container mx-auto px-4 py-8 max-w-6xl space-y-6">
        <Skeleton className="h-10 w-48 mb-8" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Skeleton className="h-32 rounded-xl" />
          <Skeleton className="h-32 rounded-xl" />
          <Skeleton className="h-32 rounded-xl" />
        </div>
        <Skeleton className="h-[400px] w-full rounded-xl mt-8" />
      </div>
    );
  }

  if (!isLoggedIn) return null;

  const data = dashboard ?? {
    user: { name: "User", email: "user@example.com", id: "1", createdAt: new Date().toISOString() },
    tasksThisMonth: 0,
    totalTasks: 0,
    walletBalance: 0,
    subscription: null,
    recentTasks: [],
    moneySaved: 0,
  };

  return (
    <div className="bg-muted/10 min-h-screen pb-12">
      <div className="bg-background border-b pt-12 pb-24 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-foreground">Hello, {data.user.name}</h1>
              <p className="text-muted-foreground mt-1">Welcome back to your workspace</p>
            </div>

            {data.subscription === "pro" || data.subscription === "lifetime" ? (
              <Badge variant="outline" className="px-4 py-1.5 bg-primary/10 text-primary border-primary/20 flex items-center gap-2 text-sm w-fit">
                <Crown className="w-4 h-4" />
                {data.subscription === "lifetime" ? "Lifetime Member" : "Pro Plan Active"}
              </Badge>
            ) : (
              <Link href="/pricing">
                <Button variant="outline" className="border-primary/50 text-primary hover:bg-primary/5">
                  Upgrade to Pro <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-6xl -mt-12 space-y-6">
        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card className="shadow-md">
            <CardContent className="p-6 flex flex-col justify-between h-full">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Wallet Balance</p>
                  <h3 className="text-3xl font-bold text-foreground">₹{data.walletBalance}</h3>
                </div>
                <div className="p-3 bg-orange-100 text-orange-600 rounded-full">
                  <Wallet className="w-5 h-5" />
                </div>
              </div>
              <Button size="sm" className="w-full bg-orange-50 text-orange-700 hover:bg-orange-100 border-orange-200 border">
                <CreditCard className="w-4 h-4 mr-2" /> Recharge Balance
              </Button>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardContent className="p-6 flex flex-col justify-between h-full">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Tasks this month</p>
                  <h3 className="text-3xl font-bold text-foreground">{data.tasksThisMonth}</h3>
                </div>
                <div className="p-3 bg-blue-100 text-blue-600 rounded-full">
                  <CheckCircle2 className="w-5 h-5" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground">Total lifetime tasks: {data.totalTasks}</p>
            </CardContent>
          </Card>

          <Card className="shadow-md">
            <CardContent className="p-6 flex flex-col justify-between h-full">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-sm font-medium text-muted-foreground mb-1">Money Saved</p>
                  <h3 className="text-3xl font-bold text-green-600">₹{data.moneySaved}</h3>
                </div>
                <div className="p-3 bg-green-100 text-green-600 rounded-full">
                  <Wallet className="w-5 h-5" />
                </div>
              </div>
              <p className="text-sm text-muted-foreground">vs paying per task</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Tasks */}
        <Card className="shadow-md overflow-hidden">
          <CardHeader className="bg-background/50 border-b">
            <CardTitle>Recent Activity</CardTitle>
            <CardDescription>Your processed files from the last 30 days</CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            {data.recentTasks && data.recentTasks.length > 0 ? (
              <Table>
                <TableHeader className="bg-muted/50">
                  <TableRow>
                    <TableHead className="w-[300px]">File Name</TableHead>
                    <TableHead>Tool Used</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {data.recentTasks.map((task) => (
                    <TableRow key={task.id} className="hover:bg-muted/30">
                      <TableCell className="font-medium truncate max-w-[300px]">{task.fileName}</TableCell>
                      <TableCell>
                        <Badge variant="secondary" className="font-normal">{task.toolName}</Badge>
                      </TableCell>
                      <TableCell className="text-muted-foreground">
                        {format(new Date(task.createdAt), "MMM d, yyyy")}
                      </TableCell>
                      <TableCell>
                        {task.status === "completed" ? (
                          <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">Completed</Badge>
                        ) : task.status === "failed" ? (
                          <Badge variant="destructive">Failed</Badge>
                        ) : (
                          <Badge variant="outline" className="text-blue-600 border-blue-200 bg-blue-50">Processing</Badge>
                        )}
                      </TableCell>
                      <TableCell className="text-right">
                        {task.status === "completed" && (
                          <Button size="sm" variant="ghost" className="text-primary hover:text-primary hover:bg-primary/10">
                            <Download className="w-4 h-4 mr-2" /> Download
                          </Button>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <div className="p-12 text-center text-muted-foreground">
                <div className="bg-muted/50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <AlertCircle className="w-8 h-8 opacity-50" />
                </div>
                <p className="text-lg font-medium text-foreground mb-1">No tasks yet</p>
                <p className="mb-6">Process your first PDF to see it here.</p>
                <Link href="/tools">
                  <Button>Explore Tools</Button>
                </Link>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

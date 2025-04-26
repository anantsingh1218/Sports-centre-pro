import React, { useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { format } from "date-fns";
import MainLayout from "@/components/layout/main-layout";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { GradientButton } from "@/components/ui/gradient-button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  Search, 
  Filter, 
  Download, 
  CreditCard, 
  DollarSign, 
  RefreshCcw, 
  Check,
  Loader2,
  AlertTriangle
} from "lucide-react";

export default function Payments() {
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [paymentStatus, setPaymentStatus] = useState("all");
  const queryClient = useQueryClient();
  
  // Fetch registrations data
  const { data: registrations = [], isLoading } = useQuery<any[]>({
    queryKey: ["/api/registrations"],
  });
  
  // Define mutation for updating payment status
  const updatePaymentStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: number, status: string }) => {
      return await apiRequest(
        "PATCH", 
        `/api/registrations/${id}/payment-status`, 
        { status }
      );
    },
    onSuccess: () => {
      // Invalidate and refetch registrations data
      queryClient.invalidateQueries({ queryKey: ["/api/registrations"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
    },
  });
  
  // Function to handle payment
  const handlePayment = (id: number) => {
    updatePaymentStatusMutation.mutate(
      { id, status: "paid" },
      {
        onSuccess: () => {
          toast({
            title: "Payment processed",
            description: `Payment for registration #${id} has been marked as paid successfully.`,
            variant: "default",
          });
        },
        onError: (error) => {
          toast({
            title: "Error processing payment",
            description: "Failed to mark payment as paid. Please try again.",
            variant: "destructive",
          });
        }
      }
    );
  };
  
  // Function to send payment reminder
  const handleReminder = (id: number) => {
    toast({
      title: "Reminder sent",
      description: `Payment reminder for registration #${id} has been sent.`,
      variant: "default",
    });
  };
  
  // Filter registrations
  const filteredRegistrations = registrations.filter((reg: any) => {
    const studentName = `${reg.student?.firstName || ""} ${reg.student?.lastName || ""}`.toLowerCase();
    const sportName = reg.sport?.name?.toLowerCase() || "";
    const matchesSearch = studentName.includes(searchQuery.toLowerCase()) || 
                         sportName.includes(searchQuery.toLowerCase());
    
    const matchesStatus = paymentStatus === "all" || reg.paymentStatus === paymentStatus;
    
    return matchesSearch && matchesStatus;
  });
  
  return (
    <MainLayout title="Payments" subtitle="Manage payments and invoices">
      <Tabs defaultValue="payments" className="w-full mb-6">
        <TabsList className="mb-4">
          <TabsTrigger value="payments">Payment History</TabsTrigger>
          <TabsTrigger value="pending">Pending Payments</TabsTrigger>
          <TabsTrigger value="reports">Payment Reports</TabsTrigger>
        </TabsList>
        
        {/* Search and filter controls */}
        <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0 mb-6">
          <div className="flex w-full md:w-auto space-x-2">
            <div className="relative w-full md:w-80">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search by student or sport..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select 
              defaultValue="all" 
              onValueChange={setPaymentStatus}
              value={paymentStatus}
            >
              <SelectTrigger className="w-[160px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="paid">Paid</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="unpaid">Unpaid</SelectItem>
              </SelectContent>
            </Select>
          </div>
          
          <Button variant="outline" className="flex items-center">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
        
        <TabsContent value="payments" className="mt-0">
          <Card>
            <CardContent className="p-0">
              <div className="rounded-md border shadow-sm">
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>ID</TableHead>
                        <TableHead>Student Name</TableHead>
                        <TableHead>Sport</TableHead>
                        <TableHead>Amount</TableHead>
                        <TableHead>Date</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {isLoading ? (
                        <TableRow>
                          <TableCell colSpan={7} className="text-center py-6 text-muted-foreground">
                            Loading payment data...
                          </TableCell>
                        </TableRow>
                      ) : filteredRegistrations.length === 0 ? (
                        <TableRow>
                          <TableCell colSpan={7} className="text-center py-6 text-muted-foreground">
                            No payments match your search
                          </TableCell>
                        </TableRow>
                      ) : (
                        filteredRegistrations.map((registration: any) => (
                          <TableRow key={registration.id}>
                            <TableCell className="font-medium">#{registration.id}</TableCell>
                            <TableCell>
                              {registration.student?.firstName} {registration.student?.lastName}
                            </TableCell>
                            <TableCell>{registration.sport?.name}</TableCell>
                            <TableCell>₹{registration.sport?.monthlyFee || "0.00"}</TableCell>
                            <TableCell>
                              {registration.createdAt ? format(new Date(registration.createdAt), "MMM d, yyyy") : "N/A"}
                            </TableCell>
                            <TableCell>
                              {registration.paymentStatus === "paid" ? (
                                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">Paid</Badge>
                              ) : registration.paymentStatus === "pending" ? (
                                <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">Pending</Badge>
                              ) : (
                                <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">Unpaid</Badge>
                              )}
                            </TableCell>
                            <TableCell>
                              <div className="flex space-x-2">
                                {registration.paymentStatus !== "paid" ? (
                                  <>
                                    <Button 
                                      variant="ghost" 
                                      size="sm"
                                      onClick={() => handlePayment(registration.id)}
                                      disabled={updatePaymentStatusMutation.isPending}
                                    >
                                      {updatePaymentStatusMutation.isPending ? (
                                        <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                                      ) : (
                                        <CreditCard className="h-4 w-4 mr-1" />
                                      )}
                                      {updatePaymentStatusMutation.isPending ? "Processing..." : "Pay"}
                                    </Button>
                                    <Button 
                                      variant="ghost" 
                                      size="sm"
                                      onClick={() => handleReminder(registration.id)}
                                    >
                                      <RefreshCcw className="h-4 w-4 mr-1" />
                                      Remind
                                    </Button>
                                  </>
                                ) : (
                                  <Button variant="ghost" size="sm" disabled>
                                    <Check className="h-4 w-4 mr-1 text-green-600" />
                                    Completed
                                  </Button>
                                )}
                              </div>
                            </TableCell>
                          </TableRow>
                        ))
                      )}
                    </TableBody>
                  </Table>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="pending" className="mt-0">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {isLoading ? (
              <p>Loading pending payments...</p>
            ) : (
              filteredRegistrations
                .filter((reg: any) => reg.paymentStatus !== "paid")
                .map((registration: any) => (
                  <Card key={registration.id} className="overflow-hidden">
                    <CardHeader className="bg-gradient-to-r from-slate-50 to-white pb-3">
                      <CardTitle className="text-lg">
                        {registration.student?.firstName} {registration.student?.lastName}
                      </CardTitle>
                      <CardDescription>
                        ID: #{registration.id} • {registration.sport?.name}
                      </CardDescription>
                    </CardHeader>
                    <CardContent className="pt-4">
                      <div className="space-y-2">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Registration Date:</span>
                          <span className="font-medium">
                            {registration.createdAt ? format(new Date(registration.createdAt), "MMM d, yyyy") : "N/A"}
                          </span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Amount Due:</span>
                          <span className="font-medium">₹{registration.sport?.monthlyFee || "0.00"}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Status:</span>
                          <span>
                            {registration.paymentStatus === "pending" ? (
                              <Badge variant="outline" className="bg-amber-50 text-amber-700 border-amber-200">Pending</Badge>
                            ) : (
                              <Badge variant="outline" className="bg-red-50 text-red-700 border-red-200">Unpaid</Badge>
                            )}
                          </span>
                        </div>
                      </div>
                    </CardContent>
                    <CardFooter className="bg-slate-50 flex justify-between">
                      <Button 
                        variant="ghost" 
                        size="sm"
                        onClick={() => handleReminder(registration.id)}
                      >
                        <RefreshCcw className="h-4 w-4 mr-1" />
                        Send Reminder
                      </Button>
                      <GradientButton
                        gradientFrom="from-primary-500"
                        gradientTo="to-primary-700"
                        size="sm"
                        onClick={() => handlePayment(registration.id)}
                        disabled={updatePaymentStatusMutation.isPending}
                      >
                        {updatePaymentStatusMutation.isPending ? (
                          <Loader2 className="h-4 w-4 mr-1 animate-spin" />
                        ) : (
                          <DollarSign className="h-4 w-4 mr-1" />
                        )}
                        {updatePaymentStatusMutation.isPending ? "Processing..." : "Pay Now"}
                      </GradientButton>
                    </CardFooter>
                  </Card>
                ))
            )}
            
            {filteredRegistrations.filter((reg: any) => reg.paymentStatus !== "paid").length === 0 && (
              <div className="col-span-full text-center py-8">
                <div className="mx-auto w-12 h-12 rounded-full bg-primary-50 flex items-center justify-center mb-3">
                  <Check className="h-6 w-6 text-primary-500" />
                </div>
                <h3 className="text-lg font-medium text-slate-900">All caught up!</h3>
                <p className="text-slate-500 mt-1">There are no pending payments at this time.</p>
              </div>
            )}
          </div>
        </TabsContent>
        
        <TabsContent value="reports" className="mt-0">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card className="overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-green-50 to-green-100">
                <CardTitle className="text-lg text-green-800">Monthly Revenue</CardTitle>
                <CardDescription className="text-green-600">Current month earnings</CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="text-3xl font-bold">₹2,450.00</div>
                <p className="text-sm text-slate-500 mt-1">From 24 payments</p>
                <div className="h-1 w-full bg-slate-100 mt-4">
                  <div className="h-1 bg-green-500 w-3/4"></div>
                </div>
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>Target: ₹3,200</span>
                  <span>76% Achieved</span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-blue-100">
                <CardTitle className="text-lg text-blue-800">Payment Success Rate</CardTitle>
                <CardDescription className="text-blue-600">Last 30 days</CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="text-3xl font-bold">92%</div>
                <p className="text-sm text-slate-500 mt-1">Improved by 3% from last month</p>
                <div className="h-1 w-full bg-slate-100 mt-4">
                  <div className="h-1 bg-blue-500 w-[92%]"></div>
                </div>
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>Target: 95%</span>
                  <span>Almost there!</span>
                </div>
              </CardContent>
            </Card>
            
            <Card className="overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-amber-50 to-amber-100">
                <CardTitle className="text-lg text-amber-800">Outstanding Payments</CardTitle>
                <CardDescription className="text-amber-600">Amount due</CardDescription>
              </CardHeader>
              <CardContent className="pt-4">
                <div className="text-3xl font-bold">₹850.00</div>
                <p className="text-sm text-slate-500 mt-1">From 8 unpaid registrations</p>
                <div className="h-1 w-full bg-slate-100 mt-4">
                  <div className="h-1 bg-amber-500 w-1/4"></div>
                </div>
                <div className="flex justify-between text-xs text-slate-500 mt-1">
                  <span>25% of total</span>
                  <span>8 reminders sent</span>
                </div>
              </CardContent>
            </Card>
          </div>
          
          <div className="mt-6">
            <Card>
              <CardHeader>
                <CardTitle>Payment Methods Distribution</CardTitle>
                <CardDescription>Analysis of payment methods used by students</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <div className="bg-gradient-to-br from-purple-50 to-white p-4 rounded-md border border-purple-100">
                    <div className="font-medium text-lg text-purple-800">Credit Card</div>
                    <div className="mt-1 text-2xl font-bold">68%</div>
                    <div className="h-1 w-full bg-slate-100 mt-2">
                      <div className="h-1 bg-purple-500 w-[68%]"></div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-blue-50 to-white p-4 rounded-md border border-blue-100">
                    <div className="font-medium text-lg text-blue-800">Bank Transfer</div>
                    <div className="mt-1 text-2xl font-bold">22%</div>
                    <div className="h-1 w-full bg-slate-100 mt-2">
                      <div className="h-1 bg-blue-500 w-[22%]"></div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-green-50 to-white p-4 rounded-md border border-green-100">
                    <div className="font-medium text-lg text-green-800">Cash</div>
                    <div className="mt-1 text-2xl font-bold">7%</div>
                    <div className="h-1 w-full bg-slate-100 mt-2">
                      <div className="h-1 bg-green-500 w-[7%]"></div>
                    </div>
                  </div>
                  
                  <div className="bg-gradient-to-br from-amber-50 to-white p-4 rounded-md border border-amber-100">
                    <div className="font-medium text-lg text-amber-800">Others</div>
                    <div className="mt-1 text-2xl font-bold">3%</div>
                    <div className="h-1 w-full bg-slate-100 mt-2">
                      <div className="h-1 bg-amber-500 w-[3%]"></div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </MainLayout>
  );
}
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
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Calendar } from "@/components/ui/calendar";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest } from "@/lib/queryClient";
import { 
  CalendarIcon, 
  ChevronLeft, 
  ChevronRight, 
  ClipboardList, 
  Search, 
  UserCheck, 
  UserX,
  Loader2
} from "lucide-react";

export default function Attendance() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedSport, setSelectedSport] = useState<string>("");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [attendanceDialogOpen, setAttendanceDialogOpen] = useState(false);
  const [selectedStudent, setSelectedStudent] = useState<any>(null);
  
  // Fetch sports data
  const { data: sports = [], isLoading: isSportsLoading } = useQuery<any[]>({
    queryKey: ["/api/sports"],
  });
  
  // Fetch students for selected sport
  const { data: sportStudents = [], isLoading: isStudentsLoading } = useQuery<any[]>({
    queryKey: ["/api/registrations"],
    enabled: !!selectedSport,
    select: (data) => data.filter((reg: any) => reg.sportId === parseInt(selectedSport)),
  });
  
  // Fetch attendance data for the selected date and sport
  const { data: attendanceRecords = [], isLoading: isAttendanceLoading } = useQuery<any[]>({
    queryKey: ["/api/attendance/sport", selectedSport, "date-range", selectedDate],
    enabled: !!selectedSport && !!selectedDate,
    queryFn: async () => {
      if (!selectedSport || !selectedDate) return [];
      
      const startOfDay = new Date(selectedDate);
      startOfDay.setHours(0, 0, 0, 0);
      
      const endOfDay = new Date(selectedDate);
      endOfDay.setHours(23, 59, 59, 999);
      
      const response = await fetch(
        `/api/attendance/sport/${selectedSport}/date-range?startDate=${startOfDay.toISOString()}&endDate=${endOfDay.toISOString()}`
      );
      
      if (!response.ok) {
        throw new Error("Failed to fetch attendance data");
      }
      
      return response.json();
    },
  });
  
  // Create attendance mutation
  const createAttendanceMutation = useMutation({
    mutationFn: async (attendanceData: any) => {
      return await apiRequest("POST", "/api/attendance", attendanceData);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/attendance/sport", selectedSport, "date-range", selectedDate] });
      setAttendanceDialogOpen(false);
    },
  });

  // Update attendance mutation
  const updateAttendanceMutation = useMutation({
    mutationFn: async ({ id, data }: { id: number; data: any }) => {
      return await apiRequest("PUT", `/api/attendance/${id}`, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/attendance/sport", selectedSport, "date-range", selectedDate] });
    },
  });
  
  // Function to mark attendance
  const markAttendance = (studentId: number, status: string) => {
    // Check if there's an existing attendance record for this student and date
    const existingRecord = attendanceRecords?.find(
      (record: any) => record.studentId === studentId
    );
    
    if (existingRecord) {
      // Update existing record
      updateAttendanceMutation.mutate(
        {
          id: existingRecord.id,
          data: {
            status,
          },
        },
        {
          onSuccess: () => {
            toast({
              title: "Attendance updated",
              description: "The attendance record has been successfully updated.",
            });
          },
          onError: () => {
            toast({
              title: "Error",
              description: "Failed to update attendance. Please try again.",
              variant: "destructive",
            });
          },
        }
      );
    } else {
      // Create new attendance record
      createAttendanceMutation.mutate(
        {
          studentId,
          sportId: parseInt(selectedSport),
          date: selectedDate ? selectedDate.toISOString() : new Date().toISOString(),
          status,
        },
        {
          onSuccess: () => {
            toast({
              title: "Attendance marked",
              description: "The attendance has been successfully recorded.",
            });
          },
          onError: () => {
            toast({
              title: "Error",
              description: "Failed to record attendance. Please try again.",
              variant: "destructive",
            });
          },
        }
      );
    }
  };

  // Handle date change
  const handleDateChange = (date: Date | undefined) => {
    setSelectedDate(date);
  };

  // Handle sport change
  const handleSportChange = (value: string) => {
    setSelectedSport(value);
  };

  // Open dialog to mark attendance with notes
  const openAttendanceDialog = (student: any) => {
    setSelectedStudent(student);
    setAttendanceDialogOpen(true);
  };

  // Get attendance status for a student
  const getAttendanceStatus = (studentId: number) => {
    const record = attendanceRecords?.find(
      (record: any) => record.studentId === studentId
    );
    return record?.status || null;
  };

  // Filter students by search query
  const filteredStudents = sportStudents.filter((reg: any) => {
    const studentName = `${reg.student?.firstName || ""} ${reg.student?.lastName || ""}`.toLowerCase();
    return studentName.includes(searchQuery.toLowerCase());
  });

  return (
    <MainLayout title="Attendance" subtitle="Track and manage student attendance">
      <Card className="mb-6">
        <CardHeader>
          <CardTitle>Attendance Manager</CardTitle>
          <CardDescription>
            Select a date and sport to mark attendance
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="flex-1">
              <Label htmlFor="date" className="mb-2 block">Date</Label>
              <Popover>
                <PopoverTrigger asChild>
                  <Button
                    variant="outline"
                    className="w-full justify-start text-left font-normal"
                    disabled={isSportsLoading}
                  >
                    <CalendarIcon className="mr-2 h-4 w-4" />
                    {selectedDate ? (
                      format(selectedDate, "PPP")
                    ) : (
                      <span>Pick a date</span>
                    )}
                  </Button>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={selectedDate}
                    onSelect={handleDateChange}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
            </div>

            <div className="flex-1">
              <Label htmlFor="sport" className="mb-2 block">Sport</Label>
              <Select
                value={selectedSport}
                onValueChange={handleSportChange}
                disabled={isSportsLoading}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Select a sport" />
                </SelectTrigger>
                <SelectContent>
                  {sports.map((sport: any) => (
                    <SelectItem key={sport.id} value={sport.id.toString()}>
                      {sport.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>

          {selectedSport && (
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search students..."
                className="pl-8"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          )}
        </CardContent>
      </Card>

      {selectedSport ? (
        isStudentsLoading || isSportsLoading ? (
          <div className="flex justify-center items-center p-12">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <span className="ml-2">Loading students...</span>
          </div>
        ) : filteredStudents.length > 0 ? (
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Student Attendance</CardTitle>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="h-3 w-3 rounded-full bg-green-500"></div>
                    <span className="text-sm text-slate-600">Present</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="h-3 w-3 rounded-full bg-red-500"></div>
                    <span className="text-sm text-slate-600">Absent</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="h-3 w-3 rounded-full bg-amber-500"></div>
                    <span className="text-sm text-slate-600">Late</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="h-3 w-3 rounded-full bg-blue-500"></div>
                    <span className="text-sm text-slate-600">Excused</span>
                  </div>
                </div>
              </div>
              <CardDescription>
                {sports.find((s: any) => s.id.toString() === selectedSport)?.name} • {
                  selectedDate ? format(selectedDate, "EEEE, MMMM d, yyyy") : ""
                }
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="rounded-md border shadow-sm">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[50px]">No.</TableHead>
                      <TableHead>Student Name</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {filteredStudents.map((registration: any, index: number) => {
                      const student = registration.student;
                      const attendanceStatus = getAttendanceStatus(student.id);
                      return (
                        <TableRow key={registration.id}>
                          <TableCell className="font-medium">{index + 1}</TableCell>
                          <TableCell>
                            {student.firstName} {student.lastName}
                          </TableCell>
                          <TableCell>
                            {attendanceStatus ? (
                              <Badge
                                className={
                                  attendanceStatus === "present" 
                                    ? "bg-green-100 text-green-800 hover:bg-green-200" 
                                    : attendanceStatus === "absent" 
                                    ? "bg-red-100 text-red-800 hover:bg-red-200" 
                                    : attendanceStatus === "late" 
                                    ? "bg-amber-100 text-amber-800 hover:bg-amber-200"
                                    : "bg-blue-100 text-blue-800 hover:bg-blue-200"
                                }
                              >
                                {attendanceStatus.charAt(0).toUpperCase() + attendanceStatus.slice(1)}
                              </Badge>
                            ) : (
                              <Badge variant="outline" className="text-slate-500">
                                Not marked
                              </Badge>
                            )}
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end space-x-2">
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0"
                                onClick={() => markAttendance(student.id, "present")}
                                disabled={updateAttendanceMutation.isPending || createAttendanceMutation.isPending}
                              >
                                <span className="sr-only">Mark present</span>
                                <UserCheck className="h-4 w-4 text-green-600" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0"
                                onClick={() => markAttendance(student.id, "absent")}
                                disabled={updateAttendanceMutation.isPending || createAttendanceMutation.isPending}
                              >
                                <span className="sr-only">Mark absent</span>
                                <UserX className="h-4 w-4 text-red-600" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                className="h-8 w-8 p-0"
                                onClick={() => openAttendanceDialog(student)}
                                disabled={updateAttendanceMutation.isPending || createAttendanceMutation.isPending}
                              >
                                <span className="sr-only">Add notes</span>
                                <ClipboardList className="h-4 w-4 text-slate-600" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </CardContent>
          </Card>
        ) : (
          <div className="text-center p-12 bg-white rounded-lg border">
            <div className="mx-auto w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-4">
              <ClipboardList className="h-6 w-6 text-slate-500" />
            </div>
            <h3 className="text-lg font-medium">No students found</h3>
            <p className="text-slate-500 mt-1">
              There are no students registered for this sport or your search filter returned no results.
            </p>
          </div>
        )
      ) : (
        <div className="text-center p-12 bg-white rounded-lg border">
          <div className="mx-auto w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-4">
            <ClipboardList className="h-6 w-6 text-slate-500" />
          </div>
          <h3 className="text-lg font-medium">Select a sport to start</h3>
          <p className="text-slate-500 mt-1">
            Choose a sport from the dropdown above to see registered students and mark attendance.
          </p>
        </div>
      )}

      <Dialog open={attendanceDialogOpen} onOpenChange={setAttendanceDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Mark Attendance with Notes</DialogTitle>
            <DialogDescription>
              {selectedStudent && `${selectedStudent.firstName} ${selectedStudent.lastName}`} • {
                selectedDate ? format(selectedDate, "MMMM d, yyyy") : ""
              }
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Attendance Status</Label>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  variant="outline"
                  className={
                    getAttendanceStatus(selectedStudent?.id) === "present" 
                      ? "border-green-500 bg-green-50" 
                      : ""
                  }
                  onClick={() => markAttendance(selectedStudent?.id, "present")}
                >
                  <UserCheck className="mr-2 h-4 w-4 text-green-600" />
                  Present
                </Button>
                <Button
                  variant="outline"
                  className={
                    getAttendanceStatus(selectedStudent?.id) === "absent" 
                      ? "border-red-500 bg-red-50" 
                      : ""
                  }
                  onClick={() => markAttendance(selectedStudent?.id, "absent")}
                >
                  <UserX className="mr-2 h-4 w-4 text-red-600" />
                  Absent
                </Button>
                <Button
                  variant="outline"
                  className={
                    getAttendanceStatus(selectedStudent?.id) === "late" 
                      ? "border-amber-500 bg-amber-50" 
                      : ""
                  }
                  onClick={() => markAttendance(selectedStudent?.id, "late")}
                >
                  <CalendarIcon className="mr-2 h-4 w-4 text-amber-600" />
                  Late
                </Button>
                <Button
                  variant="outline"
                  className={
                    getAttendanceStatus(selectedStudent?.id) === "excused" 
                      ? "border-blue-500 bg-blue-50" 
                      : ""
                  }
                  onClick={() => markAttendance(selectedStudent?.id, "excused")}
                >
                  <ClipboardList className="mr-2 h-4 w-4 text-blue-600" />
                  Excused
                </Button>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="notes">Notes</Label>
              <Textarea
                id="notes"
                placeholder="Add any notes about this attendance record..."
                className="min-h-[100px]"
              />
            </div>
          </div>
          
          <DialogFooter>
            <Button variant="outline" onClick={() => setAttendanceDialogOpen(false)}>
              Cancel
            </Button>
            <Button 
              onClick={() => setAttendanceDialogOpen(false)}
              disabled={!getAttendanceStatus(selectedStudent?.id)}
            >
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
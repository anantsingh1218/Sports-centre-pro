import React, { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Search, UserPlus, Edit, Trash2, Eye, Download, Filter } from "lucide-react";
import MainLayout from "@/components/layout/main-layout";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import AvatarWithText from "@/components/ui/avatar-with-text";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { queryClient, apiRequest } from "@/lib/queryClient";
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
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import type { Student } from "../shared/schema";

export default function Students() {
  const [, navigate] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [studentToDelete, setStudentToDelete] = useState<number | null>(null);
  const { toast } = useToast();

  // Fetch students data
  const { data: students = [], isLoading } = useQuery<Student[]>({
    queryKey: ["/api/students"],
  });

  // Delete student mutation
  const deleteMutation = useMutation({
    mutationFn: async (studentId: number) => {
      return await apiRequest("DELETE", `/api/students/${studentId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/students"] });
      toast({
        title: "Student deleted",
        description: "The student has been successfully removed.",
      });
      setIsDeleteDialogOpen(false);
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete student. The student may have existing registrations.",
        variant: "destructive",
      });
    }
  });

  const filteredStudents = students.filter((student: Student) => {
    const fullName = `${student.firstName} ${student.lastName}`.toLowerCase();
    const query = searchQuery.toLowerCase();
    return fullName.includes(query) || student.email.toLowerCase().includes(query);
  });

  const handleAddStudent = () => {
    navigate("/registration");
  };
  
  const handleViewStudent = (e: React.MouseEvent, studentId: number) => {
    e.stopPropagation();
    navigate(`/students/${studentId}`);
  };
  
  const handleEditStudent = (e: React.MouseEvent, studentId: number) => {
    e.stopPropagation();
    navigate(`/students/edit/${studentId}`);
  };
  
  const handleDeleteStudent = (e: React.MouseEvent, studentId: number) => {
    e.stopPropagation();
    setStudentToDelete(studentId);
    setIsDeleteDialogOpen(true);
  };
  
  const confirmDelete = () => {
    if (studentToDelete) {
      deleteMutation.mutate(studentToDelete);
    }
  };

  // Export students data to CSV
  const exportToCSV = (data: Student[], fileName: string) => {
    // Define headers for CSV
    const headers = [
      "Student ID",
      "First Name",
      "Last Name",
      "Email",
      "Phone",
      "Date of Birth",
      "Gender",
      "Guardian Name",
      "Medical Info",
      "Registration Date"
    ];
    
    // Format the data
    const formattedData = data.map(student => [
      `STU-${student.id.toString().padStart(4, "0")}`,
      student.firstName,
      student.lastName,
      student.email,
      student.phone,
      student.dateOfBirth ? format(new Date(student.dateOfBirth), "yyyy-MM-dd") : "",
      student.gender || "",
      student.guardianName || "",
      student.medicalInfo || "",
      format(new Date(student.createdAt), "yyyy-MM-dd")
    ]);
    
    // Add headers to the beginning
    const csvData = [headers, ...formattedData];
    
    // Convert to CSV string
    const csvString = csvData
      .map(row => 
        row
          .map(cell => 
            // Escape quotes and wrap cells with quotes if they contain commas, quotes or newlines
            typeof cell === 'string' && (cell.includes(',') || cell.includes('"') || cell.includes('\n'))
              ? `"${cell.replace(/"/g, '""')}"`
              : cell
          )
          .join(',')
      )
      .join('\n');
    
    // Create blob and download link
    const blob = new Blob([csvString], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleExport = () => {
    const timestamp = format(new Date(), "yyyy-MM-dd");
    exportToCSV(filteredStudents, `students-export-${timestamp}.csv`);
    
    toast({
      title: "Export complete",
      description: "Students data has been exported to CSV.",
    });
  };

  return (
    <MainLayout title="Students" subtitle="Manage registered students">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div className="flex w-full md:w-auto mb-4 md:mb-0">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search students..."
              className="pl-8"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>
        <div className="flex space-x-3">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" className="flex items-center">
                <Download className="mr-2 h-4 w-4" />
                Export
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Export Options</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleExport}>
                <Download className="mr-2 h-4 w-4" />
                <span>Export to CSV</span>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          
          <Button 
            className="flex items-center" 
            onClick={handleAddStudent}
          >
            <UserPlus className="mr-2 h-4 w-4" />
            Add New Student
          </Button>
        </div>
      </div>

      <div className="rounded-md border shadow-sm">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Student ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Email</TableHead>
                <TableHead>Phone</TableHead>
                <TableHead>Registered On</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-6 text-muted-foreground">
                    Loading students...
                  </TableCell>
                </TableRow>
              ) : filteredStudents?.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center py-6 text-muted-foreground">
                    {searchQuery
                      ? "No students match your search"
                      : "No students found"}
                  </TableCell>
                </TableRow>
              ) : (
                filteredStudents?.map((student) => (
                  <TableRow
                    key={student.id}
                    className="cursor-pointer hover:bg-muted/50"
                    onClick={() => navigate(`/students/${student.id}`)}
                  >
                    <TableCell>STU-{student.id.toString().padStart(4, "0")}</TableCell>
                    <TableCell>
                      <AvatarWithText
                        name={`${student.firstName} ${student.lastName}`}
                        avatarSize="sm"
                      />
                    </TableCell>
                    <TableCell>{student.email}</TableCell>
                    <TableCell>{student.phone}</TableCell>
                    <TableCell>{format(new Date(student.createdAt), "MMM d, yyyy")}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end space-x-2">
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0"
                          onClick={(e) => handleViewStudent(e, student.id)}
                        >
                          <span className="sr-only">View details</span>
                          <Eye className="h-4 w-4 text-slate-600" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0"
                          onClick={(e) => handleEditStudent(e, student.id)}
                        >
                          <span className="sr-only">Edit</span>
                          <Edit className="h-4 w-4 text-blue-600" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="sm"
                          className="h-8 w-8 p-0"
                          onClick={(e) => handleDeleteStudent(e, student.id)}
                        >
                          <span className="sr-only">Delete</span>
                          <Trash2 className="h-4 w-4 text-red-600" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </div>
      </div>

      {/* Delete confirmation dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete the student record.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={confirmDelete}
              className="bg-red-600 hover:bg-red-700"
              disabled={deleteMutation.isPending}
            >
              {deleteMutation.isPending ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </MainLayout>
  );
}

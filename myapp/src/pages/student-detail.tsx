import React, { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation, useParams } from "wouter";
import MainLayout from "@/components/layout/main-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, ArrowLeft, Edit, Trash2 } from "lucide-react";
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
import type { Student } from "../shared/schema";

export default function StudentDetail() {
  const params = useParams();
  const [, navigate] = useLocation();
  const { toast } = useToast();
  const studentId = params.id ? parseInt(params.id) : 0;
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);

  // Fetch student data
  const { data: student, isLoading, error } = useQuery<Student>({
    queryKey: ["/api/students", studentId],
    queryFn: async () => {
      const res = await fetch(`/api/students/${studentId}`);
      if (!res.ok) {
        throw new Error("Failed to fetch student");
      }
      return res.json();
    },
  });

  // Delete student mutation
  const deleteMutation = useMutation({
    mutationFn: async () => {
      return await apiRequest("DELETE", `/api/students/${studentId}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/students"] });
      toast({
        title: "Student deleted",
        description: "The student has been successfully removed.",
      });
      navigate("/students");
    },
    onError: () => {
      toast({
        title: "Error",
        description: "Failed to delete student. The student may have existing registrations.",
        variant: "destructive",
      });
    }
  });

  const handleGoBack = () => {
    navigate("/students");
  };

  const handleEdit = () => {
    navigate(`/students/edit/${studentId}`);
  };

  const handleDelete = () => {
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = () => {
    deleteMutation.mutate();
  };

  if (isLoading) {
    return (
      <MainLayout title="Student Details" subtitle="Loading...">
        <div className="flex justify-center items-center h-64">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </MainLayout>
    );
  }

  if (error || !student) {
    return (
      <MainLayout title="Student Details" subtitle="Error">
        <Card>
          <CardContent className="p-6">
            <div className="text-center">
              <h3 className="text-lg font-medium">Student not found</h3>
              <p className="text-muted-foreground mt-1">
                The student you're looking for doesn't exist or has been removed.
              </p>
              <Button onClick={handleGoBack} className="mt-4">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Students
              </Button>
            </div>
          </CardContent>
        </Card>
      </MainLayout>
    );
  }

  return (
    <MainLayout 
      title={`${student.firstName} ${student.lastName}`} 
      subtitle="Student Profile"
    >
      <div className="mb-6 flex items-center justify-between">
        <Button variant="outline" onClick={handleGoBack}>
          <ArrowLeft className="mr-2 h-4 w-4" />
          Back to Students
        </Button>
        <div className="space-x-2">
          <Button variant="outline" onClick={handleEdit} className="border-blue-200 text-blue-700 hover:bg-blue-50">
            <Edit className="mr-2 h-4 w-4" />
            Edit Student
          </Button>
          <Button variant="outline" onClick={handleDelete} className="border-red-200 text-red-700 hover:bg-red-50">
            <Trash2 className="mr-2 h-4 w-4" />
            Delete Student
          </Button>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Personal Information</CardTitle>
            <CardDescription>Student's basic details</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-muted-foreground">Student ID</h4>
                <p className="text-base">STU-{student.id.toString().padStart(4, "0")}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-muted-foreground">Full Name</h4>
                <p className="text-base">{student.firstName} {student.lastName}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-muted-foreground">Email Address</h4>
                <p className="text-base">{student.email}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-muted-foreground">Phone Number</h4>
                <p className="text-base">{student.phone}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-muted-foreground">Gender</h4>
                <p className="text-base capitalize">{student.gender || "Not specified"}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-muted-foreground">Date of Birth</h4>
                <p className="text-base">
                  {student.dateOfBirth 
                    ? format(new Date(student.dateOfBirth), "MMMM d, yyyy")
                    : "Not specified"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Additional Information</CardTitle>
            <CardDescription>Guardian and medical details</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-medium text-muted-foreground">Parent/Guardian Name</h4>
                <p className="text-base">{student.guardianName || "Not provided"}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-muted-foreground">Medical Information</h4>
                <p className="text-base whitespace-pre-wrap">{student.medicalInfo || "None"}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-muted-foreground">Registration Date</h4>
                <p className="text-base">{format(new Date(student.createdAt), "MMMM d, yyyy")}</p>
              </div>
              <div>
                <h4 className="text-sm font-medium text-muted-foreground">Last Updated</h4>
                <p className="text-base">{format(new Date(student.updatedAt), "MMMM d, yyyy, h:mm a")}</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Delete confirmation dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Are you sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This action cannot be undone. This will permanently delete {student.firstName} {student.lastName}'s record.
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
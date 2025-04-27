import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { studentRegistrationSchema, type StudentRegistrationForm, type Sport } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import MainLayout from "@/components/layout/main-layout";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function RegistrationFixed() {
  const { toast } = useToast();
  const [, navigate] = useLocation();
  
  // Extract sportId from the URL
  const sportIdFromUrl = window.location.search.includes("sportId=") 
    ? window.location.search.split("sportId=")[1].split("&")[0] 
    : null;

  // Fetch sports list
  const { data: sports = [], isLoading: sportsLoading } = useQuery<Sport[]>({
    queryKey: ["/api/sports"],
  });

  const form = useForm<StudentRegistrationForm>({
    resolver: zodResolver(studentRegistrationSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      phone: "",
      dateOfBirth: "",
      gender: undefined,
      sportId: sportIdFromUrl ? parseInt(sportIdFromUrl) : undefined,
      membershipType: undefined,
      startDate: new Date().toISOString().split("T")[0],
      guardianName: "",
      medicalInfo: "",
      termsAccepted: false,
    },
  });

  const registerMutation = useMutation({
    mutationFn: async (data: StudentRegistrationForm) => {
      const response = await apiRequest("POST", "/api/register-student", data);
      return response.json();
    },
    onSuccess: () => {
      // Reset form
      form.reset();
      
      // Show success toast
      toast({
        title: "Success!",
        description: "Student registered successfully.",
        variant: "default",
      });
      
      // Invalidate relevant queries
      queryClient.invalidateQueries({ queryKey: ["/api/registrations"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/stats"] });
      queryClient.invalidateQueries({ queryKey: ["/api/dashboard/students-per-sport"] });
    },
    onError: (error) => {
      console.error("Registration error:", error);
      toast({
        title: "Registration failed",
        description: "There was a problem registering the student. Please try again.",
        variant: "destructive",
      });
    },
  });

  const onSubmit = (data: StudentRegistrationForm) => {
    registerMutation.mutate(data);
  };

  const handleClearForm = () => {
    form.reset();
  };

  // Terms checkbox state - managed separately for better control
  const [termsAccepted, setTermsAccepted] = useState(false);
  
  return (
    <MainLayout
      title="New Student Registration"
      subtitle="Register a new student for sports activities"
    >
      <Card className="border-none shadow-md overflow-hidden">
        <div className="h-2 bg-gradient-to-r from-primary-400 via-purple-500 to-primary-600"></div>
        <CardContent className="pt-6 pb-8 bg-gradient-to-b from-white to-slate-50">
          <form onSubmit={form.handleSubmit(onSubmit)}>
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {/* First Name */}
              <div className="space-y-2">
                <label htmlFor="firstName" className="text-sm font-medium text-slate-700">
                  First Name
                </label>
                <Input
                  id="firstName"
                  placeholder="Enter first name"
                  {...form.register("firstName")}
                  className="border-slate-200 focus-visible:ring-primary-500"
                />
                {form.formState.errors.firstName && (
                  <p className="text-sm font-medium text-destructive">
                    {form.formState.errors.firstName.message}
                  </p>
                )}
              </div>

              {/* Last Name */}
              <div className="space-y-2">
                <label htmlFor="lastName" className="text-sm font-medium text-slate-700">
                  Last Name
                </label>
                <Input
                  id="lastName"
                  placeholder="Enter last name"
                  {...form.register("lastName")}
                  className="border-slate-200 focus-visible:ring-primary-500"
                />
                {form.formState.errors.lastName && (
                  <p className="text-sm font-medium text-destructive">
                    {form.formState.errors.lastName.message}
                  </p>
                )}
              </div>

              {/* Email */}
              <div className="space-y-2">
                <label htmlFor="email" className="text-sm font-medium text-slate-700">
                  Email Address
                </label>
                <Input
                  id="email"
                  type="email"
                  placeholder="student@example.com"
                  {...form.register("email")}
                  className="border-slate-200 focus-visible:ring-primary-500"
                />
                {form.formState.errors.email && (
                  <p className="text-sm font-medium text-destructive">
                    {form.formState.errors.email.message}
                  </p>
                )}
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <label htmlFor="phone" className="text-sm font-medium text-slate-700">
                  Phone Number
                </label>
                <Input
                  id="phone"
                  placeholder="(123) 456-7890"
                  {...form.register("phone")}
                  className="border-slate-200 focus-visible:ring-primary-500"
                />
                {form.formState.errors.phone && (
                  <p className="text-sm font-medium text-destructive">
                    {form.formState.errors.phone.message}
                  </p>
                )}
              </div>

              {/* Date of Birth */}
              <div className="space-y-2">
                <label htmlFor="dateOfBirth" className="text-sm font-medium text-slate-700">
                  Date of Birth
                </label>
                <Input
                  id="dateOfBirth"
                  type="date"
                  {...form.register("dateOfBirth")}
                  className="border-slate-200 focus-visible:ring-primary-500"
                />
                {form.formState.errors.dateOfBirth && (
                  <p className="text-sm font-medium text-destructive">
                    {form.formState.errors.dateOfBirth.message}
                  </p>
                )}
              </div>

              {/* Gender */}
              <div className="space-y-2">
                <label htmlFor="gender" className="text-sm font-medium text-slate-700">
                  Gender
                </label>
                <select
                  id="gender"
                  {...form.register("gender")}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background 
                           file:border-0 file:bg-transparent file:text-sm file:font-medium 
                           placeholder:text-muted-foreground focus-visible:outline-none 
                           focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 
                           disabled:cursor-not-allowed disabled:opacity-50 border-slate-200"
                >
                  <option value="">Select gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                  <option value="prefer-not-to-say">Prefer not to say</option>
                </select>
                {form.formState.errors.gender && (
                  <p className="text-sm font-medium text-destructive">
                    {form.formState.errors.gender.message}
                  </p>
                )}
              </div>

              {/* Sport */}
              <div className="space-y-2">
                <label htmlFor="sportId" className="text-sm font-medium text-slate-700">
                  Sport
                </label>
                <select
                  id="sportId"
                  {...form.register("sportId", {
                    setValueAs: (value) => (value === "" ? undefined : parseInt(value)),
                  })}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background 
                           file:border-0 file:bg-transparent file:text-sm file:font-medium 
                           placeholder:text-muted-foreground focus-visible:outline-none 
                           focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 
                           disabled:cursor-not-allowed disabled:opacity-50 border-slate-200"
                >
                  <option value="">Select sport</option>
                  {!sportsLoading && sports?.map((sport) => (
                    <option key={sport.id} value={sport.id.toString()}>
                      {sport.name}
                    </option>
                  ))}
                </select>
                {form.formState.errors.sportId && (
                  <p className="text-sm font-medium text-destructive">
                    {form.formState.errors.sportId.message}
                  </p>
                )}
              </div>

              {/* Membership Type */}
              <div className="space-y-2">
                <label htmlFor="membershipType" className="text-sm font-medium text-slate-700">
                  Membership Type
                </label>
                <select
                  id="membershipType"
                  {...form.register("membershipType")}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background 
                           file:border-0 file:bg-transparent file:text-sm file:font-medium 
                           placeholder:text-muted-foreground focus-visible:outline-none 
                           focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 
                           disabled:cursor-not-allowed disabled:opacity-50 border-slate-200"
                >
                  <option value="">Select membership</option>
                  <option value="standard">Standard (1 Sport)</option>
                  <option value="premium">Premium (3 Sports)</option>
                  <option value="elite">Elite (All Sports)</option>
                </select>
                {form.formState.errors.membershipType && (
                  <p className="text-sm font-medium text-destructive">
                    {form.formState.errors.membershipType.message}
                  </p>
                )}
              </div>

              {/* Start Date */}
              <div className="space-y-2">
                <label htmlFor="startDate" className="text-sm font-medium text-slate-700">
                  Start Date
                </label>
                <Input
                  id="startDate"
                  type="date"
                  {...form.register("startDate")}
                  className="border-slate-200 focus-visible:ring-primary-500"
                />
                {form.formState.errors.startDate && (
                  <p className="text-sm font-medium text-destructive">
                    {form.formState.errors.startDate.message}
                  </p>
                )}
              </div>

              {/* Guardian Name */}
              <div className="space-y-2">
                <label htmlFor="guardianName" className="text-sm font-medium text-slate-700">
                  Parent/Guardian Name (If Minor)
                </label>
                <Input
                  id="guardianName"
                  placeholder="Parent/Guardian name"
                  {...form.register("guardianName")}
                  className="border-slate-200 focus-visible:ring-primary-500"
                />
                {form.formState.errors.guardianName && (
                  <p className="text-sm font-medium text-destructive">
                    {form.formState.errors.guardianName.message}
                  </p>
                )}
              </div>
            </div>

            {/* Medical Information */}
            <div className="mt-6 space-y-2">
              <label htmlFor="medicalInfo" className="text-sm font-medium text-slate-700">
                Medical Information / Special Requirements
              </label>
              <Textarea
                id="medicalInfo"
                placeholder="Enter any medical conditions or special requirements"
                {...form.register("medicalInfo")}
                className="min-h-[100px] border-slate-200 focus-visible:ring-primary-500"
              />
              {form.formState.errors.medicalInfo && (
                <p className="text-sm font-medium text-destructive">
                  {form.formState.errors.medicalInfo.message}
                </p>
              )}
            </div>

            {/* Terms and Conditions */}
            <div className="mt-6 space-y-4">
              <div className="flex items-center space-x-3">
                <input
                  type="checkbox"
                  id="terms"
                  checked={termsAccepted}
                  onChange={(e) => {
                    setTermsAccepted(e.target.checked);
                    form.setValue("termsAccepted", e.target.checked);
                  }}
                  className="h-5 w-5 rounded border-slate-300 text-primary-600 focus:ring-primary-500"
                />
                <label
                  htmlFor="terms"
                  className="text-sm font-medium text-slate-700 cursor-pointer"
                >
                  I agree to the terms and conditions
                </label>
              </div>
              {form.formState.errors.termsAccepted && (
                <p className="text-sm font-medium text-destructive">
                  {form.formState.errors.termsAccepted.message?.toString() || 
                    "You must accept the terms and conditions"}
                </p>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4 mt-6">
                <button
                  type="submit"
                  disabled={registerMutation.isPending}
                  className="bg-primary-600 hover:bg-primary-700 text-white font-semibold px-6 py-3 rounded-md text-lg"
                >
                  {registerMutation.isPending
                    ? "Registering..."
                    : "Register Student"}
                </button>
                <button
                  type="button"
                  onClick={handleClearForm}
                  className="border border-slate-200 hover:bg-slate-50 px-6 py-3 rounded-md text-lg"
                >
                  Clear Form
                </button>
              </div>
            </div>
          </form>
        </CardContent>
      </Card>
    </MainLayout>
  );
}
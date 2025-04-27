import React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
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
import { GradientButton } from "@/components/ui/gradient-button";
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
import { apiRequest } from "@/lib/queryClient";

export default function Registration() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [location] = useLocation();
  
  // Extract sportId from the URL
  // This uses a simple string matching approach instead of URLSearchParams
  const sportIdFromUrl = location.includes("sportId=") 
    ? location.split("sportId=")[1].split("&")[0] 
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
        variant: "default", // Using default instead of success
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

  function onSubmit(data: StudentRegistrationForm) {
    // The sportId is already a number thanks to our field onChange handler
    registerMutation.mutate(data);
  }

  function handleClearForm() {
    form.reset();
  }

  return (
    <MainLayout
      title="New Student Registration"
      subtitle="Register a new student for sports activities"
    >
      <Card className="border-none shadow-md overflow-hidden">
        <div className="h-2 bg-gradient-to-r from-primary-400 via-purple-500 to-primary-600"></div>
        <CardContent className="pt-6 bg-gradient-to-b from-white to-slate-50">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)}>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700">First Name</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Enter first name" 
                          {...field} 
                          className="border-slate-200 focus-visible:ring-primary-500"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700">Last Name</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="Enter last name" 
                          {...field} 
                          className="border-slate-200 focus-visible:ring-primary-500"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700">Email Address</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="student@example.com" 
                          {...field} 
                          className="border-slate-200 focus-visible:ring-primary-500"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="phone"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700">Phone Number</FormLabel>
                      <FormControl>
                        <Input 
                          placeholder="(123) 456-7890" 
                          {...field} 
                          className="border-slate-200 focus-visible:ring-primary-500"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="dateOfBirth"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700">Date of Birth</FormLabel>
                      <FormControl>
                        <Input 
                          type="date" 
                          {...field} 
                          className="border-slate-200 focus-visible:ring-primary-500"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="gender"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700">Gender</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="border-slate-200 focus-visible:ring-primary-500">
                            <SelectValue placeholder="Select gender" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="male">Male</SelectItem>
                          <SelectItem value="female">Female</SelectItem>
                          <SelectItem value="other">Other</SelectItem>
                          <SelectItem value="prefer-not-to-say">
                            Prefer not to say
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="sportId"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700">Sport</FormLabel>
                      <Select
                        onValueChange={(value) => field.onChange(parseInt(value))}
                        defaultValue={field.value?.toString()}
                      >
                        <FormControl>
                          <SelectTrigger className="border-slate-200 focus-visible:ring-primary-500">
                            <SelectValue placeholder="Select sport" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          {sportsLoading ? (
                            <SelectItem value="loading">Loading sports...</SelectItem>
                          ) : (
                            sports.map((sport: Sport) => (
                              <SelectItem
                                key={sport.id}
                                value={sport.id.toString()}
                              >
                                {sport.name}
                              </SelectItem>
                            ))
                          )}
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="membershipType"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700">Membership Type</FormLabel>
                      <Select
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                      >
                        <FormControl>
                          <SelectTrigger className="border-slate-200 focus-visible:ring-primary-500">
                            <SelectValue placeholder="Select membership" />
                          </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                          <SelectItem value="standard">
                            Standard (1 Sport)
                          </SelectItem>
                          <SelectItem value="premium">
                            Premium (3 Sports)
                          </SelectItem>
                          <SelectItem value="elite">
                            Elite (All Sports)
                          </SelectItem>
                        </SelectContent>
                      </Select>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="startDate"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700">Start Date</FormLabel>
                      <FormControl>
                        <Input 
                          type="date" 
                          {...field} 
                          className="border-slate-200 focus-visible:ring-primary-500"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={form.control}
                  name="guardianName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700">Parent/Guardian Name (If Minor)</FormLabel>
                      <FormControl>
                        <Input
                          placeholder="Parent/Guardian name"
                          {...field}
                          className="border-slate-200 focus-visible:ring-primary-500"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="mt-6 space-y-2">
                <FormField
                  control={form.control}
                  name="medicalInfo"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-slate-700">
                        Medical Information / Special Requirements
                      </FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Enter any medical conditions or special requirements"
                          className="min-h-[100px] border-slate-200 focus-visible:ring-primary-500"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>

              <div className="mt-6 space-y-4">
                <FormField
                  control={form.control}
                  name="termsAccepted"
                  render={({ field }) => (
                    <FormItem className="relative">
                      <div className="flex flex-row items-start space-x-3 space-y-0">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={(checked) => field.onChange(checked)}
                            id="terms"
                            className="border-slate-300 data-[state=checked]:bg-primary-500 data-[state=checked]:border-primary-500 relative z-10"
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="text-slate-700 cursor-pointer" htmlFor="terms">
                            I agree to the terms and conditions
                          </FormLabel>
                        </div>
                      </div>
                      <FormMessage className="mt-1" />
                    </FormItem>
                  )}
                />

                <div className="flex flex-col space-y-4 sm:flex-row sm:space-y-0 sm:space-x-4">
                  <GradientButton
                    type="submit"
                    disabled={registerMutation.isPending}
                    gradientFrom="from-primary-500"
                    gradientTo="to-primary-700"
                    className="text-white font-semibold px-6 py-2 text-lg"
                  >
                    {registerMutation.isPending
                      ? "Registering..."
                      : "Register Student"}
                  </GradientButton>
                  <Button
                    type="button"
                    variant="outline"
                    onClick={handleClearForm}
                    className="border-slate-200 hover:bg-slate-50"
                  >
                    Clear Form
                  </Button>
                </div>
              </div>
            </form>
          </Form>
        </CardContent>
      </Card>
    </MainLayout>
  );
}

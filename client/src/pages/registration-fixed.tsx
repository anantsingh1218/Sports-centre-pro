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
import { 
  Card, 
  CardContent, 
  CardHeader, 
  CardTitle, 
  CardDescription, 
  CardFooter 
} from "@/components/ui/card";
import { 
  UserPlus, 
  Save, 
  RefreshCcw, 
  Calendar, 
  Users, 
  CreditCard, 
  CheckCircle, 
  User,
  Mail,
  Phone,
  Award
} from "lucide-react";
import { apiRequest, queryClient } from "@/lib/queryClient";

export default function RegistrationFixed() {
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;
  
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
      setCurrentStep(1);
      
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
    if (currentStep === totalSteps) {
      registerMutation.mutate(data);
    } else {
      setCurrentStep(prev => prev + 1);
    }
  };

  const goToPreviousStep = () => {
    setCurrentStep(prev => Math.max(1, prev - 1));
  };

  const handleClearForm = () => {
    form.reset();
    setCurrentStep(1);
  };

  // Progress calculation
  const progress = (currentStep / totalSteps) * 100;
  
  // Step titles
  const stepTitles = [
    "Personal Information",
    "Sport Selection",
    "Additional Details",
    "Confirmation"
  ];

  return (
    <MainLayout
      title="New Student Registration"
      subtitle="Register a new student for sports activities"
    >
      {/* Progress Bar */}
      <div className="w-full bg-slate-100 h-2 rounded-full mb-6 overflow-hidden">
        <div 
          className="h-full bg-gradient-to-r from-primary-500 to-purple-600 transition-all duration-300 ease-in-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      
      {/* Step Indicator */}
      <div className="flex justify-between mb-8 px-2">
        {stepTitles.map((title, index) => (
          <div key={index} className="flex flex-col items-center">
            <div 
              className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 transition-all
                ${index + 1 === currentStep 
                  ? 'bg-primary-600 text-white' 
                  : index + 1 < currentStep 
                    ? 'bg-primary-200 text-primary-800' 
                    : 'bg-slate-200 text-slate-500'}`}
            >
              {index + 1 < currentStep ? (
                <CheckCircle className="h-6 w-6" />
              ) : (
                <span>{index + 1}</span>
              )}
            </div>
            <span className={`text-xs font-medium hidden md:block ${index + 1 === currentStep ? 'text-primary-600' : 'text-slate-500'}`}>
              {title}
            </span>
          </div>
        ))}
      </div>

      <Card className="border-none shadow-xl overflow-hidden">
        <div className="h-2 bg-gradient-to-r from-primary-400 via-purple-500 to-primary-600"></div>
        <CardHeader className="bg-gradient-to-r from-primary-50 to-slate-50 pb-4">
          <CardTitle className="text-2xl flex items-center text-primary-800">
            <UserPlus className="mr-2 h-6 w-6 text-primary-600" />
            {stepTitles[currentStep - 1]}
          </CardTitle>
          <CardDescription>
            {currentStep === 1 && "Provide basic information about the student"}
            {currentStep === 2 && "Select sports and membership details"}
            {currentStep === 3 && "Add any additional information needed"}
            {currentStep === 4 && "Review and confirm registration details"}
          </CardDescription>
        </CardHeader>
        
        <CardContent className="pt-6 pb-8">
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} id="registration-form">
              {/* Step 1: Personal Information */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {/* First Name */}
                    <FormField
                      control={form.control}
                      name="firstName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center text-slate-700">
                            <User className="h-4 w-4 mr-2 text-primary-500" />
                            First Name
                          </FormLabel>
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
                    
                    {/* Last Name */}
                    <FormField
                      control={form.control}
                      name="lastName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center text-slate-700">
                            <User className="h-4 w-4 mr-2 text-primary-500" />
                            Last Name
                          </FormLabel>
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
                    
                    {/* Email */}
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center text-slate-700">
                            <Mail className="h-4 w-4 mr-2 text-primary-500" />
                            Email Address
                          </FormLabel>
                          <FormControl>
                            <Input 
                              type="email"
                              placeholder="student@example.com" 
                              {...field} 
                              className="border-slate-200 focus-visible:ring-primary-500"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    {/* Phone */}
                    <FormField
                      control={form.control}
                      name="phone"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center text-slate-700">
                            <Phone className="h-4 w-4 mr-2 text-primary-500" />
                            Phone Number
                          </FormLabel>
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
                    
                    {/* Date of Birth */}
                    <FormField
                      control={form.control}
                      name="dateOfBirth"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center text-slate-700">
                            <Calendar className="h-4 w-4 mr-2 text-primary-500" />
                            Date of Birth
                          </FormLabel>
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
                    
                    {/* Gender */}
                    <FormField
                      control={form.control}
                      name="gender"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center text-slate-700">
                            <Users className="h-4 w-4 mr-2 text-primary-500" />
                            Gender
                          </FormLabel>
                          <Select 
                            onValueChange={field.onChange} 
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger className="border-slate-200 focus:ring-primary-500">
                                <SelectValue placeholder="Select gender" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                              <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </div>
              )}
              
              {/* Step 2: Sport Selection */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                    {/* Sport */}
                    <FormField
                      control={form.control}
                      name="sportId"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center text-slate-700">
                            <Award className="h-4 w-4 mr-2 text-primary-500" />
                            Sport
                          </FormLabel>
                          <Select 
                            onValueChange={(value) => field.onChange(parseInt(value))} 
                            defaultValue={field.value?.toString()}
                          >
                            <FormControl>
                              <SelectTrigger className="border-slate-200 focus:ring-primary-500">
                                <SelectValue placeholder="Select sport" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              {!sportsLoading && sports?.map((sport) => (
                                <SelectItem key={sport.id} value={sport.id.toString()}>
                                  {sport.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    {/* Membership Type */}
                    <FormField
                      control={form.control}
                      name="membershipType"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center text-slate-700">
                            <CreditCard className="h-4 w-4 mr-2 text-primary-500" />
                            Membership Type
                          </FormLabel>
                          <Select 
                            onValueChange={field.onChange} 
                            defaultValue={field.value}
                          >
                            <FormControl>
                              <SelectTrigger className="border-slate-200 focus:ring-primary-500">
                                <SelectValue placeholder="Select membership" />
                              </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                              <SelectItem value="standard">Standard (1 Sport)</SelectItem>
                              <SelectItem value="premium">Premium (3 Sports)</SelectItem>
                              <SelectItem value="elite">Elite (All Sports)</SelectItem>
                            </SelectContent>
                          </Select>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    
                    {/* Start Date */}
                    <FormField
                      control={form.control}
                      name="startDate"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center text-slate-700">
                            <Calendar className="h-4 w-4 mr-2 text-primary-500" />
                            Start Date
                          </FormLabel>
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
                  </div>
                  
                  {/* Sport/Membership Info */}
                  <div className="bg-primary-50 p-4 rounded-lg border border-primary-100 mt-6">
                    <h3 className="font-medium text-primary-800 mb-2">Membership Benefits</h3>
                    <ul className="text-sm text-slate-600 space-y-1">
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 mr-2 text-primary-500 mt-0.5" />
                        <span><strong>Standard:</strong> Access to one sport with basic facilities</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 mr-2 text-primary-500 mt-0.5" />
                        <span><strong>Premium:</strong> Access to three sports with additional coaching</span>
                      </li>
                      <li className="flex items-start">
                        <CheckCircle className="h-4 w-4 mr-2 text-primary-500 mt-0.5" />
                        <span><strong>Elite:</strong> Full access to all sports and premium facilities</span>
                      </li>
                    </ul>
                  </div>
                </div>
              )}
              
              {/* Step 3: Additional Details */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  {/* Guardian Name */}
                  <FormField
                    control={form.control}
                    name="guardianName"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center text-slate-700">
                          <Users className="h-4 w-4 mr-2 text-primary-500" />
                          Parent/Guardian Name (If Minor)
                        </FormLabel>
                        <FormControl>
                          <Input 
                            placeholder="Parent/Guardian name" 
                            {...field} 
                            className="border-slate-200 focus-visible:ring-primary-500"
                          />
                        </FormControl>
                        <FormDescription>
                          Required for students under 18 years old
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  {/* Medical Information */}
                  <FormField
                    control={form.control}
                    name="medicalInfo"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="flex items-center text-slate-700">
                          <CheckCircle className="h-4 w-4 mr-2 text-primary-500" />
                          Medical Information / Special Requirements
                        </FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="Enter any medical conditions or special requirements" 
                            {...field} 
                            className="min-h-[120px] border-slate-200 focus-visible:ring-primary-500"
                          />
                        </FormControl>
                        <FormDescription>
                          Please include any allergies, conditions, or special requirements we should be aware of
                        </FormDescription>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}
              
              {/* Step 4: Confirmation */}
              {currentStep === 4 && (
                <div className="space-y-6">
                  {/* Summary */}
                  <div className="bg-slate-50 p-5 rounded-lg border border-slate-200">
                    <h3 className="text-lg font-medium text-slate-800 mb-4">Registration Summary</h3>
                    
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-1">
                          <h4 className="text-sm font-medium text-slate-500">Personal Information</h4>
                          <p className="text-slate-800 font-medium">
                            {form.getValues("firstName")} {form.getValues("lastName")}
                          </p>
                          <p className="text-sm text-slate-600">{form.getValues("email")}</p>
                          <p className="text-sm text-slate-600">{form.getValues("phone")}</p>
                        </div>
                        
                        <div className="space-y-1">
                          <h4 className="text-sm font-medium text-slate-500">Sport Details</h4>
                          <p className="text-slate-800 font-medium">
                            {sports.find(s => s.id === form.getValues("sportId"))?.name || "No sport selected"}
                          </p>
                          <p className="text-sm text-slate-600">
                            {form.getValues("membershipType")?.charAt(0).toUpperCase() + 
                             form.getValues("membershipType")?.slice(1) || "No membership selected"}
                          </p>
                          <p className="text-sm text-slate-600">
                            Start Date: {form.getValues("startDate") || "Not specified"}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  {/* Terms and Conditions */}
                  <FormField
                    control={form.control}
                    name="termsAccepted"
                    render={({ field }) => (
                      <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                        <FormControl>
                          <Checkbox
                            checked={field.value}
                            onCheckedChange={field.onChange}
                          />
                        </FormControl>
                        <div className="space-y-1 leading-none">
                          <FormLabel className="text-sm font-medium text-slate-700 cursor-pointer">
                            I agree to the terms and conditions
                          </FormLabel>
                          <FormDescription>
                            By checking this box, you agree to our Terms of Service and Privacy Policy.
                          </FormDescription>
                        </div>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              )}
            </form>
          </Form>
        </CardContent>
        
        <CardFooter className="bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row justify-between gap-4">
          <div className="flex gap-3">
            {currentStep > 1 && (
              <Button
                type="button"
                variant="outline"
                onClick={goToPreviousStep}
              >
                Previous
              </Button>
            )}
            
            <Button
              type="button"
              variant="outline"
              onClick={handleClearForm}
            >
              <RefreshCcw className="mr-2 h-4 w-4" />
              Reset Form
            </Button>
          </div>
          
          <Button
            type="submit"
            form="registration-form"
            disabled={registerMutation.isPending}
            className="bg-gradient-to-r from-primary-600 to-purple-700 hover:from-primary-700 hover:to-purple-800 text-white"
          >
            {registerMutation.isPending ? (
              <>
                <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Processing...
              </>
            ) : currentStep === totalSteps ? (
              <>
                <Save className="mr-2 h-4 w-4" />
                Register Student
              </>
            ) : (
              "Continue"
            )}
          </Button>
        </CardFooter>
      </Card>
    </MainLayout>
  );
}
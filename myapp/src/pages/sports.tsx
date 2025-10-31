import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import MainLayout from "@/components/layout/main-layout";
import SportCard from "@/components/dashboard/sport-card";
import type { Sport } from "../shared/schema";
import { 
  Dumbbell, 
  Users, 
  Search, 
  Trophy,
  Medal,
  Timer,
  MapPin,
  Calendar,
  ChevronDown,
  Filter,
  BarChart3
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { 
  Select, 
  SelectContent, 
  SelectItem, 
  SelectTrigger, 
  SelectValue 
} from "@/components/ui/select";
import { GradientButton } from "@/components/ui/gradient-button";

export default function Sports() {
  const [, navigate] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");

  interface StudentsPerSport {
    sportId: number;
    sportName: string;
    count: number;
  }

  // Fetch sports data
  const { data: sports = [], isLoading: sportsLoading } = useQuery<Sport[]>({
    queryKey: ["/api/sports"],
  });

  // Fetch students per sport data
  const { data: studentsPerSport = [], isLoading: studentsPerSportLoading } = useQuery<StudentsPerSport[]>({
    queryKey: ["/api/dashboard/students-per-sport"],
  });

  const handleViewSportDetails = (id: number) => {
    // Navigate to registration page with sport ID pre-selected
    navigate(`/registration?sportId=${id}`);
  };

  const getSportStudentCount = (sportId: number) => {
    const sport = studentsPerSport.find(
      (s) => s.sportId === sportId
    );
    return sport?.count || 0;
  };
  
  // Filter and search functionality
  const filteredSports = sports.filter((sport: Sport) => {
    const matchesSearch = sport.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          (sport.description && sport.description.toLowerCase().includes(searchQuery.toLowerCase()));
    const matchesCategory = filterCategory === "all" || 
                          (filterCategory === "popular" && getSportStudentCount(sport.id) > 0) ||
                          (filterCategory === "team" && sport.description?.toLowerCase().includes("team"));
    
    return matchesSearch && matchesCategory;
  });
  
  // Calculate total students and average fee
  const totalStudents = studentsPerSport.reduce((acc: number, curr) => acc + curr.count, 0);
  const averageFee = sports.length > 0
    ? (sports.reduce((acc: number, sport: Sport) => acc + (sport.monthlyFee || 0), 0) / sports.length).toFixed(2)
    : "0.00";

  if (sportsLoading || studentsPerSportLoading) {
    return (
      <MainLayout title="Sports" subtitle="Browse available sports and activities">
        <div className="flex justify-center items-center py-12">
          <p>Loading sports...</p>
        </div>
      </MainLayout>
    );
  }

  return (
    <MainLayout title="Sports" subtitle="Browse available sports and activities">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <Card className="bg-gradient-to-br from-purple-50 to-white border-purple-100">
          <CardContent className="pt-6">
            <div className="flex items-start">
              <div className="mr-4 bg-purple-100 p-3 rounded-lg">
                <Dumbbell className="h-6 w-6 text-purple-600" />
              </div>
              <div>
                <p className="text-sm text-purple-600 font-medium">Total Sports</p>
                <h3 className="text-2xl font-bold mt-1">{sports?.length || 0}</h3>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-pink-50 to-white border-pink-100">
          <CardContent className="pt-6">
            <div className="flex items-start">
              <div className="mr-4 bg-pink-100 p-3 rounded-lg">
                <Users className="h-6 w-6 text-pink-600" />
              </div>
              <div>
                <p className="text-sm text-pink-600 font-medium">Enrolled Students</p>
                <h3 className="text-2xl font-bold mt-1">{totalStudents}</h3>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-blue-50 to-white border-blue-100">
          <CardContent className="pt-6">
            <div className="flex items-start">
              <div className="mr-4 bg-blue-100 p-3 rounded-lg">
                <BarChart3 className="h-6 w-6 text-blue-600" />
              </div>
              <div>
                <p className="text-sm text-blue-600 font-medium">Average Fee</p>
                <h3 className="text-2xl font-bold mt-1">₹{averageFee}/month</h3>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
      
      {/* Search and filters */}
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-grow">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-400" />
          <Input 
            placeholder="Search sports..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        
        <div className="flex gap-4">
          <Select
            value={filterCategory}
            onValueChange={setFilterCategory}
          >
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Filter by category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="popular">Popular Sports</SelectItem>
              <SelectItem value="team">Team Sports</SelectItem>
            </SelectContent>
          </Select>
          
          <GradientButton 
            gradientFrom="from-purple-500" 
            gradientTo="to-pink-500"
            className="flex items-center"
          >
            <Trophy className="mr-2 h-4 w-4" />
            Popular Sports
          </GradientButton>
        </div>
      </div>
      
      {/* Sports grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filteredSports.map((sport) => (
          <SportCard
            key={sport.id}
            id={sport.id}
            name={sport.name}
            schedule={sport.scheduleDays && sport.scheduleTime ? `${sport.scheduleDays} • ${sport.scheduleTime}` : ''}
            imageUrl={sport.imageUrl || ''}
            studentCount={getSportStudentCount(sport.id)}
            monthlyFee={sport.monthlyFee}
            onViewDetails={handleViewSportDetails}
          />
        ))}
        
        {filteredSports?.length === 0 && (
          <div className="col-span-full py-12 text-center">
            <div className="mx-auto w-12 h-12 rounded-full bg-slate-100 flex items-center justify-center mb-3">
              <Dumbbell className="h-6 w-6 text-slate-400" />
            </div>
            <h3 className="text-lg font-medium">No sports found</h3>
            <p className="text-slate-500 mt-1">Try adjusting your search or filter criteria</p>
          </div>
        )}
      </div>
    </MainLayout>
  );
}

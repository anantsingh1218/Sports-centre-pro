import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useNavigate } from "react-router-dom";
import { 
  User, 
  DollarSign, 
  UserPlus, 
  Download,
  CloudSnow
} from "lucide-react";
import MainLayout from "@/components/layout/main-layout";
import StatsCard from "@/components/dashboard/stats-card";
import RegistrationTable, {type Registration } from "@/components/dashboard/registration-table";
import SportCard from "@/components/dashboard/sport-card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { Sport } from "../shared/schema";

export default function Dashboard() {
  const navigate = useNavigate();
  const [selectedMonth, setSelectedMonth] = useState<string>("All Months");
  const [selectedSport, setSelectedSport] = useState<string>("All Sports");

  interface DashboardStats {
    totalStudents: number;
    activeSports: number;
    monthlyRevenue: number;
    newRegistrations: number;
  }

  // Fetch dashboard stats
  const { data: stats = { totalStudents: 0, activeSports: 0, monthlyRevenue: 0, newRegistrations: 0 }, 
         isLoading: statsLoading } = useQuery<DashboardStats>({
    queryKey: ["/api/dashboard/stats"],
  });

  // Fetch sports
  const { data: sports = [], isLoading: sportsLoading } = useQuery<Sport[]>({
    queryKey: ["/api/sports"],
  });

  interface StudentsPerSport {
    sportId: number;
    sportName: string;
    count: number;
  }

  // Fetch students per sport
  const { data: studentsPerSport = [], isLoading: studentsPerSportLoading } = useQuery<StudentsPerSport[]>({
    queryKey: ["/api/dashboard/students-per-sport"],
  });

  // Fetch registrations with filters
  const registrationsUrl = (() => {
    const params = new URLSearchParams();
    if (selectedMonth !== "All Months") {
      params.append("month", selectedMonth);
    }
    if (selectedSport !== "All Sports") {
      const sportId = sports.find((s: Sport) => s.name === selectedSport)?.id;
      if (sportId) params.append("sportId", sportId.toString());
    }
    return `/api/registrations${params.toString() ? `?${params.toString()}` : ''}`;
  })();

  const { data: registrations = [], isLoading: registrationsLoading } = useQuery<Registration[]>({
    queryKey: [registrationsUrl],
  });

  const handleViewRegistration = (id: number) => {
    navigate(`/registrations/${id}`);
  };

  const handleEditRegistration = (id: number) => {
    navigate(`/registrations/${id}/edit`);
  };

  const handleViewSportDetails = (id: number) => {
    navigate(`/sports/${id}`);
  };

  const getSportStudentCount = (sportId: number) => {
    const sport = studentsPerSport?.find(
      (s: { sportId: number }) => s.sportId === sportId
    );
    return sport?.count || 0;
  };

return (
  <MainLayout
    title="Dashboard"
    subtitle="Overview of sports centre statistics and recent activities"
  >
    {/* Action buttons - Futuristic style */}
    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
      <div></div>
      <div className="mt-4 md:mt-0 flex space-x-4">
        <Button asChild className="flex items-center relative overflow-hidden bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-500 hover:via-indigo-500 hover:to-purple-500 shadow-lg hover:shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 transform hover:scale-105 border border-white/20">
          <Link to="/registration">
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/20 to-white/0 group-hover:translate-x-[100%]  duration-700"></div>
            <UserPlus className="mr-2 h-5 w-5 animate-pulse" />
            <span className="font-semibold tracking-wide">New Registration</span>
          </Link>
        </Button>
        <Button variant="outline" className="flex items-center bg-gradient-to-b from-slate-900 to-slate-800 hover:text-white text-white border-2 border-cyan-400/50 hover:shadow-cyan-400  hover:scale-105">
          <Download className="mr-2 h-5 w-5" />
          <span className="font-semibold tracking-wide">Export</span>
        </Button>
      </div>
    </div>

    {/* Stats cards - Futuristic glassmorphism */}
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-8">
      <div className="group relative transform transition-all duration-500 hover:-translate-y-2 hover:scale-105">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-400 to-purple-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-500"></div>
        <div className="relative bg-gradient-to-br from-white/90 to-primary-50/90 backdrop-blur-xl rounded-2xl border border-white/40 shadow-xl">
          <StatsCard
            title="Total Students"
            value={statsLoading ? "Loading..." : stats?.totalStudents || 0}
            icon={<User className="text-primary-600 h-6 w-6" />}
            iconBgClass="bg-gradient-to-br from-primary-200 to-primary-300 shadow-lg"
            iconClass="text-primary-600"
            changeType="increase"
            changeValue="12%"
            changeSuffix="from last month"
            gradientFrom="from-transparent"
            gradientTo="to-transparent"
          />
        </div>
      </div>
      <div className="group relative transform transition-all duration-500 hover:-translate-y-2 hover:scale-105">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-500"></div>
        <div className="relative bg-gradient-to-br from-white/90 to-blue-50/90 backdrop-blur-xl rounded-2xl border border-white/40 shadow-xl">
          <StatsCard
            title="Active Sports"
            value={statsLoading ? "Loading..." : stats?.activeSports || 0}
            icon={<CloudSnow className="text-blue-600 h-6 w-6" />}
            iconBgClass="bg-gradient-to-br from-blue-200 to-cyan-300 shadow-lg"
            iconClass="text-blue-600"
            changeType="increase"
            changeValue="2"
            changeSuffix="new this quarter"
            gradientFrom="from-transparent"
            gradientTo="to-transparent"
          />
        </div>
      </div>
      <div className="group relative transform transition-all duration-500 hover:-translate-y-2 hover:scale-105">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-400 to-green-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-500"></div>
        <div className="relative bg-gradient-to-br from-white/90 to-green-50/90 backdrop-blur-xl rounded-2xl border border-white/40 shadow-xl">
          <StatsCard
            title="Revenue (Monthly)"
            value={statsLoading ? "Loading..." : `₹${stats?.monthlyRevenue || 0}`}
            icon={<DollarSign className="text-green-600 h-6 w-6" />}
            iconBgClass="bg-gradient-to-br from-green-200 to-emerald-300 shadow-lg"
            iconClass="text-green-600"
            changeType="increase"
            changeValue="8.3%"
            changeSuffix="from last month"
            gradientFrom="from-transparent"
            gradientTo="to-transparent"
          />
        </div>
      </div>
      <div className="group relative transform transition-all duration-500 hover:-translate-y-2 hover:scale-105">
        <div className="absolute inset-0 bg-gradient-to-r from-amber-400 to-orange-500 rounded-2xl blur opacity-30 group-hover:opacity-60 transition-opacity duration-500"></div>
        <div className="relative bg-gradient-to-br from-white/90 to-amber-50/90 backdrop-blur-xl rounded-2xl border border-white/40 shadow-xl">
          <StatsCard
            title="New Registrations"
            value={statsLoading ? "Loading..." : stats?.newRegistrations || 0}
            icon={<UserPlus className="text-amber-600 h-6 w-6" />}
            iconBgClass="bg-gradient-to-br from-amber-200 to-orange-300 shadow-lg"
            iconClass="text-amber-600"
            changeType="decrease"
            changeValue="4%"
            changeSuffix="from last month"
            gradientFrom="from-transparent"
            gradientTo="to-transparent"
          />
        </div>
      </div>
    </div>

    {/* Registration Overview - Futuristic card with glow */}
    <div className="mb-8 relative group">
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-blue-500/20 to-purple-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
      <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl shadow-2xl border border-cyan-400/30 p-6 backdrop-blur-xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent flex items-center gap-2">
              <div className="h-8 w-1 bg-gradient-to-b from-cyan-400 to-purple-500 rounded-full"></div>
              Registration Overview
            </h2>
          </div>
          <div className="flex items-center space-x-3 mt-4 md:mt-0">
            <Select 
              onValueChange={(value: string) => setSelectedMonth(value)}
              defaultValue="All Months"
            >
              <SelectTrigger className="w-[130px] bg-slate-800/50 border-slate-600/50 text-slate-200 hover:border-cyan-400/50 hover:bg-slate-700/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 backdrop-blur-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-700">
                <SelectItem value="All Months">All Months</SelectItem>
                <SelectItem value="January">January</SelectItem>
                <SelectItem value="February">February</SelectItem>
                <SelectItem value="March">March</SelectItem>
                <SelectItem value="April">April</SelectItem>
                <SelectItem value="May">May</SelectItem>
                <SelectItem value="June">June</SelectItem>
                <SelectItem value="July">July</SelectItem>
                <SelectItem value="August">August</SelectItem>
                <SelectItem value="September">September</SelectItem>
                <SelectItem value="October">October</SelectItem>
                <SelectItem value="November">November</SelectItem>
                <SelectItem value="December">December</SelectItem>
              </SelectContent>
            </Select>
            <Select 
              onValueChange={(value: string) => setSelectedSport(value)}
              defaultValue="All Sports"
            >
              <SelectTrigger className="w-[140px] bg-slate-800/50 border-slate-600/50 text-slate-200 hover:border-cyan-400/50 hover:bg-slate-700/50 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/20 backdrop-blur-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-slate-800 border-slate-700">
                <SelectItem value="All Sports">All Sports</SelectItem>
                {!sportsLoading && sports?.map((sport: Sport) => (
                  <SelectItem key={sport.id} value={sport.name}>
                    {sport.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {registrationsLoading ? (
          <div className="flex justify-center items-center p-12">
            <div className="relative">
              <div className="h-16 w-16 border-4 border-cyan-400/30 border-t-cyan-400 rounded-full animate-spin"></div>
              <p className="text-cyan-400 mt-4 text-sm font-medium">Loading registrations...</p>
            </div>
          </div>
        ) : (
          <div className="bg-slate-800/30 rounded-xl p-4 border border-slate-700/50">
            <RegistrationTable
              registrations={registrations || []}
              onView={handleViewRegistration}
              onEdit={handleEditRegistration}
            />
          </div>
        )}
      </div>
    </div>

    {/* Sport Categories - Futuristic grid */}
    <div className="mb-8">
      <div className="mb-8 flex items-center gap-4">
        <div className="h-12 w-1.5 bg-gradient-to-b from-cyan-400 via-blue-500 to-purple-600 rounded-full shadow-lg shadow-cyan-500/50"></div>
        <div>
          <h2 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">Sport Categories</h2>
          <p className="text-sm text-slate-400 mt-1 flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 bg-cyan-400 rounded-full animate-pulse"></span>
            Current sports offered with registration statistics
          </p>
        </div>
      </div>

      {sportsLoading || studentsPerSportLoading ? (
        <div className="flex justify-center items-center p-16">
          <div className="relative">
            <div className="h-20 w-20 border-4 border-purple-400/30 border-t-purple-400 rounded-full animate-spin"></div>
            <div className="absolute inset-0 h-20 w-20 border-4 border-cyan-400/30 border-b-cyan-400 rounded-full animate-spin" style={{animationDirection: 'reverse', animationDuration: '1.5s'}}></div>
            <p className="text-cyan-400 mt-6 text-sm font-medium">Loading sports...</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {sports?.map((sport: Sport) => (
            <div key={sport.id} className="group relative transform transition-all duration-500 hover:-translate-y-3 hover:scale-105">
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-600 rounded-2xl blur-lg opacity-0 group-hover:opacity-50 transition-opacity duration-500"></div>
              <div className="relative bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl border border-cyan-400/30 overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-cyan-500/30 transition-all duration-500">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-cyan-500/10 to-purple-500/10 rounded-full blur-2xl"></div>
                <SportCard
                  id={sport.id}
                  name={sport.name}
                  schedule={`${sport.scheduleDays ? sport.scheduleDays : ''} • ${sport.scheduleTime ? sport.scheduleTime : ''}`}
                  imageUrl={sport.imageUrl || ''}
                  studentCount={getSportStudentCount(sport.id)}
                  monthlyFee={sport.monthlyFee}
                  onViewDetails={handleViewSportDetails}
                />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  </MainLayout>
);
}

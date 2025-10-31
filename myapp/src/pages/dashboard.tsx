import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link, useLocation } from "wouter";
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
  const [, navigate] = useLocation();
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
  const { data: registrations = [], isLoading: registrationsLoading } = useQuery<Registration[]>({
    queryKey: [
      "/api/registrations",
      selectedMonth !== "All Months" ? selectedMonth : undefined,
      selectedSport !== "All Sports" ? 
        sports.find((s: Sport) => s.name === selectedSport)?.id : undefined
    ],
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
      {/* Action buttons */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
        <div></div>
        <div className="mt-4 md:mt-0 flex space-x-3">
          <Button asChild className="flex items-center">
            <Link href="/registration">
              <UserPlus className="mr-2 h-4 w-4" />
              New Registration
            </Link>
          </Button>
          <Button variant="outline" className="flex items-center">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-8">
        <StatsCard
          title="Total Students"
          value={statsLoading ? "Loading..." : stats?.totalStudents || 0}
          icon={<User className="text-primary-700 h-5 w-5" />}
          iconBgClass="bg-primary-100"
          iconClass="text-primary-700"
          changeType="increase"
          changeValue="12%"
          changeSuffix="from last month"
          gradientFrom="from-primary-50"
          gradientTo="to-white"
        />
        <StatsCard
          title="Active Sports"
          value={statsLoading ? "Loading..." : stats?.activeSports || 0}
          icon={<CloudSnow className="text-blue-700 h-5 w-5" />}
          iconBgClass="bg-blue-100"
          iconClass="text-blue-700"
          changeType="increase"
          changeValue="2"
          changeSuffix="new this quarter"
          gradientFrom="from-blue-50"
          gradientTo="to-white"
        />
        <StatsCard
          title="Revenue (Monthly)"
          value={statsLoading ? "Loading..." : `₹${stats?.monthlyRevenue || 0}`}
          icon={<DollarSign className="text-green-700 h-5 w-5" />}
          iconBgClass="bg-green-100"
          iconClass="text-green-700"
          changeType="increase"
          changeValue="8.3%"
          changeSuffix="from last month"
          gradientFrom="from-green-50"
          gradientTo="to-white"
        />
        <StatsCard
          title="New Registrations"
          value={statsLoading ? "Loading..." : stats?.newRegistrations || 0}
          icon={<UserPlus className="text-amber-700 h-5 w-5" />}
          iconBgClass="bg-amber-100"
          iconClass="text-amber-700"
          changeType="decrease"
          changeValue="4%"
          changeSuffix="from last month"
          gradientFrom="from-amber-50"
          gradientTo="to-white"
        />
      </div>

      {/* Registration Overview */}
      <div className="mb-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-slate-900">Registration Overview</h2>
          <div className="flex items-center space-x-2 mt-2 md:mt-0">
            <Select 
              onValueChange={(value: string) => setSelectedMonth(value)}
              defaultValue="All Months"
            >
              <SelectTrigger className="w-[130px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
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
              <SelectTrigger className="w-[140px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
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
          <div className="flex justify-center items-center p-8">
            <p>Loading registrations...</p>
          </div>
        ) : (
          <RegistrationTable
            registrations={registrations || []}
            onView={handleViewRegistration}
            onEdit={handleEditRegistration}
          />
        )}
      </div>

      {/* Sport Categories */}
      <div className="mb-8">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-slate-900">Sport Categories</h2>
          <p className="text-sm text-slate-500">Current sports offered with registration statistics</p>
        </div>

        {sportsLoading || studentsPerSportLoading ? (
          <div className="flex justify-center items-center p-8">
            <p>Loading sports...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {sports?.map((sport: Sport) => (
              <SportCard
                key={sport.id}
                id={sport.id}
                name={sport.name}
                schedule={`${sport.scheduleDays ? sport.scheduleDays : ''} • ${sport.scheduleTime ? sport.scheduleTime : ''}`}
                imageUrl={sport.imageUrl || ''}
                studentCount={getSportStudentCount(sport.id)}
                monthlyFee={sport.monthlyFee}
                onViewDetails={handleViewSportDetails}
              />
            ))}
          </div>
        )}
      </div>
    </MainLayout>
  );
}

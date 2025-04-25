import React from "react";
import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import MainLayout from "@/components/layout/main-layout";
import SportCard from "@/components/dashboard/sport-card";
import { Sport } from "@shared/schema";

export default function Sports() {
  const [, navigate] = useLocation();

  // Fetch sports data
  const { data: sports, isLoading: sportsLoading } = useQuery({
    queryKey: ["/api/sports"],
  });

  // Fetch students per sport data
  const { data: studentsPerSport, isLoading: studentsPerSportLoading } = useQuery({
    queryKey: ["/api/dashboard/students-per-sport"],
  });

  const handleViewSportDetails = (id: number) => {
    navigate(`/sports/${id}`);
  };

  const getSportStudentCount = (sportId: number) => {
    const sport = studentsPerSport?.find(
      (s: { sportId: number }) => s.sportId === sportId
    );
    return sport?.count || 0;
  };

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
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {sports?.map((sport: Sport & { scheduleDays?: string, scheduleTime?: string }) => (
          <SportCard
            key={sport.id}
            id={sport.id}
            name={sport.name}
            schedule={`${sport.scheduleDays || ''} • ${sport.scheduleTime || ''}`}
            imageUrl={sport.imageUrl || ''}
            studentCount={getSportStudentCount(sport.id)}
            monthlyFee={sport.monthlyFee}
            onViewDetails={handleViewSportDetails}
          />
        ))}
      </div>
    </MainLayout>
  );
}

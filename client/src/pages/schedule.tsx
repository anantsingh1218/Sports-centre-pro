import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { format, parseISO, startOfWeek, addDays } from "date-fns";
import { Sport } from "@shared/schema";
import MainLayout from "@/components/layout/main-layout";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Calendar as CalendarIcon, Clock, MapPin, Users } from "lucide-react";

export default function Schedule() {
  const [selectedDay, setSelectedDay] = useState<string>("all");
  
  // Fetch sports data
  const { data: sports = [], isLoading } = useQuery<Sport[]>({
    queryKey: ["/api/sports"],
  });

  // Get days of the week
  const today = new Date();
  const startOfCurrentWeek = startOfWeek(today, { weekStartsOn: 1 }); // Start from Monday
  const daysOfWeek = Array.from({ length: 7 }, (_, i) => {
    const day = addDays(startOfCurrentWeek, i);
    return {
      date: day,
      dayName: format(day, "EEEE"),
      dayShort: format(day, "EEE"),
      isToday: format(day, "yyyy-MM-dd") === format(today, "yyyy-MM-dd"),
    };
  });

  // Filter sports by selected day if needed
  const filteredSports = selectedDay === "all" 
    ? sports 
    : sports.filter((sport: any) => {
        const scheduleDays = sport.scheduleDays?.toLowerCase() || "";
        return scheduleDays.includes(selectedDay.toLowerCase());
      });

  // Time slots for visualization
  const timeSlots = [
    "06:00 AM", "07:00 AM", "08:00 AM", "09:00 AM", "10:00 AM", "11:00 AM", 
    "12:00 PM", "01:00 PM", "02:00 PM", "03:00 PM", "04:00 PM", "05:00 PM",
    "06:00 PM", "07:00 PM", "08:00 PM", "09:00 PM"
  ];

  // Get appropriate image URL for a sport
  const getSportImage = (sport: string): string => {
    const sportImageMap: Record<string, string> = {
      "Soccer": "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      "Basketball": "https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      "Swimming": "https://images.unsplash.com/photo-1560090995-01632a28895b?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      "Tennis": "https://images.unsplash.com/photo-1595435934877-5f7a22dc7d6f?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      "Volleyball": "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      "Yoga": "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      "Athletics": "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      "Gymnastics": "https://images.unsplash.com/photo-1566241440091-ec10de8db2e1?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200"
    };
    
    return sportImageMap[sport] || "https://images.unsplash.com/photo-1517649763962-0c623066013b?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200";
  };

  return (
    <MainLayout title="Class Schedule" subtitle="View and search for sports classes by day and time">
      <div className="mb-6">
        <Tabs defaultValue="calendar" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="calendar">Calendar View</TabsTrigger>
            <TabsTrigger value="list">List View</TabsTrigger>
          </TabsList>
          
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
            <div className="mb-4 sm:mb-0">
              <Select 
                defaultValue="all" 
                onValueChange={setSelectedDay}
                value={selectedDay}
              >
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filter by day" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Days</SelectItem>
                  <SelectItem value="monday">Monday</SelectItem>
                  <SelectItem value="tuesday">Tuesday</SelectItem>
                  <SelectItem value="wednesday">Wednesday</SelectItem>
                  <SelectItem value="thursday">Thursday</SelectItem>
                  <SelectItem value="friday">Friday</SelectItem>
                  <SelectItem value="saturday">Saturday</SelectItem>
                  <SelectItem value="sunday">Sunday</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          
          <TabsContent value="calendar" className="mt-0">
            <Card>
              <CardContent className="p-6">
                {/* Days of week header */}
                <div className="grid grid-cols-7 gap-1 mb-4">
                  {daysOfWeek.map((day) => (
                    <div
                      key={day.dayName}
                      className={`p-2 text-center ${
                        day.isToday ? "bg-primary-100 text-primary-900 rounded-md" : ""
                      }`}
                    >
                      <div className="font-semibold">{day.dayShort}</div>
                      <div className="text-xs text-slate-500">{format(day.date, "MMM d")}</div>
                    </div>
                  ))}
                </div>
                
                {/* Weekly calendar grid */}
                <div className="bg-gradient-to-b from-white to-slate-50 rounded-md border border-slate-200">
                  <div className="grid grid-cols-7 gap-1">
                    {daysOfWeek.map((day) => (
                      <div key={day.dayName} className="min-h-[200px] p-2 relative">
                        {filteredSports
                          .filter((sport: any) => {
                            if (selectedDay !== "all" && selectedDay !== day.dayName.toLowerCase()) {
                              return false;
                            }
                            const scheduleDays = sport.scheduleDays?.toLowerCase() || "";
                            return scheduleDays.includes(day.dayName.toLowerCase());
                          })
                          .map((sport: any) => (
                            <div
                              key={`${day.dayName}-${sport.id}`}
                              className="mb-2 p-2 text-xs rounded-md bg-gradient-to-r from-primary-100 to-primary-50 border border-primary-200 cursor-pointer hover:from-primary-200 hover:to-primary-100 transition-colors"
                            >
                              <div className="font-semibold text-primary-900">{sport.name}</div>
                              <div className="text-slate-500">{sport.scheduleTime}</div>
                            </div>
                          ))}
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="list" className="mt-0">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {isLoading ? (
                <p>Loading schedule...</p>
              ) : filteredSports.length === 0 ? (
                <p>No classes found for the selected filter.</p>
              ) : (
                filteredSports.map((sport: any) => (
                  <Card key={sport.id} className="overflow-hidden">
                    <div className="aspect-video relative">
                      <img 
                        src={sport.imageUrl || getSportImage(sport.name)}
                        alt={sport.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-2 right-2">
                        <Badge variant="secondary" className="bg-white/90 text-primary-900">
                          {sport.monthlyFee ? `$${sport.monthlyFee}/month` : "Free"}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-slate-900">{sport.name}</h3>
                      
                      <div className="mt-4 space-y-2 text-sm">
                        <div className="flex items-center text-slate-600">
                          <CalendarIcon className="h-4 w-4 mr-2 text-primary-500" />
                          {sport.scheduleDays || "Flexible Schedule"}
                        </div>
                        <div className="flex items-center text-slate-600">
                          <Clock className="h-4 w-4 mr-2 text-primary-500" />
                          {sport.scheduleTime || "Various Times"}
                        </div>
                        <div className="flex items-center text-slate-600">
                          <MapPin className="h-4 w-4 mr-2 text-primary-500" />
                          Main Sports Center
                        </div>
                        <div className="flex items-center text-slate-600">
                          <Users className="h-4 w-4 mr-2 text-primary-500" />
                          All levels welcome
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}
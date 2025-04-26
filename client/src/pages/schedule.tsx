import React, { useState } from "react";
import { format, addDays, startOfWeek, isSameDay } from "date-fns";
import { useQuery } from "@tanstack/react-query";
import MainLayout from "@/components/layout/main-layout";
import { Calendar } from "@/components/ui/calendar";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { GradientButton } from "@/components/ui/gradient-button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { 
  ChevronLeft, 
  ChevronRight, 
  Clock, 
  Plus, 
  Calendar as CalendarIcon, 
  Users, 
  MoreVertical, 
  Search,
  Printer,
  Download
} from "lucide-react";
import { Sport } from "@shared/schema.ts";
import { cn } from "@/lib/utils";

// Define types for schedule data
interface ScheduleEvent {
  id: number;
  sportId: number;
  sportName: string;
  sportColor: string;
  date: Date;
  startTime: string;
  endTime: string;
  location: string;
  instructorName: string;
  maxCapacity: number;
  enrolledCount: number;
}

// Mock weekly schedule
const mockWeeklySchedule: ScheduleEvent[] = [
  {
    id: 1,
    sportId: 8,
    sportName: "Athletics",
    sportColor: "primary",
    date: new Date(2025, 3, 26), // April 26, 2025
    startTime: "09:00",
    endTime: "10:30",
    location: "Main Track",
    instructorName: "Coach Alex",
    maxCapacity: 20,
    enrolledCount: 12
  },
  {
    id: 2,
    sportId: 1,
    sportName: "Swimming",
    sportColor: "blue",
    date: new Date(2025, 3, 26), // April 26, 2025
    startTime: "11:00",
    endTime: "12:30",
    location: "Olympic Pool",
    instructorName: "Coach Emma",
    maxCapacity: 15,
    enrolledCount: 10
  },
  {
    id: 3,
    sportId: 2,
    sportName: "Basketball",
    sportColor: "orange",
    date: new Date(2025, 3, 27), // April 27, 2025
    startTime: "14:00",
    endTime: "15:30",
    location: "Court 1",
    instructorName: "Coach Mike",
    maxCapacity: 12,
    enrolledCount: 8
  },
  {
    id: 4,
    sportId: 3,
    sportName: "Tennis",
    sportColor: "green",
    date: new Date(2025, 3, 28), // April 28, 2025
    startTime: "10:00",
    endTime: "11:30",
    location: "Tennis Court 2",
    instructorName: "Coach Sarah",
    maxCapacity: 8,
    enrolledCount: 4
  },
  {
    id: 5,
    sportId: 4,
    sportName: "Volleyball",
    sportColor: "yellow",
    date: new Date(2025, 3, 28), // April 28, 2025
    startTime: "16:00",
    endTime: "17:30",
    location: "Indoor Court",
    instructorName: "Coach Ryan",
    maxCapacity: 12,
    enrolledCount: 10
  },
  {
    id: 6,
    sportId: 5,
    sportName: "Soccer",
    sportColor: "blue",
    date: new Date(2025, 3, 29), // April 29, 2025
    startTime: "15:00",
    endTime: "16:30",
    location: "Field 1",
    instructorName: "Coach Maria",
    maxCapacity: 18,
    enrolledCount: 16
  },
  {
    id: 7,
    sportId: 6,
    sportName: "Yoga",
    sportColor: "purple",
    date: new Date(2025, 3, 30), // April 30, 2025
    startTime: "08:00",
    endTime: "09:00",
    location: "Studio 3",
    instructorName: "Instructor Lisa",
    maxCapacity: 15,
    enrolledCount: 12
  },
  {
    id: 8,
    sportId: 7,
    sportName: "Gymnastics",
    sportColor: "pink",
    date: new Date(2025, 3, 30), // April 30, 2025
    startTime: "13:00",
    endTime: "14:30",
    location: "Gymnastics Hall",
    instructorName: "Coach Tim",
    maxCapacity: 10,
    enrolledCount: 8
  }
];

export default function Schedule() {
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  const [selectedView, setSelectedView] = useState<string>("week");
  const [selectedSport, setSelectedSport] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  
  // Fetch sports for filter
  const { data: sports = [], isLoading: sportsLoading } = useQuery<Sport[]>({
    queryKey: ["/api/sports"],
  });
  
  // Get the start of the week for the selected date
  const startOfCurrentWeek = startOfWeek(selectedDate, { weekStartsOn: 1 });
  
  // Generate week days (Monday to Sunday)
  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(startOfCurrentWeek, i));
  
  // Filter events for the selected date or week
  const filteredEvents = mockWeeklySchedule.filter(event => {
    const matchesSport = selectedSport === "all" || event.sportName.toLowerCase() === selectedSport.toLowerCase();
    const matchesSearch = event.sportName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          event.instructorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          event.location.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (selectedView === "day") {
      return matchesSport && matchesSearch && isSameDay(event.date, selectedDate);
    } else { // week view
      return matchesSport && matchesSearch;
    }
  });
  
  // Get the color class based on sport color
  const getSportColorClass = (sportColor: string) => {
    const colorMap: Record<string, { bg: string, text: string, border: string }> = {
      primary: { bg: "bg-primary-100", text: "text-primary-700", border: "border-primary-200" },
      blue: { bg: "bg-blue-100", text: "text-blue-700", border: "border-blue-200" },
      green: { bg: "bg-green-100", text: "text-green-700", border: "border-green-200" },
      orange: { bg: "bg-orange-100", text: "text-orange-700", border: "border-orange-200" },
      yellow: { bg: "bg-amber-100", text: "text-amber-700", border: "border-amber-200" },
      purple: { bg: "bg-purple-100", text: "text-purple-700", border: "border-purple-200" },
      pink: { bg: "bg-pink-100", text: "text-pink-700", border: "border-pink-200" },
    };
    
    return colorMap[sportColor] || colorMap.primary;
  };
  
  // Navigation functions
  const goToPrevious = () => {
    if (selectedView === "day") {
      setSelectedDate(addDays(selectedDate, -1));
    } else {
      setSelectedDate(addDays(selectedDate, -7));
    }
  };
  
  const goToNext = () => {
    if (selectedView === "day") {
      setSelectedDate(addDays(selectedDate, 1));
    } else {
      setSelectedDate(addDays(selectedDate, 7));
    }
  };
  
  const goToToday = () => {
    setSelectedDate(new Date());
  };
  
  return (
    <MainLayout title="Schedule" subtitle="Manage and view class schedules">
      <div className="mb-6">
        <Tabs defaultValue="schedule" className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="schedule">Schedule</TabsTrigger>
            <TabsTrigger value="instructors">Instructors</TabsTrigger>
            <TabsTrigger value="rooms">Rooms & Facilities</TabsTrigger>
          </TabsList>
          
          <TabsContent value="schedule" className="space-y-6">
            {/* Controls */}
            <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0">
              <div className="flex items-center space-x-4">
                <Button variant="outline" onClick={goToPrevious}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
                <div className="font-medium">
                  {selectedView === "day" ? (
                    format(selectedDate, "MMMM d, yyyy")
                  ) : (
                    <>
                      {format(weekDays[0], "MMM d")} - {format(weekDays[6], "MMM d, yyyy")}
                    </>
                  )}
                </div>
                <Button variant="outline" onClick={goToNext}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
                <Button variant="ghost" onClick={goToToday}>
                  Today
                </Button>
              </div>
              
              <div className="flex items-center space-x-2">
                <Select 
                  value={selectedView} 
                  onValueChange={setSelectedView}
                >
                  <SelectTrigger className="w-[120px]">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="day">Day View</SelectItem>
                    <SelectItem value="week">Week View</SelectItem>
                  </SelectContent>
                </Select>
                
                <Select 
                  value={selectedSport} 
                  onValueChange={setSelectedSport}
                >
                  <SelectTrigger className="w-[150px]">
                    <SelectValue placeholder="All Sports" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Sports</SelectItem>
                    {sports.map((sport) => (
                      <SelectItem key={sport.id} value={sport.name.toLowerCase()}>
                        {sport.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                <div className="relative w-full md:w-auto">
                  <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search..."
                    className="pl-8 w-[200px]"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>
              
              <div className="flex items-center space-x-2">
                <GradientButton 
                  gradientFrom="from-primary-500"
                  gradientTo="to-primary-700"
                  className="px-2 sm:px-4"
                >
                  <Plus className="h-4 w-4 mr-0 sm:mr-2" />
                  <span className="hidden sm:inline">Add Class</span>
                </GradientButton>
                
                <Button variant="outline">
                  <Printer className="h-4 w-4 mr-2" />
                  <span className="hidden md:inline">Print</span>
                </Button>
                
                <Button variant="outline">
                  <Download className="h-4 w-4 mr-2" />
                  <span className="hidden md:inline">Export</span>
                </Button>
              </div>
            </div>
            
            {/* Calendar */}
            <div className="hidden md:block">
              <Card className="overflow-hidden border-slate-200">
                {selectedView === "week" ? (
                  <div className="grid grid-cols-7 border-b border-slate-200">
                    {weekDays.map((day, index) => (
                      <div 
                        key={index}
                        className={cn(
                          "py-2 px-3 text-center border-r border-slate-200 last:border-r-0",
                          isSameDay(day, new Date()) ? "bg-primary-50" : ""
                        )}
                      >
                        <div className="text-sm font-medium">{format(day, "EEE")}</div>
                        <div 
                          className={cn(
                            "mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full text-sm",
                            isSameDay(day, new Date()) ? "bg-primary-500 text-white" : ""
                          )}
                        >
                          {format(day, "d")}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : null}
                
                <CardContent className="p-0">
                  {selectedView === "day" ? (
                    <div className="divide-y divide-slate-200">
                      {filteredEvents.length > 0 ? (
                        filteredEvents.map((event) => (
                          <div key={event.id} className="p-4 hover:bg-slate-50">
                            <div className="flex items-start justify-between">
                              <div className="flex items-start space-x-4">
                                <div className={cn(
                                  "mt-1 w-2 h-14 rounded-full",
                                  `bg-${event.sportColor}-500`,
                                  event.sportColor === "primary" ? "bg-primary-500" : ""
                                )} />
                                <div>
                                  <h3 className="font-medium">{event.sportName}</h3>
                                  <div className="flex items-center mt-1 text-sm text-slate-500">
                                    <Clock className="h-3.5 w-3.5 mr-1" />
                                    {event.startTime} - {event.endTime}
                                  </div>
                                  <div className="flex items-center mt-1">
                                    <Badge variant="outline" className={cn(
                                      getSportColorClass(event.sportColor).bg,
                                      getSportColorClass(event.sportColor).text,
                                      getSportColorClass(event.sportColor).border
                                    )}>
                                      {event.location}
                                    </Badge>
                                    <Badge variant="outline" className="ml-2 bg-slate-50">
                                      {event.instructorName}
                                    </Badge>
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center">
                                <div className="text-sm mr-4">
                                  <div className="flex items-center text-slate-500">
                                    <Users className="h-3.5 w-3.5 mr-1" />
                                    <span>{event.enrolledCount}/{event.maxCapacity}</span>
                                  </div>
                                </div>
                                <Button variant="ghost" size="icon" className="h-8 w-8">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </div>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="py-16 text-center">
                          <CalendarIcon className="mx-auto h-12 w-12 text-slate-300" />
                          <h3 className="mt-2 text-lg font-medium">No classes scheduled</h3>
                          <p className="mt-1 text-slate-500">There are no classes scheduled for this day.</p>
                          <Button variant="outline" className="mt-6">
                            <Plus className="mr-2 h-4 w-4" />
                            Add New Class
                          </Button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="grid grid-cols-7 auto-rows-[minmax(120px,1fr)]">
                      {weekDays.map((day, dayIndex) => (
                        <div 
                          key={dayIndex}
                          className={cn(
                            "border-r border-b border-slate-200 p-2 last:border-r-0",
                            isSameDay(day, new Date()) ? "bg-primary-50" : ""
                          )}
                        >
                          {mockWeeklySchedule
                            .filter(event => 
                              isSameDay(event.date, day) &&
                              (selectedSport === "all" || event.sportName.toLowerCase() === selectedSport.toLowerCase()) &&
                              (event.sportName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                               event.instructorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
                               event.location.toLowerCase().includes(searchQuery.toLowerCase()))
                            )
                            .map((event) => (
                              <div 
                                key={event.id}
                                className={cn(
                                  "mb-2 p-2 rounded-md text-xs cursor-pointer transition-shadow hover:shadow-md",
                                  getSportColorClass(event.sportColor).bg,
                                  getSportColorClass(event.sportColor).text,
                                  getSportColorClass(event.sportColor).border,
                                  "border"
                                )}
                              >
                                <div className="font-medium">{event.sportName}</div>
                                <div className="mt-1">{event.startTime} - {event.endTime}</div>
                                <div className="mt-1 flex items-center justify-between">
                                  <span>{event.location}</span>
                                  <span className="flex items-center">
                                    <Users className="h-3 w-3 mr-1" />
                                    {event.enrolledCount}/{event.maxCapacity}
                                  </span>
                                </div>
                              </div>
                            ))
                          }
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
            
            {/* Mobile view */}
            <div className="block md:hidden">
              <div className="space-y-4">
                <div className="grid grid-cols-7 gap-1">
                  {weekDays.map((day, index) => (
                    <div 
                      key={index}
                      className={cn(
                        "flex flex-col items-center py-2",
                        isSameDay(day, selectedDate) ? "bg-primary-100 rounded-md" : ""
                      )}
                      onClick={() => {
                        setSelectedDate(day);
                        setSelectedView("day");
                      }}
                    >
                      <div className="text-xs font-medium">{format(day, "EEE")}</div>
                      <div 
                        className={cn(
                          "mt-1 flex h-6 w-6 items-center justify-center rounded-full text-xs",
                          isSameDay(day, new Date()) ? "bg-primary-500 text-white" : ""
                        )}
                      >
                        {format(day, "d")}
                      </div>
                    </div>
                  ))}
                </div>
                
                <div className="divide-y divide-slate-200 rounded-md border border-slate-200">
                  {filteredEvents.length > 0 ? (
                    filteredEvents.map((event) => (
                      <div key={event.id} className="p-3 hover:bg-slate-50">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center">
                              <div className={cn(
                                "w-2 h-10 rounded-full mr-3",
                                `bg-${event.sportColor}-500`,
                                event.sportColor === "primary" ? "bg-primary-500" : ""
                              )} />
                              <div>
                                <h3 className="font-medium">{event.sportName}</h3>
                                <div className="flex items-center text-xs text-slate-500 mt-0.5">
                                  <Clock className="h-3 w-3 mr-1" />
                                  {event.startTime} - {event.endTime}
                                  <Separator className="h-3 mx-2" orientation="vertical" />
                                  <span>{format(event.date, "MMM d")}</span>
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center mt-2 ml-5">
                              <Badge variant="outline" className={cn(
                                "text-xs",
                                getSportColorClass(event.sportColor).bg,
                                getSportColorClass(event.sportColor).text,
                                getSportColorClass(event.sportColor).border
                              )}>
                                {event.location}
                              </Badge>
                              <div className="text-xs ml-auto flex items-center text-slate-500">
                                <Users className="h-3 w-3 mr-1" />
                                <span>{event.enrolledCount}/{event.maxCapacity}</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))
                  ) : (
                    <div className="py-12 text-center px-4">
                      <CalendarIcon className="mx-auto h-10 w-10 text-slate-300" />
                      <h3 className="mt-2 text-md font-medium">No classes scheduled</h3>
                      <p className="mt-1 text-sm text-slate-500">There are no classes scheduled for this day.</p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </TabsContent>
          
          <TabsContent value="instructors">
            <Card>
              <CardHeader>
                <CardTitle>Instructors Schedule</CardTitle>
                <CardDescription>
                  View and manage instructor assignments
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="py-8 text-center">
                  <h3 className="text-lg font-medium">Coming Soon</h3>
                  <p className="text-slate-500 mt-1">
                    Detailed instructor scheduling is under development.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
          
          <TabsContent value="rooms">
            <Card>
              <CardHeader>
                <CardTitle>Facilities & Equipment</CardTitle>
                <CardDescription>
                  Manage your sports center facilities and equipment
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="py-8 text-center">
                  <h3 className="text-lg font-medium">Coming Soon</h3>
                  <p className="text-slate-500 mt-1">
                    Detailed room and equipment management is under development.
                  </p>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </MainLayout>
  );
}
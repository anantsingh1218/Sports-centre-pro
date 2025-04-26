import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GradientButton } from "@/components/ui/gradient-button";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { cn } from "@/lib/utils";
import { 
  Dumbbell,
  Trophy,
  Shirt,
  Timer,
  Flame,
  Star,
  Users,
  Waves,
  Award,
  Bookmark,
  BookOpen,
  Droplets,
  BarChart,
  MoveHorizontal
} from "lucide-react";

interface SportCardProps {
  id: number;
  name: string;
  schedule: string;
  imageUrl: string;
  studentCount: number;
  monthlyFee: number;
  onViewDetails: (id: number) => void;
}

// Map sport names to default images, gradients, and icons
const getSportDefaults = (sportName: string) => {
  const defaults: Record<string, { 
    imageUrl: string, 
    gradientFrom: string, 
    gradientTo: string,
    icon: React.ReactNode,
    difficulty: "beginner" | "intermediate" | "advanced",
    tags: string[]
  }> = {
    "Soccer": {
      imageUrl: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      gradientFrom: "from-blue-400",
      gradientTo: "to-blue-600",
      icon: <Shirt className="h-5 w-5" />,
      difficulty: "intermediate",
      tags: ["team", "outdoor", "ball"]
    },
    "Basketball": {
      imageUrl: "https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      gradientFrom: "from-orange-400",
      gradientTo: "to-red-600",
      icon: <Trophy className="h-5 w-5" />,
      difficulty: "intermediate",
      tags: ["team", "indoor", "ball"]
    },
    "Swimming": {
      imageUrl: "https://images.unsplash.com/photo-1560090995-01632a28895b?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      gradientFrom: "from-cyan-400",
      gradientTo: "to-blue-600",
      icon: <Droplets className="h-5 w-5" />,
      difficulty: "beginner",
      tags: ["water", "individual", "endurance"]
    },
    "Tennis": {
      imageUrl: "https://images.unsplash.com/photo-1595435934877-5f7a22dc7d6f?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      gradientFrom: "from-green-400",
      gradientTo: "to-green-600",
      icon: <BookOpen className="h-5 w-5" />,
      difficulty: "intermediate",
      tags: ["racquet", "individual", "outdoor"]
    },
    "Volleyball": {
      imageUrl: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      gradientFrom: "from-yellow-400",
      gradientTo: "to-yellow-600",
      icon: <Users className="h-5 w-5" />,
      difficulty: "intermediate",
      tags: ["team", "indoor", "ball"]
    },
    "Yoga": {
      imageUrl: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      gradientFrom: "from-purple-400",
      gradientTo: "to-purple-600",
      icon: <Waves className="h-5 w-5" />,
      difficulty: "beginner",
      tags: ["flexibility", "individual", "mindfulness"]
    },
    "Athletics": {
      imageUrl: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      gradientFrom: "from-primary-400",
      gradientTo: "to-primary-600",
      icon: <Timer className="h-5 w-5" />,
      difficulty: "advanced",
      tags: ["track", "individual", "speed"]
    },
    "Gymnastics": {
      imageUrl: "https://images.unsplash.com/photo-1566241440091-ec10de8db2e1?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      gradientFrom: "from-pink-400",
      gradientTo: "to-pink-600",
      icon: <Flame className="h-5 w-5" />,
      difficulty: "advanced", 
      tags: ["flexibility", "individual", "strength"]
    }
  };
  
  return defaults[sportName] || {
    imageUrl: "https://images.unsplash.com/photo-1517649763962-0c623066013b?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
    gradientFrom: "from-slate-400",
    gradientTo: "to-slate-600",
    icon: <Dumbbell className="h-5 w-5" />,
    difficulty: "intermediate",
    tags: ["sport", "activity"]
  };
};

export default function SportCard({
  id,
  name,
  schedule,
  imageUrl,
  studentCount,
  monthlyFee,
  onViewDetails,
}: SportCardProps) {
  const { 
    imageUrl: defaultImage, 
    gradientFrom, 
    gradientTo, 
    icon, 
    difficulty, 
    tags 
  } = getSportDefaults(name);
  
  const sportImage = imageUrl || defaultImage;
  
  const getDifficultyColor = (level: string) => {
    switch(level) {
      case 'beginner': return 'text-green-600 bg-green-50';
      case 'intermediate': return 'text-amber-600 bg-amber-50';
      case 'advanced': return 'text-red-600 bg-red-50';
      default: return 'text-slate-600 bg-slate-50';
    }
  };
  
  return (
    <Card className="overflow-hidden shadow-md hover:shadow-lg transition-all duration-300 group">
      <div className="relative">
        <AspectRatio ratio={16 / 9}>
          <div className="absolute inset-0 bg-slate-100" />
          <img
            src={sportImage}
            alt={name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
          <div className={cn(
            "absolute inset-0 opacity-50 bg-gradient-to-br",
            gradientFrom,
            gradientTo
          )}/>
        </AspectRatio>
        
        <div className="absolute top-2 right-2">
          <Badge variant="secondary" className="bg-white/90 text-primary-900 font-semibold">
            {studentCount} Students
          </Badge>
        </div>
        
        <div className="absolute top-2 left-2">
          <TooltipProvider>
            <Tooltip>
              <TooltipTrigger asChild>
                <div className={`rounded-full p-2 bg-white/90 shadow-sm ${getDifficultyColor(difficulty)}`}>
                  {icon}
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p className="capitalize">{difficulty} level</p>
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </div>
      
      <CardContent className="p-4 bg-gradient-to-b from-white to-slate-50">
        <div className="flex justify-between items-start">
          <h3 className="font-semibold text-slate-900">{name}</h3>
          <Badge variant="outline" className={cn(
            "text-xs rounded-full px-2",
            getDifficultyColor(difficulty).split(' ')[0]
          )}>
            {difficulty}
          </Badge>
        </div>
        
        {schedule && (
          <p className="text-sm text-slate-500 mt-1">{schedule}</p>
        )}
        
        <div className="flex flex-wrap gap-1 mt-2">
          {tags.slice(0, 2).map((tag, index) => (
            <Badge key={index} variant="secondary" className="text-xs bg-slate-100 text-slate-800">
              {tag}
            </Badge>
          ))}
        </div>
        
        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm font-medium text-primary-700">
            ₹{monthlyFee}/month
          </span>
          <GradientButton 
            size="sm" 
            className="h-8 text-xs" 
            gradientFrom={gradientFrom.replace('from-', 'from-')} 
            gradientTo={gradientTo.replace('to-', 'to-')}
            onClick={() => onViewDetails(id)}
          >
            Enroll Now
          </GradientButton>
        </div>
      </CardContent>
    </Card>
  );
}

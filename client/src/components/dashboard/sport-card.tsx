import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GradientButton } from "@/components/ui/gradient-button";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { cn } from "@/lib/utils";

interface SportCardProps {
  id: number;
  name: string;
  schedule: string;
  imageUrl: string;
  studentCount: number;
  monthlyFee: number;
  onViewDetails: (id: number) => void;
}

// Map sport names to default images and gradients
const getSportDefaults = (sportName: string) => {
  const defaults: Record<string, { imageUrl: string, gradientFrom: string, gradientTo: string }> = {
    "Soccer": {
      imageUrl: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      gradientFrom: "from-blue-400",
      gradientTo: "to-blue-600"
    },
    "Basketball": {
      imageUrl: "https://images.unsplash.com/photo-1546519638-68e109498ffc?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      gradientFrom: "from-orange-400",
      gradientTo: "to-red-600"
    },
    "Swimming": {
      imageUrl: "https://images.unsplash.com/photo-1560090995-01632a28895b?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      gradientFrom: "from-cyan-400",
      gradientTo: "to-blue-600"
    },
    "Tennis": {
      imageUrl: "https://images.unsplash.com/photo-1595435934877-5f7a22dc7d6f?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      gradientFrom: "from-green-400",
      gradientTo: "to-green-600"
    },
    "Volleyball": {
      imageUrl: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      gradientFrom: "from-yellow-400",
      gradientTo: "to-yellow-600"
    },
    "Yoga": {
      imageUrl: "https://images.unsplash.com/photo-1575052814086-f385e2e2ad1b?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      gradientFrom: "from-purple-400",
      gradientTo: "to-purple-600"
    },
    "Athletics": {
      imageUrl: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      gradientFrom: "from-primary-400",
      gradientTo: "to-primary-600"
    },
    "Gymnastics": {
      imageUrl: "https://images.unsplash.com/photo-1566241440091-ec10de8db2e1?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
      gradientFrom: "from-pink-400",
      gradientTo: "to-pink-600"
    }
  };
  
  return defaults[sportName] || {
    imageUrl: "https://images.unsplash.com/photo-1517649763962-0c623066013b?ixlib=rb-4.0.3&q=85&fm=jpg&crop=entropy&cs=srgb&w=1200",
    gradientFrom: "from-slate-400",
    gradientTo: "to-slate-600"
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
  const { imageUrl: defaultImage, gradientFrom, gradientTo } = getSportDefaults(name);
  const sportImage = imageUrl || defaultImage;
  
  return (
    <Card className="overflow-hidden shadow-md hover:shadow-lg transition-shadow duration-300">
      <div className="relative">
        <AspectRatio ratio={16 / 9}>
          <div className="absolute inset-0 bg-slate-100" />
          <img
            src={sportImage}
            alt={name}
            className="w-full h-full object-cover"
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
      </div>
      <CardContent className="p-4 bg-gradient-to-b from-white to-slate-50">
        <h3 className="font-semibold text-slate-900">{name}</h3>
        <p className="text-sm text-slate-500 mt-1">{schedule}</p>
        <div className="mt-4 flex justify-between items-center">
          <span className="text-sm font-medium text-primary-700">
            ${monthlyFee}/month
          </span>
          <GradientButton 
            size="sm"
            gradientFrom={gradientFrom}
            gradientTo={gradientTo}
            onClick={() => onViewDetails(id)}
          >
            View Details
          </GradientButton>
        </div>
      </CardContent>
    </Card>
  );
}

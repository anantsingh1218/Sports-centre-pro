import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AspectRatio } from "@/components/ui/aspect-ratio";

interface SportCardProps {
  id: number;
  name: string;
  schedule: string;
  imageUrl: string;
  studentCount: number;
  monthlyFee: number;
  onViewDetails: (id: number) => void;
}

export default function SportCard({
  id,
  name,
  schedule,
  imageUrl,
  studentCount,
  monthlyFee,
  onViewDetails,
}: SportCardProps) {
  return (
    <Card className="overflow-hidden">
      <div className="relative">
        <AspectRatio ratio={16 / 9}>
          <div className="absolute inset-0 bg-slate-100" />
          <img
            src={imageUrl}
            alt={name}
            className="w-full h-full object-cover"
          />
        </AspectRatio>
        <div className="absolute top-2 right-2">
          <Badge variant="secondary" className="bg-white/90 text-primary-900">
            {studentCount} Students
          </Badge>
        </div>
      </div>
      <CardContent className="p-4">
        <h3 className="font-semibold text-slate-900">{name}</h3>
        <p className="text-sm text-slate-500 mt-1">{schedule}</p>
        <div className="mt-4 flex justify-between items-center">
          <span className="text-sm font-medium text-primary-700">
            ${monthlyFee}/month
          </span>
          <Button
            variant="ghost"
            size="sm"
            onClick={() => onViewDetails(id)}
          >
            View Details
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}

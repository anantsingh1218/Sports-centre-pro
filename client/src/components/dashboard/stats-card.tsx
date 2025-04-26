import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowDown, ArrowUp } from "lucide-react";
import { cn } from "@/lib/utils";

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  iconBgClass: string;
  iconClass: string;
  changeType?: "increase" | "decrease" | "neutral";
  changeValue?: string | number;
  changeSuffix?: string;
  gradientFrom?: string;
  gradientTo?: string;
}

export default function StatsCard({
  title,
  value,
  icon,
  iconBgClass,
  iconClass,
  changeType,
  changeValue,
  changeSuffix,
  gradientFrom = "from-white",
  gradientTo = "to-slate-50",
}: StatsCardProps) {
  return (
    <Card className="overflow-hidden border-none shadow-md">
      <CardContent className={cn(
        "p-6 bg-gradient-to-br",
        gradientFrom,
        gradientTo
      )}>
        <div className="flex items-center">
          <div className={cn("p-2 rounded-md", iconBgClass)}>
            {icon}
          </div>
          <div className="ml-4">
            <p className="text-sm font-medium text-slate-500">{title}</p>
            <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
          </div>
        </div>
        {(changeType && changeValue) && (
          <div className="mt-4 flex items-center text-sm">
            <div 
              className={cn(
                "flex items-center",
                changeType === "increase" ? "text-green-500" : null,
                changeType === "decrease" ? "text-red-500" : null,
                changeType === "neutral" ? "text-slate-500" : null
              )}
            >
              {changeType === "increase" && <ArrowUp className="h-4 w-4 mr-1" />}
              {changeType === "decrease" && <ArrowDown className="h-4 w-4 mr-1" />}
              <span>{changeValue}</span>
            </div>
            {changeSuffix && <span className="text-slate-500 ml-2">{changeSuffix}</span>}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

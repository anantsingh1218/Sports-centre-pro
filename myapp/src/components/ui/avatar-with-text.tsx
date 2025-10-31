import React from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface AvatarWithTextProps {
  imageUrl?: string;
  name: string;
  subtitle?: string;
  avatarSize?: "sm" | "md" | "lg";
}

export default function AvatarWithText({
  imageUrl,
  name,
  subtitle,
  avatarSize = "md",
}: AvatarWithTextProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const sizeClasses = {
    sm: "w-8 h-8",
    md: "w-10 h-10",
    lg: "w-12 h-12",
  };

  return (
    <div className="flex items-center space-x-3">
      <Avatar className={sizeClasses[avatarSize]}>
        {imageUrl && <AvatarImage src={imageUrl} alt={name} />}
        <AvatarFallback>{initials}</AvatarFallback>
      </Avatar>
      <div>
        <div className="font-medium">{name}</div>
        {subtitle && <div className="text-xs text-slate-500">{subtitle}</div>}
      </div>
    </div>
  );
}

"use client";

import React from "react";
import { Clock, Users, Activity } from "lucide-react";

interface TestStatsProps {
  testsTaken: number;
  avgScore: number | null;
  duration: number; // in minutes
  createdAt: string;
}

export default function TestStats({
  testsTaken,
  avgScore,
  duration,
  createdAt,
}: TestStatsProps) {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
      {/* Number of Attempts */}
      <div className="p-4 bg-muted/50 border border-border rounded-lg flex flex-col items-center">
        <Users className="w-6 h-6 text-primary mb-2" />
        <span className="text-xl font-bold">{testsTaken}</span>
        <span className="text-sm text-muted-foreground">Attempts</span>
      </div>

      {/* Average Score */}
      <div className="p-4 bg-muted/50 border border-border rounded-lg flex flex-col items-center">
        <Activity className="w-6 h-6 text-primary mb-2" />
        <span className="text-xl font-bold">
          {avgScore !== null ? `${avgScore.toFixed(1)}%` : "N/A"}
        </span>
        <span className="text-sm text-muted-foreground">Average Score</span>
      </div>

      {/* Duration */}
      <div className="p-4 bg-muted/50 border border-border rounded-lg flex flex-col items-center">
        <Clock className="w-6 h-6 text-primary mb-2" />
        <span className="text-xl font-bold">{duration} min</span>
        <span className="text-sm text-muted-foreground">Duration</span>
      </div>

      {/* Created At */}
      <div className="p-4 bg-muted/50 border border-border rounded-lg flex flex-col items-center">
        <span className="text-xl font-bold">{formatDate(createdAt)}</span>
        <span className="text-sm text-muted-foreground">Created At</span>
      </div>
    </div>
  );
}

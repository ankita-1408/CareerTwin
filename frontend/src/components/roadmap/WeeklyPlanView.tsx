"use client";
import React from 'react';
import { Target, CheckCircle2, Circle } from 'lucide-react';

interface WeeklyPlanViewProps {
  roadmap: any;
}

export default function WeeklyPlanView({ roadmap }: WeeklyPlanViewProps) {
  const allWeeks = roadmap.milestones.flatMap((m: any) => m.weeks);

  return (
    <div className="space-y-6">
      {allWeeks.map((week: any, index: number) => {
        const completedTasks = week.days.filter((d: any) => d.completed).length;
        const totalTasks = week.days.length;
        const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

        return (
          <div key={week.id} className="bg-card rounded-xl border shadow-sm overflow-hidden">
            <div className="p-4 bg-muted/30 border-b flex justify-between items-center">
              <div>
                <p className="text-xs font-bold text-primary mb-1 uppercase tracking-wider">Week {index + 1}</p>
                <h3 className="text-lg font-bold">{week.title}</h3>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-medium">{progress}%</span>
                <div className="w-20 bg-muted rounded-full h-2">
                  <div className="bg-primary h-2 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
                </div>
              </div>
            </div>
            
            <div className="p-4 grid gap-3 sm:grid-cols-2 md:grid-cols-3">
              {week.days.map((day: any, dayIdx: number) => (
                <div key={day.id} className={`flex items-start gap-3 p-3 rounded-lg border ${day.completed ? 'bg-emeraldSuccess/5 border-emeraldSuccess/20' : 'bg-background'}`}>
                  {day.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-emeraldSuccess shrink-0" />
                  ) : (
                    <Circle className="w-5 h-5 text-muted-foreground shrink-0" />
                  )}
                  <div>
                    <p className={`text-sm font-medium ${day.completed ? 'text-muted-foreground line-through' : ''}`}>Day {dayIdx + 1}: {day.title}</p>
                    <div className="flex gap-2 mt-1 text-[10px] text-muted-foreground font-medium">
                      {day.xpReward && <span className="text-amberWarning">+{day.xpReward} XP</span>}
                      <span>{day.estimatedMinutes} min</span>
                    </div>
                  </div>
                </div>
              ))}
              
              {/* Assessment Day Mock */}
              <div className="flex items-start gap-3 p-3 rounded-lg border bg-purpleAccent/5 border-purpleAccent/20">
                <Target className="w-5 h-5 text-purpleAccent shrink-0" />
                <div>
                  <p className="text-sm font-bold text-purpleAccent">Weekly Assessment</p>
                  <p className="text-[10px] text-muted-foreground mt-1">Unlock next week</p>
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

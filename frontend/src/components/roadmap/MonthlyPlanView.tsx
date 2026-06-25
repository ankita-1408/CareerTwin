"use client";
import React from 'react';
import { Target, CheckCircle2, Circle } from 'lucide-react';

interface MonthlyPlanViewProps {
  roadmap: any;
}

export default function MonthlyPlanView({ roadmap }: MonthlyPlanViewProps) {
  // Aggregate weeks into months
  const allWeeks = roadmap.milestones.flatMap((m: any) => m.weeks);
  const months = [];
  
  for (let i = 0; i < allWeeks.length; i += 4) {
    const monthWeeks = allWeeks.slice(i, i + 4);
    const completedTasks = monthWeeks.flatMap((w: any) => w.days).filter((d: any) => d.completed).length;
    const totalTasks = monthWeeks.flatMap((w: any) => w.days).length;
    const progress = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;
    
    months.push({
      id: `month-${Math.floor(i/4) + 1}`,
      title: `Month ${Math.floor(i/4) + 1}`,
      focus: monthWeeks[0]?.title || 'Core Fundamentals',
      weeks: monthWeeks,
      progress
    });
  }

  return (
    <div className="space-y-6">
      {months.map(month => (
        <div key={month.id} className="bg-card rounded-xl border shadow-sm p-6">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h3 className="text-xl font-bold tracking-tight">{month.title}</h3>
              <p className="text-muted-foreground mt-1 flex items-center gap-2">
                <Target className="w-4 h-4" /> Focus: {month.focus}
              </p>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-emeraldSuccess">{month.progress}%</span>
              <p className="text-xs text-muted-foreground uppercase tracking-wider">Completed</p>
            </div>
          </div>
          
          <div className="w-full bg-muted rounded-full h-2 mb-6">
            <div className="bg-emeraldSuccess h-2 rounded-full transition-all duration-500" style={{ width: `${month.progress}%` }}></div>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {month.weeks.map((week: any, idx: number) => {
              const weekCompletedTasks = week.days.filter((d: any) => d.completed).length;
              const weekTotalTasks = week.days.length;
              const isWeekDone = weekTotalTasks > 0 && weekCompletedTasks === weekTotalTasks;
              
              return (
                <div key={week.id} className={`p-4 rounded-lg border ${isWeekDone ? 'bg-emeraldSuccess/10 border-emeraldSuccess/30' : 'bg-muted/30'}`}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-bold">Week {idx + 1}</span>
                    {isWeekDone ? <CheckCircle2 className="w-4 h-4 text-emeraldSuccess" /> : <Circle className="w-4 h-4 text-muted-foreground" />}
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{week.title}</p>
                  <p className="text-[10px] font-medium mt-2">{weekCompletedTasks} / {weekTotalTasks} tasks</p>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}

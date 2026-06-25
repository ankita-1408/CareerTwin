"use client";
import React from 'react';
import { CheckCircle2, Circle, Clock, PlayCircle, BookOpen, Video, Code } from 'lucide-react';

interface DailyPlanViewProps {
  roadmap: any;
  onCompleteTask: (taskId: string, currentCompleted: boolean) => Promise<void>;
  loadingTasks: Record<string, boolean>;
}

export default function DailyPlanView({ roadmap, onCompleteTask, loadingTasks }: DailyPlanViewProps) {
  return (
    <div className="relative border-l-2 border-muted ml-3 space-y-12 pb-12">
      {roadmap.milestones.map((milestone: any, index: number) => (
        <div key={milestone.id} className="relative pl-8">
          {/* Timeline node */}
          <div className={`absolute -left-3.5 top-1 h-7 w-7 rounded-full border-4 border-background flex items-center justify-center
            ${milestone.progress === 100 ? 'bg-emeraldSuccess' : 
              milestone.progress > 0 ? 'bg-primary animate-pulse' : 'bg-muted'}`}
          ></div>

          <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
            <div className="p-4 border-b bg-muted/30 flex justify-between items-center">
              <div>
                <p className="text-xs font-medium text-primary mb-1">Milestone {index + 1}</p>
                <h3 className="font-bold text-lg">{milestone.title}</h3>
              </div>
              {milestone.progress > 0 && milestone.progress < 100 && (
                <span className="px-2.5 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium flex items-center gap-1">
                  <PlayCircle className="w-3 h-3" /> {milestone.progress}%
                </span>
              )}
            </div>
            <div className="p-0">
              {milestone.weeks.map((week: any) => (
                <div key={week.id}>
                  <div className="px-4 py-2 bg-muted/20 border-b text-xs font-semibold uppercase tracking-wider text-muted-foreground flex justify-between">
                    <span>{week.title}</span>
                  </div>
                  {week.days.map((task: any) => (
                    <div key={task.id} className="flex flex-col p-4 border-b last:border-0 hover:bg-muted/50 transition-colors">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-3">
                          <button onClick={() => onCompleteTask(task.id, task.completed)} disabled={loadingTasks[task.id] || task.completed}>
                            {task.completed ? (
                              <CheckCircle2 className="w-5 h-5 text-emeraldSuccess" />
                            ) : loadingTasks[task.id] ? (
                              <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                            ) : (
                              <Circle className="w-5 h-5 text-muted-foreground" />
                            )}
                          </button>
                          <span className={`font-medium ${task.completed ? 'text-muted-foreground line-through' : ''}`}>
                            {task.title}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-xs text-muted-foreground">
                          {task.xpReward && <span className="text-amberWarning font-bold">+{task.xpReward} XP</span>}
                          <Clock className="w-3 h-3 ml-2" />
                          <span>{task.estimatedMinutes} min</span>
                        </div>
                      </div>
                      
                      {/* Attached Resources Mock */}
                      {!task.completed && (
                        <div className="ml-8 mt-2 flex flex-wrap gap-2">
                          <div className="flex items-center gap-1 px-2 py-1 bg-blue-500/10 text-blue-500 rounded text-[10px] font-medium cursor-pointer hover:bg-blue-500/20">
                            <BookOpen className="w-3 h-3" /> Documentation
                          </div>
                          <div className="flex items-center gap-1 px-2 py-1 bg-red-500/10 text-red-500 rounded text-[10px] font-medium cursor-pointer hover:bg-red-500/20">
                            <Video className="w-3 h-3" /> YouTube
                          </div>
                          <div className="flex items-center gap-1 px-2 py-1 bg-emeraldSuccess/10 text-emeraldSuccess rounded text-[10px] font-medium cursor-pointer hover:bg-emeraldSuccess/20">
                            <Code className="w-3 h-3" /> Practice
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

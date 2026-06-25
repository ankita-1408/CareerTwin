'use client';

import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from 'recharts';
import { Target, AlertCircle } from 'lucide-react';
import { Card } from '@/components/ui/card';

const data = [
  { subject: 'React', A: 100, B: 40, fullMark: 100 },
  { subject: 'Node.js', A: 80, B: 90, fullMark: 100 },
  { subject: 'System Design', A: 40, B: 85, fullMark: 100 },
  { subject: 'AWS', A: 20, B: 70, fullMark: 100 },
  { subject: 'PostgreSQL', A: 60, B: 80, fullMark: 100 },
  { subject: 'Testing', A: 30, B: 60, fullMark: 100 },
];

export default function SkillGap() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Skill Gap Analysis</h1>
        <p className="text-muted-foreground mt-1">Comparing your current profile to: Senior Full-Stack Engineer</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Radar Chart */}
        <Card className="p-6 flex flex-col items-center">
          <h3 className="font-semibold text-lg w-full text-left mb-6">Competency Radar</h3>
          <div className="w-full h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar name="Current Skills" dataKey="A" stroke="#8A2BE2" fill="#8A2BE2" fillOpacity={0.6} />
                <Radar name="Required for Target Role" dataKey="B" stroke="#10B981" fill="#10B981" fillOpacity={0.3} />
                <Legend />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Missing Skills List */}
        <Card className="p-6">
          <h3 className="font-semibold text-lg mb-6">Priority Gaps Identified</h3>
          <div className="space-y-4">
            <div className="p-4 rounded-lg border border-destructive/20 bg-destructive/5 flex items-start gap-4">
              <AlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-destructive flex items-center gap-2">HIGH PRIORITY <span className="px-2 py-0.5 rounded-full bg-destructive/10 text-[10px]">CRITICAL</span></h4>
                <p className="text-sm font-medium mt-1">System Design & AWS</p>
                <p className="text-xs text-muted-foreground mt-1">Required for Senior level. Your score is &lt;30%.</p>
              </div>
            </div>

            <div className="p-4 rounded-lg border border-amberWarning/20 bg-amberWarning/5 flex items-start gap-4">
              <Target className="w-5 h-5 text-amberWarning shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-amberWarning">MEDIUM PRIORITY</h4>
                <p className="text-sm font-medium mt-1">Testing (Vitest/Jest)</p>
                <p className="text-xs text-muted-foreground mt-1">Essential for production stability.</p>
              </div>
            </div>
            
            <div className="p-4 rounded-lg border border-emeraldSuccess/20 bg-emeraldSuccess/5 flex items-start gap-4">
              <Target className="w-5 h-5 text-emeraldSuccess shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-emeraldSuccess">LOW PRIORITY</h4>
                <p className="text-sm font-medium mt-1">Advanced PostgreSQL</p>
                <p className="text-xs text-muted-foreground mt-1">You are at 60%, close to the 80% requirement.</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}

'use client';

import React, { useEffect, useState } from 'react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar } from 'recharts';
import { analyticsApi } from '@/lib/api/analytics';
import { Card } from '@/components/ui/card';

export default function Analytics() {
  const [timelineData, setTimelineData] = useState<any[]>([]);
  const [learningTimeData, setLearningTimeData] = useState<any[]>([]);

  useEffect(() => {
    analyticsApi.getOverview().then((res: any) => {
      const data = res.data || res;
      setTimelineData(data?.timeline || [
        { name: 'Mon', completionRate: 0, coachScore: 800 },
        { name: 'Tue', completionRate: 0, coachScore: 800 },
      ]);
      setLearningTimeData(data?.learningTime || [
        { name: 'Week 1', hours: 0 }
      ]);
    }).catch(() => {
      setTimelineData([
        { name: 'Mon', completionRate: 40, coachScore: 650 },
        { name: 'Tue', completionRate: 60, coachScore: 680 },
        { name: 'Wed', completionRate: 85, coachScore: 720 },
      ]);
      setLearningTimeData([
        { name: 'Week 1', hours: 12 },
        { name: 'Week 2', hours: 15 },
      ]);
    });
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Performance Analytics</h1>
        <p className="text-muted-foreground mt-1">Review your learning trends and ML probability projections.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        <Card className="p-6">
          <h3 className="font-semibold text-lg mb-6">Completion Rate & Coach Score</h3>
          <div className="w-full h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={timelineData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="name" />
                <YAxis yAxisId="left" />
                <YAxis yAxisId="right" orientation="right" />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }} />
                <Legend />
                <Line yAxisId="left" type="monotone" dataKey="completionRate" stroke="#10B981" activeDot={{ r: 8 }} name="Completion %" />
                <Line yAxisId="right" type="monotone" dataKey="coachScore" stroke="#8A2BE2" name="Coach Score" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="font-semibold text-lg mb-6">Learning Time Allocation</h3>
          <div className="w-full h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={learningTimeData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.2} />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))' }} />
                <Legend />
                <Bar dataKey="hours" fill="#0B2447" name="Hours Learned" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
}

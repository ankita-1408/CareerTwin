'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuthStore } from '@/stores/authStore';
import { gamificationApi } from '@/lib/api/gamification';
import { mlApi } from '@/lib/api/ml';
import { roadmapApi } from '@/lib/api/roadmap';
import { Target, Flame, Star, Award, TrendingUp, AlertTriangle, Sparkles } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import MentorAvatar from '@/components/mentor/MentorAvatar';

export default function Dashboard() {
  const { user } = useAuthStore();
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [mlData, setMlData] = useState<any>(null);
  const [roadmap, setRoadmap] = useState<any>(null);
  
  useEffect(() => {
    gamificationApi.getProfile().then((res: any) => setProfile(res.data || res)).catch(() => {});
    
    roadmapApi.getRoadmap()
      .then((res: any) => setRoadmap(res.data || res))
      .catch((err) => {
        // Just let it be null, they can generate one
      });
    
    Promise.all([
      mlApi.getSuccessScore().catch(() => ({ data: null })),
      mlApi.getDropoutRisk().catch(() => ({ data: null })),
      mlApi.getResourcePreference().catch(() => ({ data: null }))
    ]).then(([success, dropout, pref]: any) => {
      if (success.data || dropout.data || pref.data || success.score) {
        setMlData({
          success: success.data?.score || success.score || 0,
          dropout: dropout.data?.risk || dropout.risk || 0,
          preference: pref.data?.preference || pref.preference || 'UNKNOWN'
        });
      }
    });
  }, []);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome back, {user?.name || 'Explorer'}!</h1>
          <p className="text-muted-foreground mt-1">Here is what's happening with your career journey.</p>
        </div>
        
        {/* Compact Mentor Widget */}
        <div 
          className="hidden sm:flex items-center gap-4 bg-card border rounded-full pl-4 pr-2 py-2 shadow-sm cursor-pointer hover:bg-muted/50 transition-colors" 
          onClick={() => router.push('/coach')}
        >
          <div>
            <p className="text-xs font-bold text-primary flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> AI Mentor Online
            </p>
            <p className="text-[10px] text-muted-foreground">Ready to help you</p>
          </div>
          <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-primary">
            <MentorAvatar avatarState="NORMAL" isSpeaking={false} />
          </div>
        </div>
      </div>

      {/* Gamification Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">Coach Score</h3>
            <Target className="h-4 w-4 text-emeraldSuccess" />
          </div>
          <div className="text-2xl font-bold">{profile?.coachScore || 850}</div>
          <p className="text-xs text-muted-foreground">+2% from last week</p>
        </Card>
        <Card className="p-6">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">Total XP</h3>
            <Star className="h-4 w-4 text-amberWarning" />
          </div>
          <div className="text-2xl font-bold">{profile?.totalXp || 0}</div>
          <p className="text-xs text-muted-foreground">Level {profile?.currentLevel || 1}</p>
        </Card>
        <Card className="p-6">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">Current Streak</h3>
            <Flame className="h-4 w-4 text-orange-500" />
          </div>
          <div className="text-2xl font-bold">{profile?.currentStreak || 0} days</div>
          <p className="text-xs text-muted-foreground">Keep it up!</p>
        </Card>
        <Card className="p-6">
          <div className="flex flex-row items-center justify-between space-y-0 pb-2">
            <h3 className="tracking-tight text-sm font-medium">Badges</h3>
            <Award className="h-4 w-4 text-purpleAccent" />
          </div>
          <div className="text-2xl font-bold">{profile?.badges?.length || 0}</div>
          <p className="text-xs text-muted-foreground">Earned achievements</p>
        </Card>
      </div>

      {/* ML Predictions & Roadmap */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* ML Insights */}
        <Card className="col-span-2 flex flex-col">
          <div className="p-6 flex-1">
            <h3 className="font-semibold text-lg mb-4">AI Learning Intelligence</h3>
            {mlData ? (
              <div className="grid gap-4 md:grid-cols-3">
                <div className="p-4 rounded-lg bg-emeraldSuccess/10 border border-emeraldSuccess/20">
                  <div className="flex items-center gap-2 text-emeraldSuccess font-medium mb-2">
                    <TrendingUp className="w-4 h-4" /> Success Probability
                  </div>
                  <div className="text-3xl font-bold text-emeraldSuccess">{mlData.success}%</div>
                </div>
                <div className="p-4 rounded-lg bg-amberWarning/10 border border-amberWarning/20">
                  <div className="flex items-center gap-2 text-amberWarning font-medium mb-2">
                    <AlertTriangle className="w-4 h-4" /> Dropout Risk
                  </div>
                  <div className="text-3xl font-bold text-amberWarning">{mlData.dropout}%</div>
                </div>
                <div className="p-4 rounded-lg bg-purpleAccent/10 border border-purpleAccent/20">
                  <div className="flex items-center gap-2 text-purpleAccent font-medium mb-2">
                    <Star className="w-4 h-4" /> Predicted Style
                  </div>
                  <div className="text-xl font-bold text-purpleAccent">{mlData.preference}</div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full min-h-[120px] text-muted-foreground italic">
                Prediction will improve after you complete more tasks.
              </div>
            )}
          </div>
        </Card>

        {/* Daily Tasks */}
        <Card className="flex flex-col">
          <div className="p-6 flex-1">
            <h3 className="font-semibold text-lg mb-4">Active Roadmap</h3>
            {roadmap ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span className="font-medium">{roadmap.title}</span>
                  <span className="text-emeraldSuccess">{roadmap.progress}%</span>
                </div>
                <div className="w-full bg-muted rounded-full h-2">
                  <div className="bg-emeraldSuccess h-2 rounded-full" style={{ width: `${roadmap.progress}%` }}></div>
                </div>
                <Button 
                  onClick={() => router.push('/roadmap')}
                  className="w-full mt-4"
                  variant="outline"
                >
                  View Tasks
                </Button>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center h-full min-h-[120px] space-y-3">
                <span className="text-muted-foreground italic text-center">You haven't generated a roadmap yet.</span>
                <Button 
                  onClick={() => router.push('/onboarding')}
                >
                  Generate First Roadmap
                </Button>
              </div>
            )}
          </div>
        </Card>

        {/* Current Focus Planning Widget */}
        <Card className="flex flex-col">
          <div className="p-6 flex-1">
            <h3 className="font-semibold text-lg mb-4">Current Focus</h3>
            {roadmap ? (
              <div className="space-y-4">
                <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
                  <p className="text-[10px] uppercase font-bold tracking-wider text-primary mb-1">Monthly Focus</p>
                  <p className="text-sm font-medium">{roadmap.milestones?.[0]?.title || 'Core Fundamentals'}</p>
                </div>
                <div className="p-3 bg-muted/50 rounded-lg">
                  <p className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground mb-1">Weekly Objective</p>
                  <p className="text-sm font-medium">{roadmap.milestones?.[0]?.weeks?.[0]?.title || 'Week 1'}</p>
                </div>
                <div className="flex justify-between items-center text-sm p-3 border rounded-lg">
                  <span className="font-medium">Today's Tasks</span>
                  <span className="bg-primary text-primary-foreground px-2 py-0.5 rounded text-xs">
                    {roadmap.milestones?.[0]?.weeks?.[0]?.days?.filter((d: any) => !d.completed).length || 0} pending
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-muted-foreground mt-2">
                  <Target className="w-3 h-3 text-purpleAccent" /> Next Assessment in 5 days
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full min-h-[120px] text-muted-foreground italic text-center">
                Your current focus will appear here once you generate a roadmap.
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}

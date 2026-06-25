'use client';

import React, { useEffect, useState } from 'react';
import { Award, Star, Trophy } from 'lucide-react';
import { gamificationApi } from '@/lib/api/gamification';
import { Card } from '@/components/ui/card';

export default function Gamification() {
  const [badges, setBadges] = useState<any[]>([]);
  const [leaderboard, setLeaderboard] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>(null);

  useEffect(() => {
    gamificationApi.getProfile().then((res: any) => {
      const data = res.data || res;
      setProfile(data);
      // Map icons manually if backend doesn't provide them
      const mappedBadges = (data?.badges || []).map((b: any, index: number) => ({
        id: b.id || index,
        name: b.achievement?.name || 'Achievement',
        description: b.achievement?.description || 'Earned a badge',
        icon: index % 2 === 0 ? Star : Award,
        color: index % 2 === 0 ? 'text-emeraldSuccess' : 'text-purpleAccent',
        bg: index % 2 === 0 ? 'bg-emeraldSuccess/10' : 'bg-purpleAccent/10'
      }));
      setBadges(mappedBadges.length ? mappedBadges : [
        { id: 1, name: 'First Steps', description: 'Complete a task to earn this', icon: Star, color: 'text-muted-foreground', bg: 'bg-muted' }
      ]);
    }).catch(() => {});

    gamificationApi.getLeaderboard().then((res: any) => {
      setLeaderboard(res.data || res || []);
    }).catch(() => {});
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Gamification & Achievements</h1>
        <p className="text-muted-foreground mt-1">Track your progress and climb the leaderboard.</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* Badges */}
        <Card className="p-6">
          <h3 className="font-semibold text-lg flex items-center gap-2 mb-6">
            <Trophy className="w-5 h-5 text-amberWarning" /> Your Badges
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {badges.map(b => {
              const Icon = b.icon;
              return (
                <div key={b.id} className="flex flex-col items-center text-center p-4 border rounded-lg hover:border-primary/50 transition-colors">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-3 ${b.bg}`}>
                    <Icon className={`w-6 h-6 ${b.color}`} />
                  </div>
                  <h4 className="font-semibold text-sm">{b.name}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{b.description}</p>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Leaderboard */}
        <Card className="p-6">
          <h3 className="font-semibold text-lg mb-6">Global Leaderboard</h3>
          <div className="space-y-4">
            {leaderboard.map(user => (
              <div key={user.rank} className={`flex items-center justify-between p-3 rounded-lg ${user.name === 'You' ? 'bg-primary/10 border-primary border' : 'bg-muted/30 border border-transparent'}`}>
                <div className="flex items-center gap-4">
                  <span className={`font-bold w-6 text-center ${user.rank === 1 ? 'text-amberWarning' : user.rank === 2 ? 'text-slate-400' : user.rank === 3 ? 'text-orange-400' : 'text-muted-foreground'}`}>
                    #{user.rank}
                  </span>
                  <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center text-xs font-bold border uppercase">
                    {(user.email || user.name || '?').charAt(0)}
                  </div>
                  <div>
                    <p className="font-medium text-sm">{user.name || user.email?.split('@')[0] || 'User'}</p>
                    <p className="text-xs text-muted-foreground">Level {user.level || 1}</p>
                  </div>
                </div>
                <div className="text-sm font-bold text-primary">
                  {user.totalXp || user.xp} XP
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}

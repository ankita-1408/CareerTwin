"use client";
import React from 'react';

interface PlanningTabsProps {
  activeTab: 'MONTHLY' | 'WEEKLY' | 'DAILY';
  onTabChange: (tab: 'MONTHLY' | 'WEEKLY' | 'DAILY') => void;
}

export default function PlanningTabs({ activeTab, onTabChange }: PlanningTabsProps) {
  return (
    <div className="flex p-1 bg-muted rounded-lg w-full max-w-md mx-auto mb-8">
      <button
        onClick={() => onTabChange('MONTHLY')}
        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
          activeTab === 'MONTHLY' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        Monthly Plan
      </button>
      <button
        onClick={() => onTabChange('WEEKLY')}
        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
          activeTab === 'WEEKLY' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        Weekly Plan
      </button>
      <button
        onClick={() => onTabChange('DAILY')}
        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all ${
          activeTab === 'DAILY' ? 'bg-background shadow-sm text-foreground' : 'text-muted-foreground hover:text-foreground'
        }`}
      >
        Daily Plan
      </button>
    </div>
  );
}

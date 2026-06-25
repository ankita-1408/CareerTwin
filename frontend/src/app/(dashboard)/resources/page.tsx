'use client';

import React, { useState } from 'react';
import { BookOpen, Video, FileText, ExternalLink, Search } from 'lucide-react';
import { Input } from '@/components/ui/input';

export default function Resources() {
  const [filter, setFilter] = useState('ALL');
  const [search, setSearch] = useState('');

  const resources = [
    { id: 1, title: 'React Hooks Deep Dive', type: 'VIDEO', skill: 'React', url: '#', difficulty: 'Intermediate' },
    { id: 2, title: 'Official React Documentation', type: 'DOCS', skill: 'React', url: '#', difficulty: 'Beginner' },
    { id: 3, title: 'System Design Interview Prep', type: 'COURSE', skill: 'System Design', url: '#', difficulty: 'Advanced' },
    { id: 4, title: 'Testing with Vitest', type: 'BLOG', skill: 'Testing', url: '#', difficulty: 'Beginner' },
  ];

  const filtered = resources.filter(r => 
    (filter === 'ALL' || r.type === filter) &&
    r.title.toLowerCase().includes(search.toLowerCase())
  );

  const getIcon = (type: string) => {
    switch (type) {
      case 'VIDEO': return <Video className="w-5 h-5 text-purpleAccent" />;
      case 'DOCS': return <FileText className="w-5 h-5 text-emeraldSuccess" />;
      default: return <BookOpen className="w-5 h-5 text-primary" />;
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Resource Discovery</h1>
        <p className="text-muted-foreground mt-1">Curated materials tailored to your skill gaps.</p>
      </div>

      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search resources..."
            className="pl-10"
          />
        </div>
        <select 
          value={filter} 
          onChange={(e) => setFilter(e.target.value)}
          className="flex h-10 w-full md:w-[200px] rounded-md border border-input bg-background px-3 py-2 text-sm"
        >
          <option value="ALL">All Types</option>
          <option value="VIDEO">Videos</option>
          <option value="DOCS">Documentation</option>
          <option value="COURSE">Courses</option>
          <option value="BLOG">Blogs</option>
        </select>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filtered.map(resource => (
          <a key={resource.id} href={resource.url} target="_blank" rel="noreferrer" className="block rounded-xl border bg-card p-6 shadow-sm hover:border-primary/50 transition-colors group">
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-muted rounded-lg">
                {getIcon(resource.type)}
              </div>
              <span className={`px-2 py-1 text-[10px] font-bold rounded-full ${
                resource.difficulty === 'Beginner' ? 'bg-emeraldSuccess/10 text-emeraldSuccess' :
                resource.difficulty === 'Intermediate' ? 'bg-amberWarning/10 text-amberWarning' :
                'bg-destructive/10 text-destructive'
              }`}>
                {resource.difficulty}
              </span>
            </div>
            <h3 className="font-semibold text-lg line-clamp-2 group-hover:text-primary transition-colors">{resource.title}</h3>
            <div className="flex items-center justify-between mt-4 text-sm text-muted-foreground">
              <span className="font-medium">{resource.skill}</span>
              <ExternalLink className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
}

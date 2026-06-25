'use client';

import React, { useEffect, useState } from 'react';
import { resumeApi } from '@/lib/api/resume';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Loader2, FileText, CheckCircle, AlertTriangle, Lightbulb } from 'lucide-react';
import { toast } from 'sonner';
import { Progress } from '@/components/ui/progress';

export default function ResumeDashboardPage() {
  const [resumeData, setResumeData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchResume();
  }, []);

  const fetchResume = async () => {
    try {
      const res = await resumeApi.getDashboard();
      setResumeData(res.resume);
    } catch (err: any) {
      if (err.response?.status !== 404) {
        toast.error('Failed to load resume data');
      }
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!resumeData) {
    return (
      <div className="p-8">
        <h1 className="text-3xl font-bold mb-6 text-foreground">Career Profile</h1>
        <Card>
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <FileText className="w-16 h-16 text-muted-foreground mb-4" />
            <h2 className="text-xl font-semibold mb-2">No Resume Found</h2>
            <p className="text-muted-foreground max-w-md">
              Upload your resume in the onboarding flow or update your profile to generate Career Intelligence insights.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  const { parsedData, analysis } = resumeData;
  const { resumeScore, atsScore, skillCoverage, projectQuality, experienceScore, suggestions, missingSkills } = analysis;

  return (
    <div className="p-8 max-w-6xl mx-auto space-y-8">
      <div className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Career Intelligence</h1>
          <p className="text-muted-foreground">Version {resumeData.version} • Parsed on {new Date(resumeData.createdAt).toLocaleDateString()}</p>
        </div>
        <div className="text-right">
          <div className="text-4xl font-extrabold text-primary">{resumeScore}</div>
          <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">Overall Resume Score</div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column: Health & Readiness */}
        <div className="md:col-span-1 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Resume Health</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>ATS Compatibility</span>
                  <span className="font-semibold">{Math.round(atsScore)}%</span>
                </div>
                <Progress value={atsScore} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Skill Coverage</span>
                  <span className="font-semibold">{Math.round(skillCoverage)}%</span>
                </div>
                <Progress value={skillCoverage} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Project Quality</span>
                  <span className="font-semibold">{Math.round(projectQuality)}%</span>
                </div>
                <Progress value={projectQuality} className="h-2" />
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span>Experience Depth</span>
                  <span className="font-semibold">{Math.round(experienceScore)}%</span>
                </div>
                <Progress value={experienceScore} className="h-2" />
              </div>
            </CardContent>
          </Card>

          <Card className="border-emeraldSuccess/20 bg-emeraldSuccess/5">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-emeraldSuccess">
                <CheckCircle className="w-5 h-5" /> Target Readiness
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm mb-4">Based on your target role, here is what you are missing.</p>
              {missingSkills && missingSkills.length > 0 ? (
                <div className="flex flex-wrap gap-2">
                  {missingSkills.map((ms: string, idx: number) => (
                    <Badge key={idx} variant="destructive" className="bg-destructive/20 text-destructive hover:bg-destructive/30 border-none">
                      {ms}
                    </Badge>
                  ))}
                </div>
              ) : (
                <p className="text-emeraldSuccess font-medium text-sm">You have complete skill coverage!</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Column: Parsed Data & Suggestions */}
        <div className="md:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>AI Improvement Suggestions</CardTitle>
            </CardHeader>
            <CardContent>
              {suggestions && suggestions.length > 0 ? (
                <div className="space-y-4">
                  {suggestions.map((sug: any, idx: number) => (
                    <div key={idx} className="flex gap-3 items-start bg-muted/30 p-3 rounded-lg border border-border">
                      <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-bold uppercase tracking-wide text-muted-foreground mb-1">{sug.type}</div>
                        <div className="text-sm">{sug.message}</div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Your resume is looking great! No major suggestions.</p>
              )}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Extracted Skills</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="space-y-4">
                 {parsedData?.skills && Object.entries(parsedData.skills).map(([category, skills]) => {
                   const typedSkills = skills as string[];
                   if (!typedSkills || typedSkills.length === 0) return null;
                   return (
                     <div key={category}>
                       <div className="text-xs font-semibold uppercase text-muted-foreground mb-2">{category.replace(/([A-Z])/g, ' $1')}</div>
                       <div className="flex flex-wrap gap-2">
                         {typedSkills.map((skill, idx) => (
                           <Badge key={idx} variant="secondary">{skill}</Badge>
                         ))}
                       </div>
                     </div>
                   );
                 })}
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

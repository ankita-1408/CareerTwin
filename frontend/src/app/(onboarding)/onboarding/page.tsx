'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { catalogApi } from '@/lib/api/catalog';
import { userApi } from '@/lib/api/user';
import { resumeApi } from '@/lib/api/resume';
import { useAuthStore } from '@/stores/authStore';
import { Loader2, ArrowRight, ArrowLeft, UploadCloud, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { toast } from 'sonner';

export default function Onboarding() {
  const { updateUser } = useAuthStore();
  const [step, setStep] = useState(1);
  const [roles, setRoles] = useState<any[]>([]);
  const [availableSkills, setAvailableSkills] = useState<any[]>([]);
  
  const [targetRole, setTargetRole] = useState<any>(null);
  const [currentSkills, setCurrentSkills] = useState<any[]>([]);
  const [learningStyle, setLearningStyle] = useState('VISUAL');
  
  const [loading, setLoading] = useState(false);
  const [parsingResume, setParsingResume] = useState(false);
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [detectedSkills, setDetectedSkills] = useState<any[]>([]);
  
  const router = useRouter();

  useEffect(() => {
    catalogApi.getRoles().then((res: any) => {
      setRoles(res.data?.roles || res.roles || []);
    }).catch((err) => {
      toast.error('Failed to load roles');
    });
  }, []);

  useEffect(() => {
    if (targetRole) {
      setLoading(true);
      catalogApi.getRoleSkills(targetRole.id).then((res: any) => {
        setAvailableSkills(res.data?.skills || res.skills || []);
      }).catch((err) => {
        toast.error('Skills failed to load');
      }).finally(() => {
        setLoading(false);
      });
    }
  }, [targetRole]);

  const toggleSkill = (skill: any) => {
    setCurrentSkills(prev => 
      prev.some(s => s.id === skill.id) ? prev.filter(s => s.id !== skill.id) : [...prev, skill]
    );
  };

  const handleResumeUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setResumeFile(file);
      setParsingResume(true);
      
      try {
        const res = await resumeApi.uploadResume(file);
        setDetectedSkills(res.detectedSkills || []);
        setCurrentSkills(res.detectedSkills || []); // Pre-select detected skills
        toast.success(res.message || 'Resume parsed successfully!');
        setStep(3); // Auto advance to skill review
      } catch (err: any) {
        toast.error(err.message || 'Failed to parse resume');
      } finally {
        setParsingResume(false);
      }
    }
  };

  const generateRoadmap = async () => {
    setLoading(true);
    try {
      const currentSkillIds = currentSkills.map(s => s.id);
      
      // Submit user onboarding data
      const payload = {
        targetRoleId: targetRole.id,
        domainId: targetRole.domainId || undefined,
        currentSkillIds,
        learningStyle
      };

      const res = await userApi.submitOnboarding(payload);
      
      if (res && res.data && res.data.user) {
        updateUser(res.data.user);
      } else if (res && res.user) {
        updateUser(res.user);
      }

      // If we used a resume, approve the skills in the intelligence engine too
      if (resumeFile) {
         try {
           await resumeApi.approveSkills(currentSkillIds);
         } catch(e) {
           console.error('Failed to approve resume skills', e);
         }
      }

      toast.success('Onboarding completed! Welcome to CareerTwin.');
      router.push('/dashboard');
    } catch (err: any) {
      toast.error(err.message || 'An unexpected error occurred during onboarding');
    } finally {
      setLoading(false);
    }
  };

  const handleNextStep = () => {
    if (step === 3 && currentSkills.length === 0) {
      const confirmZero = window.confirm("You haven't selected any current skills. Generate a full roadmap from scratch?");
      if (!confirmZero) return;
    }
    setStep(s => s + 1);
  };

  return (
    <Card className="w-full p-6 shadow-lg border-border">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className={`flex-1 h-2 mx-1 rounded-full ${step >= i ? 'bg-primary' : 'bg-muted'}`} />
          ))}
        </div>
        <p className="text-sm text-muted-foreground text-center">Step {step} of 4</p>
      </div>

      {step === 1 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-center">What is your target role?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {roles.map(role => (
              <button
                key={role.id}
                onClick={() => setTargetRole(role)}
                className={`p-4 rounded-lg border-2 text-left transition-all ${targetRole?.id === role.id ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'}`}
              >
                <div className="font-medium">{role.name}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-center">Upload Your Resume</h2>
          <p className="text-center text-muted-foreground">Let our AI instantly extract your skills, experience, and tailor your roadmap.</p>
          
          <div className="border-2 border-dashed border-border rounded-xl p-8 flex flex-col items-center justify-center text-center hover:border-primary transition-colors relative bg-muted/30">
            {parsingResume ? (
              <div className="flex flex-col items-center">
                <Loader2 className="w-12 h-12 animate-spin text-primary mb-4" />
                <h3 className="font-semibold text-lg">Analyzing Resume...</h3>
                <p className="text-sm text-muted-foreground">Extracting your skills & calculating ATS match.</p>
              </div>
            ) : (
              <>
                <UploadCloud className="w-12 h-12 text-muted-foreground mb-4" />
                <h3 className="font-semibold text-lg mb-2">Drag & Drop or Click to Upload</h3>
                <p className="text-sm text-muted-foreground mb-4">PDF or DOCX (Max 5MB)</p>
                <input 
                  type="file" 
                  accept=".pdf,.docx" 
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  onChange={handleResumeUpload}
                />
              </>
            )}
          </div>

          <div className="flex items-center justify-center gap-4">
            <div className="h-px bg-border flex-1" />
            <span className="text-sm text-muted-foreground">OR</span>
            <div className="h-px bg-border flex-1" />
          </div>

          <div className="text-center">
            <Button variant="outline" onClick={() => setStep(3)}>
              Skip & Enter Skills Manually
            </Button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-center">Review Detected Skills</h2>
          {resumeFile && (
             <div className="bg-emeraldSuccess/10 text-emeraldSuccess border border-emeraldSuccess/20 p-4 rounded-lg flex items-start gap-3">
               <FileText className="w-5 h-5 mt-0.5" />
               <div>
                 <p className="font-semibold">AI Extraction Complete</p>
                 <p className="text-sm">We detected {detectedSkills.length} relevant skills from your resume. Please review and add any we might have missed.</p>
               </div>
             </div>
          )}
          
          <div className="flex flex-wrap gap-3 mt-4">
            {availableSkills.map((skill: any) => (
              <button
                key={skill.id}
                onClick={() => toggleSkill(skill)}
                className={`px-4 py-2 text-sm rounded-full border transition-all ${currentSkills.some(s => s.id === skill.id) ? 'bg-primary text-primary-foreground border-primary' : 'bg-background border-border hover:border-primary'}`}
              >
                {skill.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {step === 4 && (
        <div className="space-y-6">
          <h2 className="text-2xl font-bold text-center">What is your preferred learning style?</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {['VISUAL', 'READING', 'PRACTICAL'].map(style => (
              <button
                key={style}
                onClick={() => setLearningStyle(style)}
                className={`p-4 rounded-lg border-2 text-center transition-all ${learningStyle === style ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50'}`}
              >
                <div className="font-medium capitalize">{style.toLowerCase()}</div>
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="mt-8 flex justify-between items-center">
        {step > 1 ? (
          <Button variant="ghost" onClick={() => setStep(s => s - 1)} disabled={parsingResume}>
            <ArrowLeft className="w-4 h-4 mr-2" /> Back
          </Button>
        ) : <div />}
        
        {step < 4 ? (
          <Button 
            disabled={(step === 1 && !targetRole) || parsingResume || loading}
            onClick={handleNextStep} 
          >
            {loading && step === 1 ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
            Next <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        ) : (
          <Button 
            onClick={generateRoadmap}
            disabled={loading || parsingResume}
            className="bg-emeraldSuccess hover:bg-emeraldSuccess/90 text-white"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
            Generate Roadmap
          </Button>
        )}
      </div>
    </Card>
  );
}

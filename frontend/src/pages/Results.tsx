import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  Target,
  CheckCircle2,
  XCircle,
  TrendingUp,
  Award,
  ArrowLeft,
  Download,
  Lightbulb,
  Sparkles,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';

interface ResumeAnalysis {
  id: number;
  file_name: string;
  target_job_name?: string;
  uploaded_at: string;
  matched_skills: string[];
  missing_skills: string[];
  recommended_skills: Array<{
    skill: string;
    similarity: number;
  }>;
  match_percentage: number;
  extracted_text: string;
}

const Results = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const resumeId = searchParams.get('id');

  const [loading, setLoading] = useState(true);
  const [analysis, setAnalysis] = useState<ResumeAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!resumeId) {
      setError('No resume ID provided');
      setLoading(false);
      return;
    }

    loadResults();
  }, [resumeId]);

  const loadResults = async () => {
    if (!resumeId) return;

    try {
      setLoading(true);
      console.log('Fetching analysis for resume ID:', resumeId);

      const response = await axios.get(`${API_BASE_URL}/result/${resumeId}/`);
      setAnalysis(response.data);
      console.log('✓ Analysis loaded:', response.data);

    } catch (error: any) {
      console.error('Error loading results:', error);
      
      let errorMessage = 'Failed to load analysis results';
      
      if (error.response?.status === 404) {
        errorMessage = 'Resume not found';
      } else if (error.response?.status === 202) {
        errorMessage = 'Resume is still being processed. Please wait...';
        // Retry after 2 seconds
        setTimeout(loadResults, 2000);
        return;
      } else if (error.response?.data?.error) {
        errorMessage = error.response.data.error;
      }
      
      setError(errorMessage);
      toast.error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-background">
        <header className="border-b bg-card/50 backdrop-blur-sm">
          <div className="container mx-auto px-6 py-4">
            <Skeleton className="h-10 w-48" />
          </div>
        </header>
        <main className="container mx-auto px-6 py-12 max-w-6xl">
          <div className="space-y-6">
            <Skeleton className="h-12 w-64" />
            <Skeleton className="h-64 w-full" />
            <div className="grid md:grid-cols-2 gap-6">
              <Skeleton className="h-48" />
              <Skeleton className="h-48" />
            </div>
          </div>
        </main>
      </div>
    );
  }

  // Error state
  if (error || !analysis) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <Card className="p-8 text-center max-w-md">
          <AlertCircle className="h-16 w-16 text-destructive mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-2">Error Loading Results</h2>
          <p className="text-muted-foreground mb-6">
            {error || 'Unable to load analysis results'}
          </p>
          <div className="flex gap-3 justify-center">
            <Button onClick={() => navigate("/")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Go to Home
            </Button>
            <Button variant="outline" onClick={loadResults}>
              Retry
            </Button>
          </div>
        </Card>
      </div>
    );
  }

  const matchScore = Math.round(analysis.match_percentage);
  const hasTargetJob = !!analysis.target_job_name;

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-background">
      {/* Header */}
      <header className="border-b bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
              <Target className="h-6 w-6 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              SkillMatch Pro
            </span>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => navigate("/")}>
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
            <Button variant="outline" onClick={() => window.print()}>
              <Download className="h-4 w-4 mr-2" />
              Export Report
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 max-w-6xl">
        {/* Header Section */}
        <div className="mb-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">AI Analysis Complete</span>
          </div>
          <h1 className="text-4xl font-bold mb-2">Analysis Results</h1>
          <div className="space-y-1">
            <p className="text-muted-foreground">
              Resume: <span className="font-medium text-foreground">{analysis.file_name}</span>
            </p>
            {hasTargetJob && (
              <p className="text-muted-foreground">
                Target Role: <span className="font-medium text-foreground">{analysis.target_job_name}</span>
              </p>
            )}
          </div>
        </div>

        {/* Match Score Card */}
        <Card className="p-8 mb-8 bg-gradient-to-br from-card to-card/50 shadow-xl">
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex-shrink-0">
              <div className="relative w-40 h-40">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="currentColor"
                    strokeWidth="12"
                    fill="none"
                    className="text-secondary"
                  />
                  <circle
                    cx="80"
                    cy="80"
                    r="70"
                    stroke="url(#gradient)"
                    strokeWidth="12"
                    fill="none"
                    strokeDasharray={`${2 * Math.PI * 70}`}
                    strokeDashoffset={`${2 * Math.PI * 70 * (1 - matchScore / 100)}`}
                    className="transition-all duration-1000"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="hsl(var(--primary))" />
                      <stop offset="100%" stopColor="hsl(var(--accent))" />
                    </linearGradient>
                  </defs>
                </svg>
                <div className="absolute inset-0 flex items-center justify-center flex-col">
                  <span className="text-4xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                    {matchScore}%
                  </span>
                  <span className="text-sm text-muted-foreground">Match</span>
                </div>
              </div>
            </div>
            <div className="flex-1 space-y-4">
              <div>
                <h2 className="text-2xl font-bold mb-2 flex items-center gap-2">
                  <Award className="h-7 w-7 text-primary" />
                  {matchScore >= 75 ? 'Excellent Match!' : matchScore >= 50 ? 'Good Match!' : matchScore >= 25 ? 'Partial Match' : 'Limited Match'}
                </h2>
                <p className="text-muted-foreground">
                  {hasTargetJob 
                    ? `Your resume shows ${matchScore >= 75 ? 'strong' : matchScore >= 50 ? 'good' : 'some'} alignment with the job requirements.`
                    : 'Skills successfully extracted from your resume.'}
                </p>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-4">
                <div className="text-center p-3 rounded-lg bg-success/10">
                  <div className="text-2xl font-bold text-success">{analysis.matched_skills.length}</div>
                  <div className="text-xs text-muted-foreground">Matched Skills</div>
                </div>
                <div className="text-center p-3 rounded-lg bg-warning/10">
                  <div className="text-2xl font-bold text-warning">{analysis.missing_skills.length}</div>
                  <div className="text-xs text-muted-foreground">
                    {hasTargetJob ? 'Skills to Learn' : 'Total Skills'}
                  </div>
                </div>
                <div className="text-center p-3 rounded-lg bg-primary/10">
                  <div className="text-2xl font-bold text-primary">{analysis.recommended_skills.length}</div>
                  <div className="text-xs text-muted-foreground">Recommendations</div>
                </div>
              </div>
            </div>
          </div>
        </Card>

        <div className="grid md:grid-cols-2 gap-8 mb-8">
          {/* Matched Skills */}
          <Card className="p-6">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <CheckCircle2 className="h-5 w-5 text-success" />
              {hasTargetJob ? 'Matched Skills' : 'Your Skills'}
            </h3>
            {analysis.matched_skills.length > 0 ? (
              <div className="flex flex-wrap gap-2">
                {analysis.matched_skills.map((skill) => (
                  <Badge
                    key={skill}
                    variant="secondary"
                    className="px-3 py-1.5 bg-success/10 text-success border-success/20 hover:bg-success/20"
                  >
                    <CheckCircle2 className="h-3 w-3 mr-1" />
                    {skill}
                  </Badge>
                ))}
              </div>
            ) : (
              <p className="text-sm text-muted-foreground italic">
                No matching skills found
              </p>
            )}
          </Card>

          {/* Missing Skills */}
          {hasTargetJob && (
            <Card className="p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-warning" />
                Skills to Develop
              </h3>
              {analysis.missing_skills.length > 0 ? (
                <div className="space-y-2">
                  {analysis.missing_skills.map((skill) => (
                    <div
                      key={skill}
                      className="flex items-center gap-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary transition-colors"
                    >
                      <XCircle className="h-4 w-4 text-warning flex-shrink-0" />
                      <span className="font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-success italic">
                  🎉 You have all required skills!
                </p>
              )}
            </Card>
          )}
        </div>

        {/* AI Recommendations */}
        {analysis.recommended_skills.length > 0 && (
          <Card className="p-6 mb-8">
            <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
              <Lightbulb className="h-5 w-5 text-accent" />
              AI-Powered Skill Recommendations
            </h3>
            <p className="text-sm text-muted-foreground mb-4">
              Based on your current skills, consider learning these complementary skills:
            </p>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-3">
              {analysis.recommended_skills.map((rec) => (
                <div
                  key={rec.skill}
                  className="flex items-center justify-between p-4 rounded-lg bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/20 hover:border-primary/40 transition-colors"
                >
                  <span className="font-semibold text-foreground">{rec.skill}</span>
                  <Badge variant="secondary" className="ml-2 bg-primary/10 text-primary">
                    {Math.round(rec.similarity * 100)}% match
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        )}

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-4 justify-center">
          <Button
            size="lg"
            onClick={() => navigate("/")}
            className="bg-gradient-to-r from-primary to-accent hover:opacity-90"
          >
            <Sparkles className="h-4 w-4 mr-2" />
            Analyze Another Resume
          </Button>
          <Button size="lg" variant="outline" onClick={() => navigate("/add-job")}>
            Browse More Jobs
          </Button>
        </div>
      </main>
    </div>
  );
};

export default Results;

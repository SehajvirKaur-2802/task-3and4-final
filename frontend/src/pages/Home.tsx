import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { Upload, Briefcase, Target, TrendingUp, FileText, Sparkles } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";

// API Configuration
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';

interface JobRole {
  id: number;
  name: string;
  skill_count: number;
  description?: string;
}

const Home = () => {
  const navigate = useNavigate();
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [selectedJobId, setSelectedJobId] = useState<string>("");
  const [jobRoles, setJobRoles] = useState<JobRole[]>([]);
  const [uploading, setUploading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(true);

  // Load job roles from Django backend
  useEffect(() => {
    loadJobRoles();
  }, []);

  const loadJobRoles = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${API_BASE_URL}/job-roles/`);
      const jobs = response.data.results || response.data;
      setJobRoles(jobs);
      console.log('✓ Loaded job roles:', jobs.length);
    } catch (error) {
      console.error('Error loading job roles:', error);
      toast.error('Failed to load job roles. Please check if backend is running.');
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    // Validate file type
    const validTypes = ['application/pdf', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
    if (!validTypes.includes(file.type)) {
      toast.error('Please upload a PDF or DOCX file');
      return;
    }

    // Validate file size (max 10MB)
    if (file.size > 10 * 1024 * 1024) {
      toast.error('File size must be less than 10MB');
      return;
    }

    setResumeFile(file);
    toast.success(`Resume "${file.name}" selected`);
  };

  const handleUpload = async () => {
    if (!resumeFile) {
      toast.error('Please select a resume file');
      return;
    }

    // Create FormData
    const formData = new FormData();
    formData.append('file', resumeFile);
    
    if (selectedJobId) {
      formData.append('target_job_role', selectedJobId);
    }

    setUploading(true);
    setProgress(0);

    // Simulate progress
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 90) {
          clearInterval(progressInterval);
          return 90;
        }
        return prev + 10;
      });
    }, 200);

    try {
      console.log('Uploading resume to Django backend...');
      const response = await axios.post(`${API_BASE_URL}/upload-resume/`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      clearInterval(progressInterval);
      setProgress(100);

      console.log('✓ Upload successful:', response.data);
      toast.success('Resume analyzed successfully!');

      // Navigate to results page
      setTimeout(() => {
        navigate(`/results?id=${response.data.resume_id}`);
      }, 1000);

    } catch (error: any) {
      clearInterval(progressInterval);
      console.error('Upload error:', error);
      
      const errorMessage = error.response?.data?.error || error.message || 'Upload failed';
      toast.error(`Error: ${errorMessage}`);
    } finally {
      setUploading(false);
    }
  };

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
              Skill Resume Matcher and Skill Recommender
            </span>
          </div>
          <nav className="flex gap-4">
            <Button variant="ghost" onClick={() => navigate("/")}>
              Home
            </Button>
            <Button variant="ghost" onClick={() => navigate("/add-job")}>
              Add Job
            </Button>
          </nav>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12">
        {/* Hero Section */}
        <div className="text-center mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">AI-Powered Resume Analysis</span>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
            Match Your Skills with{" "}
            <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
              Perfect Jobs
            </span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Upload your resume and compare it with job requirements. Get personalized skill recommendations to boost your career.
          </p>
        </div>

       
        {/* Main Upload Interface */}
        <Card className="max-w-4xl mx-auto p-8 bg-card/80 backdrop-blur-sm shadow-xl">
          <div className="space-y-8">
            {/* Job Role Selection */}
            <div>
              <label className="block text-sm font-semibold mb-3 flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-primary" />
                Target Job Role (Optional)
              </label>
              <Select value={selectedJobId} onValueChange={setSelectedJobId} disabled={loading}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder={loading ? "Loading job roles..." : "Select a job role to compare"} />
                </SelectTrigger>
                <SelectContent>
                  {jobRoles.map((job) => (
                    <SelectItem key={job.id} value={job.id.toString()}>
                      {job.name} ({job.skill_count} skills)
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <p className="text-xs text-muted-foreground mt-2">
                {jobRoles.length > 0 
                  ? `${jobRoles.length} job roles available` 
                  : 'No job roles found. Add one in the "Add Job" section'}
              </p>
            </div>

            {/* Resume Upload Section */}
            <div>
              <label className="block text-sm font-semibold mb-3 flex items-center gap-2">
                <FileText className="h-4 w-4 text-accent" />
                Upload Your Resume
              </label>
              <div className="relative">
                <input
                  type="file"
                  accept=".pdf,.docx"
                  onChange={handleFileChange}
                  className="hidden"
                  id="resume-upload"
                  disabled={uploading}
                />
                <label
                  htmlFor="resume-upload"
                  className={`flex flex-col items-center justify-center w-full h-40 border-2 border-dashed rounded-xl cursor-pointer transition-all duration-300 group ${
                    resumeFile 
                      ? 'border-primary bg-primary/5' 
                      : 'border-border bg-secondary/30 hover:bg-secondary/50'
                  } ${uploading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <Upload className={`h-10 w-10 mb-3 transition-colors ${
                    resumeFile ? 'text-primary' : 'text-muted-foreground group-hover:text-primary'
                  }`} />
                  <p className="text-sm font-medium text-foreground mb-1">
                    {resumeFile ? resumeFile.name : "Click to upload or drag and drop"}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    PDF or DOCX (max 10MB)
                  </p>
                  {resumeFile && (
                    <p className="text-xs text-primary mt-2">
                      ✓ {(resumeFile.size / 1024).toFixed(2)} KB
                    </p>
                  )}
                </label>
              </div>
            </div>

            {/* Progress Bar */}
            {uploading && (
              <div className="space-y-2">
                <Progress value={progress} className="h-2" />
                <p className="text-sm text-center text-muted-foreground">
                  {progress < 100 ? 'Uploading and analyzing resume...' : 'Analysis complete!'}
                </p>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-4 pt-4">
              <Button
                onClick={handleUpload}
                disabled={!resumeFile || uploading}
                className="flex-1 h-12 text-base font-semibold bg-gradient-to-r from-primary to-accent hover:opacity-90 transition-opacity"
              >
                <Target className="h-5 w-5 mr-2" />
                {uploading ? 'Analyzing...' : 'Analyze Match'}
              </Button>
              <Button
                variant="outline"
                onClick={() => navigate("/add-job")}
                className="h-12 px-8"
                disabled={uploading}
              >
                Add New Job
              </Button>
            </div>
          </div>
        </Card>

        {/* Footer CTA */}
        <div className="text-center mt-16 space-y-3">
          <p className="text-sm text-muted-foreground">
            Get started in seconds. No registration required.
          </p>
          <p className="text-xs text-muted-foreground">
            Backend: {API_BASE_URL}
          </p>
        </div>
      </main>
    </div>
  );
};

export default Home;

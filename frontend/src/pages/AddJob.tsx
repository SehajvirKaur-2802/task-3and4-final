import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Target, ArrowLeft, Plus, X, Briefcase, Building2, Sparkles } from "lucide-react";
import { toast } from "sonner";
import axios from "axios";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://127.0.0.1:8000/api';

interface JobRole {
  id: number;
  name: string;
  skill_count: number;
  description?: string;
}

interface SkillWithCategory {
  name: string;
  category: string;
}

const AddJob = () => {
  const navigate = useNavigate();
  const [jobTitle, setJobTitle] = useState("");
  const [description, setDescription] = useState("");
  const [currentSkill, setCurrentSkill] = useState("");
  const [currentCategory, setCurrentCategory] = useState("programming");
  const [requiredSkills, setRequiredSkills] = useState<SkillWithCategory[]>([]);
  const [existingJobs, setExistingJobs] = useState<JobRole[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingJobs, setLoadingJobs] = useState(true);

  // Skill categories matching Django backend
  const skillCategories = [
    { value: "programming", label: "💻 Programming Language" },
    { value: "framework", label: "🔧 Framework" },
    { value: "database", label: "🗄️ Database" },
    { value: "tool", label: "🛠️ Tool" },
    { value: "soft_skill", label: "🤝 Soft Skill" },
    { value: "other", label: "📌 Other" },
  ];

  useEffect(() => {
    loadExistingJobs();
  }, []);

  const loadExistingJobs = async () => {
    try {
      setLoadingJobs(true);
      const response = await axios.get(`${API_BASE_URL}/job-roles/`);
      const jobs = response.data.results || response.data;
      setExistingJobs(jobs);
      console.log('✓ Loaded existing jobs:', jobs.length);
    } catch (error) {
      console.error('Error loading jobs:', error);
      toast.error('Failed to load existing jobs');
    } finally {
      setLoadingJobs(false);
    }
  };

  const addSkill = () => {
    if (!currentSkill.trim()) {
      toast.error('Please enter a skill name');
      return;
    }

    const skillExists = requiredSkills.some(
      skill => skill.name.toLowerCase() === currentSkill.trim().toLowerCase()
    );

    if (skillExists) {
      toast.error('This skill is already added');
      return;
    }

    setRequiredSkills([
      ...requiredSkills,
      { name: currentSkill.trim(), category: currentCategory }
    ]);
    setCurrentSkill("");
    toast.success(`Added "${currentSkill.trim()}"`);
  };

  const removeSkill = (skillName: string) => {
    setRequiredSkills(requiredSkills.filter((skill) => skill.name !== skillName));
    toast.info(`Removed "${skillName}"`);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Validation
    if (!jobTitle.trim()) {
      toast.error("Please enter a job title");
      return;
    }

    if (requiredSkills.length === 0) {
      toast.error("Please add at least one required skill");
      return;
    }

    setLoading(true);

    try {
      const jobData = {
        name: jobTitle.trim(),
        description: description.trim() || `Job role for ${jobTitle}`,
        skills: requiredSkills.map(s => s.name),
        skill_categories: requiredSkills.map(s => s.category),
      };

      console.log('Creating job role:', jobData);

      const response = await axios.post(`${API_BASE_URL}/job-roles/`, jobData);

      console.log('✓ Job created:', response.data);
      toast.success(`Job role "${jobTitle}" created successfully!`);

      // Reset form
      setJobTitle("");
      setDescription("");
      setRequiredSkills([]);
      setCurrentSkill("");
      setCurrentCategory("programming");

      // Reload jobs list
      loadExistingJobs();

      // Navigate back after a delay
      setTimeout(() => {
        navigate("/");
      }, 1500);

    } catch (error: any) {
      console.error('Error creating job:', error);
      
      let errorMessage = 'Failed to create job role';
      
      if (error.response?.data) {
        const data = error.response.data;
        if (data.name) {
          errorMessage = Array.isArray(data.name) ? data.name[0] : data.name;
        } else if (data.error) {
          errorMessage = data.error;
        } else if (data.detail) {
          errorMessage = data.detail;
        }
      }
      
      toast.error(errorMessage);
    } finally {
      setLoading(false);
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
              SkillMatch Pro
            </span>
          </div>
          <Button variant="outline" onClick={() => navigate("/")}>
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
        </div>
      </header>

      <main className="container mx-auto px-6 py-12 max-w-5xl">
        {/* Header Section */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 text-primary mb-4">
            <Sparkles className="h-4 w-4" />
            <span className="text-sm font-medium">Create Job Role</span>
          </div>
          <h1 className="text-4xl font-bold mb-3">Add New Job Posting</h1>
          <p className="text-muted-foreground text-lg">
            Define job requirements and skills for precise candidate matching
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Form Card */}
          <Card className="lg:col-span-2 p-8 bg-card/80 backdrop-blur-sm shadow-xl">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Job Title */}
              <div className="space-y-2">
                <Label htmlFor="jobTitle" className="flex items-center gap-2 text-base font-semibold">
                  <Briefcase className="h-4 w-4 text-primary" />
                  Job Role Name *
                </Label>
                <Input
                  id="jobTitle"
                  placeholder="e.g., Senior Full Stack Developer"
                  value={jobTitle}
                  onChange={(e) => setJobTitle(e.target.value)}
                  className="h-12 bg-background/50 border-border focus:border-primary"
                  required
                  disabled={loading}
                />
              </div>

              {/* Job Description */}
              <div className="space-y-2">
                <Label htmlFor="description" className="text-base font-semibold">
                  Job Description (Optional)
                </Label>
                <Textarea
                  id="description"
                  placeholder="Brief description of the role, responsibilities, and requirements..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="min-h-[120px] resize-none bg-background/50 border-border focus:border-primary"
                  disabled={loading}
                />
                <p className="text-xs text-muted-foreground">
                  {description.length} characters
                </p>
              </div>

              {/* Required Skills */}
              <div className="space-y-3">
                <Label className="text-base font-semibold">
                  Required Skills * ({requiredSkills.length} added)
                </Label>
                
                <div className="grid grid-cols-[1fr_auto_auto] gap-2">
                  <Input
                    placeholder="Enter skill name (e.g., React, Python)"
                    value={currentSkill}
                    onChange={(e) => setCurrentSkill(e.target.value)}
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addSkill();
                      }
                    }}
                    className="h-11 bg-background/50"
                    disabled={loading}
                  />
                  
                  <Select value={currentCategory} onValueChange={setCurrentCategory} disabled={loading}>
                    <SelectTrigger className="w-[200px] h-11">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {skillCategories.map((cat) => (
                        <SelectItem key={cat.value} value={cat.value}>
                          {cat.label}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>

                  <Button
                    type="button"
                    onClick={addSkill}
                    variant="outline"
                    className="h-11 px-6"
                    disabled={loading}
                  >
                    <Plus className="h-4 w-4 mr-1" />
                    Add
                  </Button>
                </div>

                {/* Skills Display */}
                {requiredSkills.length > 0 && (
                  <div className="flex flex-wrap gap-2 p-4 rounded-lg bg-secondary/50 border border-border min-h-[60px]">
                    {requiredSkills.map((skill) => (
                      <Badge
                        key={skill.name}
                        variant="secondary"
                        className="px-3 py-1.5 text-sm bg-primary/10 text-primary hover:bg-primary/20 flex items-center gap-1"
                      >
                        {skill.name}
                        <span className="text-xs opacity-60">
                          ({skillCategories.find(c => c.value === skill.category)?.label.split(' ')[0]})
                        </span>
                        <button
                          type="button"
                          onClick={() => removeSkill(skill.name)}
                          className="ml-1 hover:text-destructive transition-colors"
                          disabled={loading}
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </Badge>
                    ))}
                  </div>
                )}
                
                <p className="text-xs text-muted-foreground">
                  Press Enter or click Add to include a skill
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 pt-6">
                <Button
                  type="submit"
                  disabled={loading || requiredSkills.length === 0}
                  className="flex-1 h-12 text-base font-semibold bg-gradient-to-r from-primary to-accent hover:opacity-90"
                >
                  {loading ? 'Creating...' : 'Create Job Role'}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate("/")}
                  className="h-12 px-8"
                  disabled={loading}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </Card>

          {/* Existing Jobs Sidebar */}
          <div className="space-y-4">
            <Card className="p-6 bg-primary/5 border-primary/20">
              <div className="flex items-center gap-2 mb-4">
                <Building2 className="h-5 w-5 text-primary" />
                <h3 className="font-semibold">Existing Jobs</h3>
              </div>
              
              {loadingJobs ? (
                <p className="text-sm text-muted-foreground">Loading...</p>
              ) : existingJobs.length > 0 ? (
                <div className="space-y-3 max-h-[500px] overflow-y-auto">
                  {existingJobs.map((job) => (
                    <div
                      key={job.id}
                      className="p-3 rounded-lg bg-background/50 border border-border hover:border-primary/50 transition-colors"
                    >
                      <h4 className="font-medium text-sm mb-1">{job.name}</h4>
                      <p className="text-xs text-muted-foreground">
                        {job.skill_count} required skills
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  No jobs yet. Create your first one!
                </p>
              )}
            </Card>

            <Card className="p-6 bg-accent/5 border-accent/20">
              <div className="flex gap-3">
                <div className="p-2 rounded-lg bg-accent/10 h-fit">
                  <Target className="h-4 w-4 text-accent" />
                </div>
                <div>
                  <h3 className="font-semibold text-sm mb-2">Quick Tips</h3>
                  <ul className="text-xs text-muted-foreground space-y-1.5">
                    <li>• Add all required skills for the role</li>
                    <li>• Choose correct skill categories</li>
                    <li>• Jobs are saved instantly</li>
                    <li>• Use for quick resume matching</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default AddJob;

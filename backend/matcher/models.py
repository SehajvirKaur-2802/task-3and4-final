from django.db import models
from django.core.validators import FileExtensionValidator
import json

class Skill(models.Model):
    """Store individual skills with metadata"""
    CATEGORY_CHOICES = [
        ('programming', 'Programming Language'),
        ('framework', 'Framework'),
        ('database', 'Database'),
        ('tool', 'Tool'),
        ('soft_skill', 'Soft Skill'),
        ('other', 'Other'),
    ]
    
    name = models.CharField(max_length=100, unique=True, db_index=True)
    category = models.CharField(max_length=50, choices=CATEGORY_CHOICES, default='other')
    embedding = models.TextField(blank=True, null=True)  # Store as JSON string
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        ordering = ['name']
        indexes = [
            models.Index(fields=['name', 'category']),
        ]
    
    def __str__(self):
        return f"{self.name} ({self.category})"
    
    def set_embedding(self, embedding_array):
        """Convert numpy array to JSON string"""
        self.embedding = json.dumps(embedding_array.tolist())
    
    def get_embedding(self):
        """Convert JSON string back to list"""
        if self.embedding:
            return json.loads(self.embedding)
        return None


class JobRole(models.Model):
    """Store job roles/positions"""
    name = models.CharField(max_length=200, unique=True)
    description = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        ordering = ['name']
    
    def __str__(self):
        return self.name


class JobSkill(models.Model):
    """Many-to-many relationship between JobRole and Skill"""
    job_role = models.ForeignKey(JobRole, on_delete=models.CASCADE, related_name='job_skills')
    skill = models.ForeignKey(Skill, on_delete=models.CASCADE, related_name='job_skills')
    importance = models.CharField(
        max_length=20,
        choices=[('required', 'Required'), ('preferred', 'Preferred'), ('optional', 'Optional')],
        default='required'
    )
    
    class Meta:
        unique_together = ['job_role', 'skill']
        indexes = [
            models.Index(fields=['job_role', 'importance']),
        ]
    
    def __str__(self):
        return f"{self.job_role.name} - {self.skill.name} ({self.importance})"


class UserResume(models.Model):
    """Store uploaded resumes and analysis results"""
    file = models.FileField(
        upload_to='resumes/',
        validators=[FileExtensionValidator(allowed_extensions=['pdf', 'docx'])]
    )
    extracted_text = models.TextField(blank=True)
    uploaded_at = models.DateTimeField(auto_now_add=True)
    processed = models.BooleanField(default=False)
    
    # Store analysis results as JSON
    matched_skills = models.TextField(blank=True, default='[]')
    missing_skills = models.TextField(blank=True, default='[]')
    recommended_skills = models.TextField(blank=True, default='[]')
    
    # Optional: link to a specific job role
    target_job_role = models.ForeignKey(
        JobRole, 
        on_delete=models.SET_NULL, 
        null=True, 
        blank=True,
        related_name='resumes'
    )
    
    class Meta:
        ordering = ['-uploaded_at']
    
    def __str__(self):
        return f"Resume {self.id} - {self.uploaded_at.strftime('%Y-%m-%d')}"
    
    def set_matched_skills(self, skills_list):
        self.matched_skills = json.dumps(skills_list)
    
    def get_matched_skills(self):
        return json.loads(self.matched_skills) if self.matched_skills else []
    
    def set_missing_skills(self, skills_list):
        self.missing_skills = json.dumps(skills_list)
    
    def get_missing_skills(self):
        return json.loads(self.missing_skills) if self.missing_skills else []
    
    def set_recommended_skills(self, skills_list):
        self.recommended_skills = json.dumps(skills_list)
    
    def get_recommended_skills(self):
        return json.loads(self.recommended_skills) if self.recommended_skills else []

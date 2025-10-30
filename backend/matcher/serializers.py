from rest_framework import serializers
from django.db import IntegrityError
from .models import Skill, JobRole, JobSkill, UserResume


class SkillSerializer(serializers.ModelSerializer):
    """Serializer for Skill model"""
    class Meta:
        model = Skill
        fields = ['id', 'name', 'category', 'created_at']
        read_only_fields = ['id', 'created_at']


class JobSkillSerializer(serializers.ModelSerializer):
    """Serializer for JobSkill with nested skill details"""
    skill_name = serializers.CharField(source='skill.name', read_only=True)
    skill_category = serializers.CharField(source='skill.category', read_only=True)
    
    class Meta:
        model = JobSkill
        fields = ['id', 'skill', 'skill_name', 'skill_category', 'importance']


class JobRoleSerializer(serializers.ModelSerializer):
    """Serializer for JobRole with related skills"""
    skills = JobSkillSerializer(source='job_skills', many=True, read_only=True)
    skill_count = serializers.SerializerMethodField()
    
    class Meta:
        model = JobRole
        fields = ['id', 'name', 'description', 'skill_count', 'skills', 'created_at', 'updated_at']
        read_only_fields = ['id', 'created_at', 'updated_at']
    
    def get_skill_count(self, obj):
        """Return count of required skills"""
        return obj.job_skills.count()


class JobRoleCreateSerializer(serializers.Serializer):
    """Serializer for creating a job role with skills"""
    name = serializers.CharField(max_length=200)
    description = serializers.CharField(required=False, allow_blank=True)
    skills = serializers.ListField(
        child=serializers.CharField(max_length=100),
        allow_empty=False
    )
    skill_categories = serializers.ListField(
        child=serializers.CharField(max_length=50),
        required=False,
        allow_empty=True
    )
    
    def validate_skills(self, value):
        """Ensure skills list is not empty"""
        if not value:
            raise serializers.ValidationError("At least one skill is required")
        return value
    
    def create(self, validated_data):
        """Create job role and associated skills"""
        from .utils.recommender import SkillRecommender
        
        skills_data = validated_data.pop('skills')
        categories_data = validated_data.pop('skill_categories', [])
        
        # Check if job role already exists
        job_name = validated_data.get('name')
        if JobRole.objects.filter(name=job_name).exists():
            raise serializers.ValidationError({
                'name': f'Job role "{job_name}" already exists. Please use a different name.'
            })
        
        # Create job role
        try:
            job_role = JobRole.objects.create(**validated_data)
            print(f"\n{'='*60}")
            print(f"✓ Created job role: {job_role.name}")
            print(f"{'='*60}")
        except IntegrityError:
            raise serializers.ValidationError({
                'name': 'A job role with this name already exists.'
            })
        
        # Initialize recommender (but don't fail if it doesn't work)
        recommender = None
        try:
            print("Initializing SkillRecommender...")
            recommender = SkillRecommender()
            if recommender and recommender.enabled:
                print("✓ Recommender initialized successfully")
            else:
                print("ℹ Recommender initialized but disabled")
        except Exception as e:
            print(f"⚠ Warning: Could not initialize SkillRecommender: {str(e)}")
            print("  Continuing without embeddings - recommendations will be disabled")
            recommender = None
        
        print(f"\nProcessing {len(skills_data)} skills...")
        print("-" * 60)
        
        # Create or get skills and link to job
        skills_created = 0
        skills_existing = 0
        embeddings_generated = 0
        embeddings_skipped = 0
        
        for idx, skill_name in enumerate(skills_data):
            skill_name = skill_name.strip()
            category = categories_data[idx] if idx < len(categories_data) else 'other'
            
            # Get or create skill
            skill, created = Skill.objects.get_or_create(
                name=skill_name,
                defaults={'category': category}
            )
            
            if created:
                print(f"  [{idx+1:2d}] ✓ Created new skill: {skill_name} ({category})")
                skills_created += 1
            else:
                print(f"  [{idx+1:2d}] ℹ Using existing skill: {skill_name}")
                skills_existing += 1
            
            # Generate and save embedding if new skill and recommender available
            if recommender and recommender.enabled and (created or not skill.embedding):
                try:
                    print(f"       Generating embedding...", end=" ")
                    embedding = recommender.generate_embedding(skill_name)
                    
                    if embedding is not None:
                        skill.set_embedding(embedding)
                        skill.save()
                        print("✓")
                        embeddings_generated += 1
                    else:
                        print("⚠ (returned None)")
                        embeddings_skipped += 1
                        
                except Exception as e:
                    error_msg = str(e)[:50]
                    print(f"⚠ (error: {error_msg})")
                    embeddings_skipped += 1
                    # Continue without failing - embedding is optional
            elif skill.embedding:
                print(f"       Using cached embedding ✓")
            else:
                if not recommender or not recommender.enabled:
                    print(f"       Skipping embedding (recommender disabled)")
                embeddings_skipped += 1
            
            # Link skill to job role
            try:
                JobSkill.objects.create(
                    job_role=job_role,
                    skill=skill,
                    importance='required'
                )
            except Exception as e:
                print(f"       ✗ Error linking skill: {str(e)}")
                # This is more serious - but still continue
        
        print("-" * 60)
        print(f"✓ Job role '{job_role.name}' created successfully")
        print(f"  Skills created: {skills_created}")
        print(f"  Skills reused: {skills_existing}")
        print(f"  Embeddings generated: {embeddings_generated}")
        print(f"  Embeddings skipped: {embeddings_skipped}")
        print(f"{'='*60}\n")
        
        return job_role


class UserResumeSerializer(serializers.ModelSerializer):
    """Serializer for resume upload"""
    file_name = serializers.SerializerMethodField()
    file_size = serializers.SerializerMethodField()
    target_job_name = serializers.CharField(source='target_job_role.name', read_only=True)
    
    class Meta:
        model = UserResume
        fields = [
            'id', 'file', 'file_name', 'file_size', 'uploaded_at', 
            'processed', 'target_job_role', 'target_job_name'
        ]
        read_only_fields = ['id', 'uploaded_at', 'processed']
        extra_kwargs = {
            'target_job_role': {'required': False, 'allow_null': True}
        }
    
    def get_file_name(self, obj):
        """Extract file name from path"""
        return obj.file.name.split('/')[-1] if obj.file else None
    
    def get_file_size(self, obj):
        """Get file size in KB"""
        try:
            return round(obj.file.size / 1024, 2) if obj.file else None
        except:
            return None


class ResumeAnalysisSerializer(serializers.ModelSerializer):
    """Serializer for resume analysis results"""
    matched_skills = serializers.SerializerMethodField()
    missing_skills = serializers.SerializerMethodField()
    recommended_skills = serializers.SerializerMethodField()
    match_percentage = serializers.SerializerMethodField()
    file_name = serializers.SerializerMethodField()
    target_job_name = serializers.CharField(source='target_job_role.name', read_only=True)
    
    class Meta:
        model = UserResume
        fields = [
            'id', 'file_name', 'target_job_name', 'uploaded_at',
            'matched_skills', 'missing_skills', 'recommended_skills',
            'match_percentage', 'extracted_text'
        ]
    
    def get_matched_skills(self, obj):
        return obj.get_matched_skills()
    
    def get_missing_skills(self, obj):
        return obj.get_missing_skills()
    
    def get_recommended_skills(self, obj):
        return obj.get_recommended_skills()
    
    def get_match_percentage(self, obj):
        """Calculate match percentage"""
        matched = len(obj.get_matched_skills())
        missing = len(obj.get_missing_skills())
        total = matched + missing
        
        if total == 0:
            return 0
        
        return round((matched / total) * 100, 2)
    
    def get_file_name(self, obj):
        return obj.file.name.split('/')[-1] if obj.file else None

from rest_framework import status, viewsets
from rest_framework.decorators import api_view, action
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, FormParser
from django.shortcuts import get_object_or_404
from django.views.decorators.csrf import csrf_exempt
import os

from .models import Skill, JobRole, JobSkill, UserResume
from .serializers import (
    SkillSerializer, JobRoleSerializer, JobRoleCreateSerializer,
    UserResumeSerializer, ResumeAnalysisSerializer
)
from .utils.resume_parser import ResumeParser
from .utils.recommender import SkillRecommender


class SkillViewSet(viewsets.ModelViewSet):
    """ViewSet for managing skills"""
    queryset = Skill.objects.all()
    serializer_class = SkillSerializer
    
    @action(detail=False, methods=['get'])
    def categories(self, request):
        """Get all skill categories"""
        categories = Skill.CATEGORY_CHOICES
        return Response({
            'categories': [{'value': cat[0], 'label': cat[1]} for cat in categories]
        })


class JobRoleViewSet(viewsets.ModelViewSet):
    """ViewSet for managing job roles"""
    queryset = JobRole.objects.all().prefetch_related('job_skills__skill')
    
    def get_serializer_class(self):
        if self.action == 'create':
            return JobRoleCreateSerializer
        return JobRoleSerializer
    
    def create(self, request, *args, **kwargs):
        """Override create to use different serializers for input and output"""
        # Use JobRoleCreateSerializer for validation and creation
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        instance = serializer.save()
        
        # Use JobRoleSerializer for the response
        output_serializer = JobRoleSerializer(instance)
        headers = self.get_success_headers(output_serializer.data)
        
        return Response(
            output_serializer.data,
            status=status.HTTP_201_CREATED,
            headers=headers
        )


@api_view(['POST'])
@csrf_exempt
def upload_resume(request):
    """
    Upload and process resume
    Expects: file (PDF/DOCX), target_job_role (optional)
    """
    # Check if file is provided
    if 'file' not in request.FILES:
        return Response(
            {'error': 'No file provided'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    file = request.FILES['file']
    
    # Validate file extension
    file_ext = os.path.splitext(file.name)[1].lower()
    if file_ext not in ['.pdf', '.docx']:
        return Response(
            {'error': 'Only PDF and DOCX files are supported'},
            status=status.HTTP_400_BAD_REQUEST
        )
    
    # Get target_job_role from POST data (FormData sends it here)
    target_job_id = request.POST.get('target_job_role', None)
    
    # Create resume object directly
    resume = UserResume(file=file)
    
    # If target_job_role provided, validate and assign
    if target_job_id and target_job_id != '':
        try:
            job_role = JobRole.objects.get(id=int(target_job_id))
            resume.target_job_role = job_role
            print(f"✓ Uploading resume for job role: {job_role.name}")
        except (JobRole.DoesNotExist, ValueError) as e:
            return Response(
                {'error': f'Invalid job role ID: {target_job_id}'},
                status=status.HTTP_400_BAD_REQUEST
            )
    else:
        print("ℹ Uploading resume without target job role")
    
    # Save resume
    try:
        resume.save()
        print(f"✓ Resume saved with ID: {resume.id}, File: {file.name}")
    except Exception as e:
        print(f"✗ Error saving resume: {str(e)}")
        return Response(
            {'error': f'Failed to save resume: {str(e)}'},
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )
    
    # Process resume
    try:
        print("Processing resume...")
        process_resume(resume.id)
        print("✓ Resume processed successfully")
        
        return Response({
            'message': 'Resume uploaded and processed successfully',
            'resume_id': resume.id
        }, status=status.HTTP_201_CREATED)
        
    except Exception as e:
        print(f"✗ Error processing resume: {str(e)}")
        import traceback
        traceback.print_exc()
        
        # Still return the resume ID so user can see partial results
        return Response(
            {
                'error': f'Error processing resume: {str(e)}',
                'resume_id': resume.id,
                'message': 'Resume uploaded but processing failed'
            },
            status=status.HTTP_500_INTERNAL_SERVER_ERROR
        )


def process_resume(resume_id):
    """
    Process uploaded resume: extract text, match skills, recommend similar
    """
    resume = UserResume.objects.get(id=resume_id)
    
    print(f"\n{'='*60}")
    print(f"PROCESSING RESUME ID: {resume_id}")
    print(f"{'='*60}")
    
    # Initialize parser
    parser = ResumeParser()
    
    # Initialize recommender (optional)
    recommender = None
    try:
        recommender = SkillRecommender()
        if hasattr(recommender, 'enabled') and recommender.enabled:
            print("✓ Recommender initialized successfully")
        else:
            print("ℹ Recommender initialized but disabled")
            recommender = None
    except Exception as e:
        print(f"⚠ Warning: Could not initialize recommender: {str(e)}")
        recommender = None
    
    # Extract text from resume
    file_path = resume.file.path
    file_ext = os.path.splitext(file_path)[1].lower()
    
    print(f"\nExtracting text from {file_ext} file...")
    
    try:
        if file_ext == '.pdf':
            extracted_text = parser.extract_text_from_pdf(file_path)
        elif file_ext == '.docx':
            extracted_text = parser.extract_text_from_docx(file_path)
        else:
            raise ValueError("Unsupported file format")
        
        print(f"✓ Extracted {len(extracted_text)} characters")
        resume.extracted_text = extracted_text
        
    except Exception as e:
        print(f"✗ Error extracting text: {str(e)}")
        raise
    
    # Get all skills from database
    all_skills = list(Skill.objects.all().values('name', 'category'))
    skill_names = [skill['name'] for skill in all_skills]
    
    print(f"\nMatching against {len(skill_names)} skills in database...")
    
    # Extract skills from resume
    found_skills = parser.extract_skills(extracted_text, skill_names)
    print(f"✓ Found {len(found_skills)} skills in resume")
    if found_skills:
        print(f"  Skills: {', '.join(found_skills[:10])}" + (" ..." if len(found_skills) > 10 else ""))
    
    # If target job role specified, compare with required skills
    if resume.target_job_role:
        print(f"\n{'='*60}")
        print(f"COMPARING WITH JOB ROLE: {resume.target_job_role.name}")
        print(f"{'='*60}")
        
        required_skills = list(JobSkill.objects.filter(
            job_role=resume.target_job_role
        ).values_list('skill__name', flat=True))
        
        print(f"Job requires {len(required_skills)} skills:")
        print(f"  {', '.join(required_skills)}")
        
        matched = list(set(found_skills) & set(required_skills))
        missing = list(set(required_skills) - set(found_skills))
        
        print(f"\n✓ MATCHED: {len(matched)}/{len(required_skills)} skills ({round(len(matched)/len(required_skills)*100 if required_skills else 0, 1)}%)")
        if matched:
            print(f"  {', '.join(matched)}")
        else:
            print(f"  None")
        
        print(f"\n✗ MISSING: {len(missing)}/{len(required_skills)} skills")
        if missing:
            print(f"  {', '.join(missing)}")
        else:
            print(f"  None")
        
        resume.set_matched_skills(matched)
        resume.set_missing_skills(missing)
        
        # Generate recommendations if recommender available
        if recommender and matched:
            print(f"\n{'='*60}")
            print("GENERATING SKILL RECOMMENDATIONS")
            print(f"{'='*60}")
            try:
                # Get all skills with embeddings for recommendations
                all_skills_with_embeddings = []
                for skill in Skill.objects.exclude(name__in=matched):
                    embedding = skill.get_embedding()
                    if embedding:
                        all_skills_with_embeddings.append({
                            'name': skill.name,
                            'embedding': embedding
                        })
                
                print(f"Found {len(all_skills_with_embeddings)} skills with embeddings")
                
                if all_skills_with_embeddings:
                    # Generate recommendations based on matched skills
                    recommendations = recommender.find_similar_skills(
                        user_skills=matched,
                        all_skills_with_embeddings=all_skills_with_embeddings,
                        top_n=5,
                        threshold=0.45
                    )
                    
                    print(f"✓ Generated {len(recommendations)} recommendations:")
                    for rec in recommendations:
                        print(f"  - {rec['skill']}: {rec['similarity']*100:.0f}% match")
                    
                    resume.set_recommended_skills(recommendations)
                else:
                    print("ℹ No skills with embeddings available for recommendations")
                    resume.set_recommended_skills([])
                
            except Exception as e:
                print(f"⚠ Could not generate recommendations: {str(e)}")
                import traceback
                traceback.print_exc()
                resume.set_recommended_skills([])
        else:
            if not recommender:
                print("\nℹ Skipping recommendations (recommender not available)")
            elif not matched:
                print("\nℹ Skipping recommendations (no matched skills)")
            resume.set_recommended_skills([])
    else:
        # No target job - just list found skills
        print(f"\nℹ No target job role specified")
        print(f"Storing {len(found_skills)} found skills")
        resume.set_matched_skills(found_skills)
        resume.set_missing_skills([])
        resume.set_recommended_skills([])
    
    resume.processed = True
    resume.save()
    
    print(f"\n{'='*60}")
    print("✓ RESUME PROCESSING COMPLETE")
    print(f"{'='*60}\n")


@api_view(['GET'])
def get_resume_analysis(request, resume_id):
    """Get analysis results for a processed resume"""
    resume = get_object_or_404(UserResume, id=resume_id)
    
    if not resume.processed:
        return Response(
            {'error': 'Resume is still being processed'},
            status=status.HTTP_202_ACCEPTED
        )
    
    serializer = ResumeAnalysisSerializer(resume)
    return Response(serializer.data)


@api_view(['GET'])
def get_all_skills(request):
    """Get all available skills"""
    skills = Skill.objects.all().order_by('category', 'name')
    serializer = SkillSerializer(skills, many=True)
    
    # Group by category
    grouped = {}
    for skill in serializer.data:
        category = skill['category']
        if category not in grouped:
            grouped[category] = []
        grouped[category].append(skill)
    
    return Response({
        'skills': serializer.data,
        'grouped': grouped,
        'total': len(serializer.data)
    })

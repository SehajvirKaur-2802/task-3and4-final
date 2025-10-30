from django.urls import path, include
from rest_framework.routers import DefaultRouter
from . import views

router = DefaultRouter()
router.register(r'skills', views.SkillViewSet, basename='skill')
router.register(r'job-roles', views.JobRoleViewSet, basename='jobrole')

urlpatterns = [
    path('', include(router.urls)),
    path('upload-resume/', views.upload_resume, name='upload-resume'),
    path('result/<int:resume_id>/', views.get_resume_analysis, name='resume-analysis'),
    path('all-skills/', views.get_all_skills, name='all-skills'),
]

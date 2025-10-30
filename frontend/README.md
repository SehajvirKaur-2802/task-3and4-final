# 🎯 Skill Resume Matcher and Skill Recommender - AI-Powered Career Analysis Platform

<div align="center">

![Version](https://img.shields.io/badge/version-1.0.0-blue.svg)
![Python](https://img.shields.io/badge/python-3.11+-green.svg)
![Django](https://img.shields.io/badge/django-5.0+-darkgreen.svg)
![React](https://img.shields.io/badge/react-18.3+-61dafb.svg)
![TypeScript](https://img.shields.io/badge/typescript-5.8+-blue.svg)
![License](https://img.shields.io/badge/license-MIT-orange.svg)

**An intelligent resume analysis system that uses AI and NLP to match candidate skills with job requirements, providing personalized career recommendations.**

[Demo](#-features) • [Installation](#-installation) • [Usage](#-usage) • [API Docs](#-api-documentation) • [Contributing](#-contributing)

![Screenshot](https://via.placeholder.com/800x400/667eea/ffffff?text=Resume+Skill+Matcher)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Prerequisites](#-prerequisites)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [Usage](#-usage)
- [API Documentation](#-api-documentation)
- [Libraries & Dependencies](#-libraries--dependencies)
- [Troubleshooting](#-troubleshooting)
- [Contributing](#-contributing)
- [License](#-license)
- [Contact](#-contact)

---

## 🌟 Overview

**Skill Resume Matcher and Skill Recommender** is a full-stack web application that leverages artificial intelligence and natural language processing to analyze resumes, extract skills, and provide intelligent job matching with personalized career recommendations.

### What It Does

- 📄 **Resume Parsing**: Extracts text and skills from PDF and DOCX resumes using PyMuPDF and spaCy
- 🎯 **Smart Matching**: Compares resume skills against job requirements with percentage-based scoring
- 🤖 **AI Recommendations**: Suggests complementary skills using SentenceTransformers semantic similarity
- 📊 **Visual Analytics**: Displays interactive match scores, skill gaps, and learning recommendations
- 💼 **Job Management**: Create and manage job roles with categorized skill requirements

### Why This Project?

This project solves the common challenge of efficiently matching candidates to job requirements. It automates the skill assessment process and provides actionable insights for career development, making it valuable for:

- **Job Seekers**: Understand skill gaps and get personalized learning recommendations
- **Recruiters**: Quickly assess candidate fit for open positions
- **Career Counselors**: Provide data-driven career guidance
- **HR Departments**: Streamline resume screening processes

---

## ✨ Features

### Core Functionality

✅ **Resume Upload & Processing**
- Supports PDF and DOCX formats (up to 10MB)
- Automatic text extraction with PyMuPDF and python-docx
- NLP-powered skill identification using spaCy
- Real-time processing feedback with progress indicators

✅ **Intelligent Skill Matching**
- AI-powered skill extraction from resume text
- Semantic similarity analysis using SentenceTransformers
- Percentage-based match calculation
- Detailed skill gap identification

✅ **Job Role Management**
- Create custom job roles with required skills
- Categorize skills (Programming, Framework, Database, Tool, Soft Skill, Other)
- View and manage job library with real-time updates
- Reusable job templates for quick matching

✅ **AI-Powered Recommendations**
- SentenceTransformers-based semantic analysis
- Complementary skill suggestions based on current profile
- Similarity scoring (0-100%)
- Personalized learning paths

✅ **Modern UI/UX**
- Responsive design (mobile-first approach)
- Glassmorphism design effects
- Smooth animations and transitions
- Toast notifications for user feedback
- Real-time progress tracking

---

## 🛠 Tech Stack

### Backend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| **Python** | 3.11+ | Core programming language |
| **Django** | 5.0+ | Web framework for rapid development |
| **Django REST Framework** | 3.14+ | RESTful API creation |
| **SQLite** | 3.40+ | Database (development environment) |
| **PyMuPDF (fitz)** | 1.23+ | PDF text extraction |
| **python-docx** | 1.1+ | DOCX file parsing |
| **spaCy** | 3.7+ | NLP processing and entity recognition |
| **SentenceTransformers** | 2.2+ | AI embeddings for semantic similarity |
| **scikit-learn** | 1.4+ | Cosine similarity calculations |
| **numpy** | 1.26+ | Numerical operations |
| **torch** | 2.2+ | Deep learning backend |

### Frontend Technologies

| Technology | Version | Purpose |
|------------|---------|---------|
| **React** | 18.3+ | UI library for component-based architecture |
| **TypeScript** | 5.8+ | Type-safe JavaScript |
| **Vite** | 5.4+ | Fast build tool and dev server |
| **Shadcn/UI** | Latest | Modern component library |
| **Tailwind CSS** | 3.4+ | Utility-first CSS framework |
| **Axios** | 1.6+ | HTTP client for API calls |
| **React Router** | 6.30+ | Client-side routing |
| **Lucide React** | Latest | Beautiful icon library |
| **Sonner** | 1.7+ | Toast notifications |

---

## 🏗 Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     Client (Browser)                         │
│          React + TypeScript + Tailwind CSS                   │
│                  Shadcn/UI Components                        │
└───────────────────────┬─────────────────────────────────────┘
                        │ HTTP/REST API
                        │ (axios)
┌───────────────────────▼─────────────────────────────────────┐
│                   Django Backend                             │
│  ┌──────────────────────────────────────────────────────┐  │
│  │       Django REST Framework (API Layer)              │  │
│  │  -  CORS handling                                      │  │
│  │  -  Request/Response serialization                    │  │
│  │  -  Authentication & permissions                      │  │
│  └──────────────────────┬───────────────────────────────┘  │
│  ┌──────────────────────▼───────────────────────────────┐  │
│  │  Business Logic Layer                                 │  │
│  │  -  Resume Parser (PyMuPDF, python-docx, spaCy)      │  │
│  │  -  Skill Recommender (SentenceTransformers)         │  │
│  │  -  Matching Algorithm (cosine similarity)            │  │
│  └──────────────────────┬───────────────────────────────┘  │
│  ┌──────────────────────▼───────────────────────────────┐  │
│  │  Data Access Layer (Django ORM)                       │  │
│  │  -  Models: Skill, JobRole, UserResume                │  │
│  │  -  Serializers: Data transformation                  │  │
│  │  -  Database queries & relationships                  │  │
│  └──────────────────────┬───────────────────────────────┘  │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
                  ┌──────────────┐
                  │   SQLite DB   │
                  │  -  Skills     │
                  │  -  Job Roles  │
                  │  -  Resumes    │
                  └──────────────┘
```

---

## 📁 Project Structure

```
SkillMatcherProject/
│
├── backend/                          # Django Backend
│   ├── matcher/                      # Main Django App
│   │   ├── migrations/               # Database migrations
│   │   │   └── __init__.py
│   │   ├── utils/                    # Utility modules
│   │   │   ├── __init__.py
│   │   │   ├── resume_parser.py     # PDF/DOCX parsing logic
│   │   │   └── recommender.py       # AI recommendation engine
│   │   ├── __init__.py
│   │   ├── admin.py                 # Django admin configuration
│   │   ├── apps.py                  # App configuration
│   │   ├── models.py                # Database models (Skill, JobRole, Resume)
│   │   ├── serializers.py           # DRF serializers for API
│   │   ├── urls.py                  # App URL routing
│   │   └── views.py                 # API endpoints (ViewSets, api_view)
│   │
│   ├── skillmatcher/                 # Django Project Settings
│   │   ├── __init__.py
│   │   ├── asgi.py                  # ASGI configuration
│   │   ├── settings.py              # Main project settings
│   │   ├── urls.py                  # Root URL configuration
│   │   └── wsgi.py                  # WSGI configuration
│   │
│   ├── media/                        # User uploaded files
│   │   └── resumes/                 # Resume file storage
│   │
│   ├── venv/                         # Python virtual environment
│   ├── db.sqlite3                    # SQLite database file
│   ├── manage.py                     # Django management CLI
│   └── requirements.txt              # Python dependencies
│
└── frontend/                         # React Frontend
    ├── public/                       # Static assets
    │   ├── favicon.ico
    │   ├── placeholder.svg
    │   └── robots.txt
    │
    ├── src/                          # Source code
    │   ├── components/               # React components
    │   │   └── ui/                   # Shadcn/UI component library
    │   │       ├── button.tsx
    │   │       ├── card.tsx
    │   │       ├── input.tsx
    │   │       ├── select.tsx
    │   │       ├── progress.tsx
    │   │       ├── badge.tsx
    │   │       ├── toast.tsx
    │   │       └── ... (50+ components)
    │   │
    │   ├── hooks/                    # Custom React hooks
    │   │   ├── use-mobile.tsx
    │   │   └── use-toast.ts
    │   │
    │   ├── lib/                      # Utility functions
    │   │   └── utils.ts              # Helper functions
    │   │
    │   ├── pages/                    # Page components
    │   │   ├── Home.tsx              # Resume upload page
    │   │   ├── AddJob.tsx            # Job role management
    │   │   ├── Results.tsx           # Analysis results display
    │   │   └── NotFound.tsx          # 404 error page
    │   │
    │   ├── services/                 # API services
    │   │   └── api.ts                # Axios API client
    │   │
    │   ├── App.tsx                   # Main App component with routing
    │   ├── main.tsx                  # Application entry point
    │   ├── index.css                 # Global styles + Tailwind
    │   └── vite-env.d.ts             # TypeScript environment declarations
    │
    ├── .env                          # Environment variables
    ├── .gitignore                    # Git ignore rules
    ├── components.json               # Shadcn/UI configuration
    ├── eslint.config.js              # ESLint configuration
    ├── index.html                    # HTML entry template
    ├── package.json                  # Node.js dependencies
    ├── postcss.config.js             # PostCSS configuration
    ├── tailwind.config.ts            # Tailwind CSS configuration
    ├── tsconfig.json                 # TypeScript configuration
    ├── tsconfig.app.json             # TypeScript app config
    ├── tsconfig.node.json            # TypeScript Node config
    └── vite.config.ts                # Vite build configuration
```

---

## ⚙️ Prerequisites

### Required Software

Before starting, ensure you have the following installed:

1. **Python 3.11 or higher**
   ```
   python --version  # Should output 3.11.x or higher
   ```

2. **Node.js 18+ and npm**
   ```
   node --version    # Should output 18.x or higher
   npm --version     # Should output 9.x or higher
   ```

3. **pip (Python package manager)**
   ```
   pip --version     # Should be included with Python
   ```

4. **Git** (for cloning the repository)
   ```
   git --version
   ```

### System Requirements

- **Operating System**: Windows 10+, macOS 11+, or Linux (Ubuntu 20.04+)
- **RAM**: Minimum 4GB (8GB recommended for ML model loading)
- **Storage**: 2GB free disk space
- **Internet Connection**: Required for initial setup and model downloads

---

## 🚀 Installation

### Step 1: Clone the Repository

```
git clone https://github.com/yourusername/resume-skill-matcher.git
cd resume-skill-matcher
```

### Step 2: Backend Setup

#### 2.1 Create Python Virtual Environment

```
cd backend

# On Windows
python -m venv venv
venv\Scripts\activate

# On macOS/Linux
python3 -m venv venv
source venv/bin/activate
```

#### 2.2 Install Python Dependencies

```
# Upgrade pip first
pip install --upgrade pip

# Install all dependencies
pip install -r requirements.txt
```

**requirements.txt contents:**
```
Django==5.0.7
djangorestframework==3.14.0
django-cors-headers==4.3.1
PyMuPDF==1.23.26
python-docx==1.1.0
spacy==3.7.4
sentence-transformers==2.2.2
scikit-learn==1.4.2
numpy==1.26.4
torch==2.2.2
transformers==4.38.2
```

#### 2.3 Download spaCy NLP Model

```
python -m spacy download en_core_web_md
```

This downloads the medium English language model (~40MB).

#### 2.4 Setup Database

```
# Create database tables
python manage.py makemigrations
python manage.py migrate
```

#### 2.5 Create Media Directory for File Uploads

```
# Windows
md media\resumes

# macOS/Linux
mkdir -p media/resumes
```

#### 2.6 (Optional) Create Django Admin Superuser

```
python manage.py createsuperuser
# Follow prompts to set username, email, and password
```

#### 2.7 Start Backend Development Server

```
python manage.py runserver
```

✅ Backend should now be running at: [**http://127.0.0.1:8000**](http://127.0.0.1:8000)

---

### Step 3: Frontend Setup

**Open a NEW terminal window** (keep backend running in the first terminal)

#### 3.1 Navigate to Frontend Directory

```
cd frontend
```

#### 3.2 Install Node.js Dependencies

```
npm install
```

This installs all frontend dependencies including React, TypeScript, Vite, and UI libraries.

#### 3.3 Create Environment Variables File

Create a file named `.env` in the `frontend/` directory:

```
# Django Backend API URL
VITE_API_BASE_URL=http://127.0.0.1:8000/api

# API Request Timeout (30 seconds)
VITE_API_TIMEOUT=30000
```

#### 3.4 Start Frontend Development Server

```
npm run dev
```

✅ Frontend should now be running at: [**http://localhost:8080**](http://localhost:8080)

---

### Step 4: Verify Installation

1. **Backend API**: Open http://127.0.0.1:8000/api/
   - You should see the Django REST Framework browsable API interface

2. **Frontend Application**: Open http://localhost:8080
   - You should see the Skill Resume Matcher and Skill Recommender home page with upload interface

3. **Test Upload**: Try uploading a sample PDF/DOCX resume to verify the system works end-to-end

---

## ⚙️ Configuration

### Backend Configuration

**File**: `backend/skillmatcher/settings.py`

```
# CORS Settings (for development)
CORS_ALLOW_ALL_ORIGINS = True  # Only for development
CORS_ALLOWED_ORIGINS = [
    "http://localhost:8080",
    "http://127.0.0.1:8080",
]

# File Upload Settings
FILE_UPLOAD_MAX_MEMORY_SIZE = 10485760  # 10MB
DATA_UPLOAD_MAX_MEMORY_SIZE = 10485760  # 10MB

# Media Files Storage
MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'

# Database (SQLite for development)
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}
```

### Frontend Configuration

**File**: `frontend/vite.config.ts`

```
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  server: {
    port: 8080,
    proxy: {
      // Proxy API requests to Django backend
      '/api': {
        target: 'http://127.0.0.1:8000',
        changeOrigin: true,
        secure: false,
      },
    },
  },
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
});
```

---

## 💻 Usage

### Starting the Application

You need to run **both servers** simultaneously:

**Terminal 1 - Django Backend:**
```
cd backend
# Activate virtual environment
venv\Scripts\activate  # Windows
source venv/bin/activate  # macOS/Linux
# Start server
python manage.py runserver
```

**Terminal 2 - React Frontend:**
```
cd frontend
npm run dev
```

### Using the Application

#### 1. Upload and Analyze Resume

1. Navigate to [**http://localhost:8080**](http://localhost:8080)
2. (Optional) Select a target job role from dropdown
3. Click or drag to upload your PDF/DOCX resume
4. Click "Analyze Match" button
5. Wait for processing (typically 3-10 seconds)
6. View detailed results

#### 2. View Analysis Results

The results page displays:
- **Match Score**: Percentage match with selected job role
- **Matched Skills**: Skills you have that match job requirements (green badges)
- **Missing Skills**: Skills you need to develop (orange badges)
- **AI Recommendations**: Similar skills to learn based on your profile

#### 3. Manage Job Roles

1. Click "Add Job" in navigation
2. Enter job title (e.g., "Senior Full Stack Developer")
3. Add job description
4. Add required skills with categories:
   - Programming Language
   - Framework
   - Database
   - Tool
   - Soft Skill
   - Other
5. Click "Create Job Role"
6. View all saved jobs in the sidebar

### Example Workflow

```
1. Create Job Roles:
   ✅ Full Stack Developer (React, Node.js, MongoDB) - 9 skills
   ✅ Data Scientist (Python, TensorFlow, Pandas) - 12 skills
   ✅ DevOps Engineer (Docker, Kubernetes, AWS) - 10 skills

2. Upload Resume:
   ✅ Select "Full Stack Developer" from dropdown
   ✅ Upload resume.pdf (< 10MB)
   ✅ Wait for AI analysis (5-10 seconds)

3. Review Results:
   ✅ Match Score: 75%
   ✅ Matched: JavaScript, React, Node.js, Express, MongoDB, HTML, CSS
   ✅ Missing: TypeScript, Docker, GraphQL
   ✅ Recommended: Next.js (85% match), Redux (82% match)
```

---

## 📡 API Documentation

### Base URL
```
http://127.0.0.1:8000/api
```

### Authentication
Currently no authentication required (development mode).

### Endpoints

#### 1. Job Roles

**`GET /job-roles/`**
- List all job roles
- **Response**: `{ results: JobRole[] }`

**`POST /job-roles/`**
- Create new job role
- **Request Body**:
  ```
  {
    "name": "Full Stack Developer",
    "description": "Job description here",
    "skills": ["JavaScript", "React", "Node.js"],
    "skill_categories": ["programming", "framework", "framework"]
  }
  ```
- **Response**: `JobRole`

**`GET /job-roles/{id}/`**
- Get specific job role details
- **Response**: `JobRole`

#### 2. Resume Upload

**`POST /upload-resume/`**
- Upload and analyze resume
- **Content-Type**: `multipart/form-data`
- **Form Data**:
  - `file`: Resume file (PDF/DOCX, max 10MB)
  - `target_job_role`: Job role ID (optional)
- **Response**:
  ```
  {
    "message": "Resume uploaded and processed successfully",
    "resume_id": 1
  }
  ```

#### 3. Analysis Results

**`GET /result/{resume_id}/`**
- Get resume analysis results
- **Response**:
  ```
  {
    "id": 1,
    "file_name": "resume.pdf",
    "target_job_name": "Full Stack Developer",
    "matched_skills": ["JavaScript", "React", "Node.js"],
    "missing_skills": ["TypeScript", "Docker"],
    "recommended_skills": [
      {"skill": "Next.js", "similarity": 0.85},
      {"skill": "Redux", "similarity": 0.82}
    ],
    "match_percentage": 75.0
  }
  ```

#### 4. Skills

**`GET /all-skills/`**
- Get all available skills
- **Response**:
  ```
  {
    "skills": [Skill[]],
    "grouped": {"programming": [], "framework": []},
    "total": 50
  }
  ```

### Data Models

**JobRole**
```
{
  id: number;
  name: string;
  description: string;
  skill_count: number;
  skills: JobSkill[];
  created_at: string;
  updated_at: string;
}
```

**ResumeAnalysis**
```
{
  id: number;
  file_name: string;
  target_job_name: string;
  matched_skills: string[];
  missing_skills: string[];
  recommended_skills: {skill: string, similarity: number}[];
  match_percentage: number;
  extracted_text: string;
  uploaded_at: string;
}
```

**Skill**
```
{
  id: number;
  name: string;
  category: 'programming' | 'framework' | 'database' | 'tool' | 'soft_skill' | 'other';
  created_at: string;
}
```

---

## 📚 Libraries & Dependencies

### Backend Libraries

| Library | Version | Purpose & Why Used |
|---------|---------|-------------------|
| **Django** | 5.0+ | Robust web framework with ORM, admin interface, and security features out-of-the-box |
| **DRF** | 3.14+ | Simplifies REST API development with serializers, viewsets, and browsable API |
| **django-cors-headers** | 4.3+ | Handles CORS (Cross-Origin Resource Sharing) to enable frontend-backend communication |
| **PyMuPDF (fitz)** | 1.23+ | Fast and reliable PDF text extraction library |
| **python-docx** | 1.1+ | Parse Microsoft Word DOCX files and extract text content |
| **spaCy** | 3.7+ | Industrial-strength NLP library for text processing and entity recognition |
| **sentence-transformers** | 2.2+ | Generates semantic embeddings for calculating skill similarity using BERT models |
| **scikit-learn** | 1.4+ | Provides cosine similarity calculations for matching algorithms |
| **numpy** | 1.26+ | Essential numerical computing library for array operations in ML |
| **torch** | 2.2+ | PyTorch deep learning framework, backend for SentenceTransformers |
| **transformers** | 4.38+ | Hugging Face library providing pre-trained transformer models |

### Frontend Libraries

| Library | Version | Purpose & Why Used |
|---------|---------|-------------------|
| **React** | 18.3+ | Component-based UI library for building interactive interfaces |
| **TypeScript** | 5.8+ | Adds static typing to JavaScript, preventing runtime errors |
| **Vite** | 5.4+ | Ultra-fast build tool with HMR (Hot Module Replacement) for development |
| **Axios** | 1.6+ | Promise-based HTTP client with interceptors for API calls |
| **React Router** | 6.30+ | Client-side routing for single-page application navigation |
| **Shadcn/UI** | Latest | Accessible, customizable component library built on Radix UI |
| **Tailwind CSS** | 3.4+ | Utility-first CSS framework for rapid UI development |
| **Radix UI** | Latest | Unstyled, accessible component primitives for building design systems |
| **Lucide React** | Latest | Beautiful, consistent icon set with React components |
| **Sonner** | 1.7+ | Elegant toast notification system with animations |
| **class-variance-authority** | 0.7+ | Type-safe component variant styling |
| **clsx** | 2.1+ | Utility for conditionally constructing className strings |
| **tailwind-merge** | 2.6+ | Intelligently merges Tailwind CSS classes to resolve conflicts |

### Why These Technologies?

- **Django + DRF**: Rapid development, built-in security, excellent ORM
- **React + TypeScript**: Type safety, component reusability, large ecosystem
- **spaCy**: Battle-tested NLP library with pre-trained models
- **SentenceTransformers**: State-of-the-art semantic similarity
- **Shadcn/UI**: Modern, accessible components that can be customized
- **Vite**: Significantly faster than Webpack for development

---

## 🐛 Troubleshooting

### Common Issues and Solutions

#### Issue 1: Backend Won't Start

**Error**: `ModuleNotFoundError: No module named 'rest_framework'`

**Solution**:
```
pip install djangorestframework
```

#### Issue 2: spaCy Model Missing

**Error**: `Can't find model 'en_core_web_md'`

**Solution**:
```
python -m spacy download en_core_web_md
```

#### Issue 3: CORS Errors in Browser

**Error**: `Access-Control-Allow-Origin header is missing`

**Solution**: Check `backend/skillmatcher/settings.py`:
```
CORS_ALLOW_ALL_ORIGINS = True  # For development
```

#### Issue 4: Frontend Can't Connect to Backend

**Error**: `Network Error` or `ERR_CONNECTION_REFUSED`

**Solutions**:
1. Verify backend is running on port 8000
2. Check `.env` file has correct API URL: `VITE_API_BASE_URL=http://127.0.0.1:8000/api`
3. Verify proxy configuration in `vite.config.ts`
4. Clear browser cache and restart dev server

#### Issue 5: File Upload Fails (413 Error)

**Error**: `413 Request Entity Too Large`

**Solution**: Increase file size limit in `settings.py`:
```
FILE_UPLOAD_MAX_MEMORY_SIZE = 10485760  # 10MB
DATA_UPLOAD_MAX_MEMORY_SIZE = 10485760
```

#### Issue 6: SentenceTransformers Takes Forever

**Issue**: First skill recommendation takes 30+ seconds

**Explanation**: The model downloads on first use (~300MB)

**Solution**: Pre-download the model:
```
python -c "from sentence_transformers import SentenceTransformer; SentenceTransformer('all-MiniLM-L6-v2')"
```

#### Issue 7: Database Locked Error

**Error**: `database is locked`

**Solution**:
```
# Stop all Django processes
# Delete db.sqlite3
# Recreate database
python manage.py migrate
```

#### Issue 8: Port Already in Use

**Error**: `Error: Address already in use`

**Solution**:
```
# Find and kill process using port 8000
# Windows:
netstat -ano | findstr :8000
taskkill /PID <process_id> /F

# macOS/Linux:
lsof -ti:8000 | xargs kill -9
```

---

## 🔧 Development

### Running Tests

**Backend Tests**:
```
cd backend
python manage.py test
```

**Frontend Tests**:
```
cd frontend
npm run test
```

### Code Quality

**Backend Linting**:
```
# Install flake8
pip install flake8

# Run linter
flake8 .
```

**Frontend Linting**:
```
npm run lint
```

### Database Management

**Create new migration**:
```
python manage.py makemigrations
```

**Apply migrations**:
```
python manage.py migrate
```

**Reset database** (⚠️ deletes all data):
```
python manage.py flush --no-input
```

**Access Django shell**:
```
python manage.py shell
```

**Example shell usage**:
```
from matcher.models import Skill, JobRole

# List all skills
Skill.objects.all()

# Count job roles
JobRole.objects.count()

# Get specific job
job = JobRole.objects.get(name="Full Stack Developer")
print(job.job_skills.all())
```

---

## 🚢 Deployment

### Production Checklist

Backend:
- [ ] Set `DEBUG = False` in settings.py
- [ ] Configure `ALLOWED_HOSTS` with production domain
- [ ] Use PostgreSQL instead of SQLite
- [ ] Generate new `SECRET_KEY`
- [ ] Set up static file serving (AWS S3 or similar)
- [ ] Enable HTTPS only
- [ ] Configure specific CORS origins (no wildcards)
- [ ] Set up environment variables
- [ ] Configure logging (Sentry, Papertrail)
- [ ] Enable security middleware

Frontend:
- [ ] Update API base URL in `.env`
- [ ] Run production build: `npm run build`
- [ ] Optimize images and assets
- [ ] Enable CDN for static files
- [ ] Set up error tracking
- [ ] Configure analytics (optional)

### Deployment Platforms

**Backend Options**:
- **Railway** ⭐ Recommended - Easy deployment, automatic HTTPS
- **Heroku** - Simple with Hobby tier
- **DigitalOcean App Platform** - Good for scaling
- **AWS Elastic Beanstalk** - Enterprise-grade
- **Google Cloud Run** - Serverless option

**Frontend Options**:
- **Vercel** ⭐ Recommended - Optimized for React, free SSL
- **Netlify** - Great for static sites
- **Cloudflare Pages** - Fast global CDN
- **GitHub Pages** - Free hosting
- **AWS S3 + CloudFront** - Scalable static hosting

---

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

### How to Contribute

1. **Fork** the repository
2. **Create** a feature branch:
   ```
   git checkout -b feature/AmazingFeature
   ```
3. **Commit** your changes:
   ```
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push** to the branch:
   ```
   git push origin feature/AmazingFeature
   ```
5. **Open** a Pull Request

### Development Guidelines

- Follow PEP 8 style guide for Python code
- Use TypeScript for all new frontend code
- Write unit tests for new features
- Update documentation for API changes
- Use meaningful commit messages
- Add comments for complex logic

### Code Style

**Python**:
```
# Use 4 spaces for indentation
# Maximum line length: 88 characters
# Use type hints where possible

def calculate_match(resume_skills: List[str], job_skills: List[str]) -> float:
    """Calculate match percentage between resume and job skills."""
    matched = set(resume_skills) & set(job_skills)
    return (len(matched) / len(job_skills)) * 100 if job_skills else 0
```

**TypeScript**:
```
// Use 2 spaces for indentation
// Use interfaces for object types
// Prefer const over let

interface JobRole {
  id: number;
  name: string;
  skills: string[];
}

const calculateMatch = (resumeSkills: string[], jobSkills: string[]): number => {
  const matched = resumeSkills.filter(skill => jobSkills.includes(skill));
  return jobSkills.length > 0 ? (matched.length / jobSkills.length) * 100 : 0;
};
```

---

## 📄 License

This project is licensed under the **MIT License** - see below for details:

```
MIT License

Copyright (c) 2025 Skill Resume Matcher and Skill Recommender

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 👥 Authors & Contributors

- **Sehejvir Kaur Jaggi**

---

## 🙏 Acknowledgments

Special thanks to the open-source community and these amazing projects:

- [Django](https://www.djangoproject.com/) - The web framework for perfectionists with deadlines
- [React](https://react.dev/) - A JavaScript library for building user interfaces
- [Shadcn/UI](https://ui.shadcn.com/) - Beautifully designed component library
- [spaCy](https://spacy.io/) - Industrial-strength Natural Language Processing
- [SentenceTransformers](https://www.sbert.net/) - State-of-the-art text and image embeddings
- [Hugging Face](https://huggingface.co/) - The AI community building the future
- [Tailwind CSS](https://tailwindcss.com/) - A utility-first CSS framework
- [Vite](https://vitejs.dev/) - Next generation frontend tooling

---

### Support

For bugs, feature requests, or questions:
- 🐛 **Bug Reports**: [Open an issue](https://github.com/yourusername/resume-skill-matcher/issues)
- 💡 **Feature Requests**: [Open an issue](https://github.com/yourusername/resume-skill-matcher/issues)
- ❓ **Questions**: [Discussions](https://github.com/yourusername/resume-skill-matcher/discussions)

---

## 📊 Project Status

Current Version: **1.0.0**

- ✅ Resume parsing (PDF/DOCX)
- ✅ Skill extraction with NLP
- ✅ Job role management
- ✅ AI-powered recommendations
- ✅ Modern React UI
- 🚧 User authentication (planned)
- 🚧 Resume history (planned)
- 🚧 PDF report generation (planned)

---

## 🗺 Roadmap

### Version 1.1 (Q2 2025)
- [ ] User authentication & accounts
- [ ] Save analysis history
- [ ] Email notifications
- [ ] PDF report export

### Version 1.2 (Q3 2025)
- [ ] Skill gap visualization charts
- [ ] Learning resource recommendations
- [ ] Job application tracking
- [ ] Mobile app (React Native)

### Version 2.0 (Q4 2025)
- [ ] Multi-language support
- [ ] Advanced analytics dashboard
- [ ] Team collaboration features
- [ ] API for third-party integrations

---

<div align="center">

**⭐ Star this repository if you found it helpful!**
</div>
```

***

**Perfect!** Now just:
1. Copy everything above (including the triple backticks)
2. Create a file named `README.md` in your project root
3. Paste it in
4. Replace `yourusername` with your actual GitHub username
5. Add your contact info
6. Done! 🎉

This README includes everything: installation, usage, API docs, troubleshooting, libraries explanation, and more!

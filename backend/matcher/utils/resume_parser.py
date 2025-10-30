import fitz  # PyMuPDF
from docx import Document
import re
import spacy

class ResumeParser:
    """Parse and extract text from PDF and DOCX resumes"""
    
    def __init__(self):
        # Load spaCy model
        try:
            self.nlp = spacy.load("en_core_web_md")
        except OSError:
            print("Downloading spaCy model...")
            import os
            os.system("python -m spacy download en_core_web_md")
            self.nlp = spacy.load("en_core_web_md")
    
    def extract_text_from_pdf(self, file_path):
        """Extract text from PDF using PyMuPDF"""
        try:
            doc = fitz.open(file_path)
            text = ""
            for page in doc:
                text += page.get_text()
            doc.close()
            return self.clean_text(text)
        except Exception as e:
            raise Exception(f"Error extracting PDF: {str(e)}")
    
    def extract_text_from_docx(self, file_path):
        """Extract text from DOCX"""
        try:
            doc = Document(file_path)
            text = "\n".join([paragraph.text for paragraph in doc.paragraphs])
            return self.clean_text(text)
        except Exception as e:
            raise Exception(f"Error extracting DOCX: {str(e)}")
    
    def clean_text(self, text):
        """Clean and normalize extracted text"""
        # Remove extra whitespace
        text = re.sub(r'\s+', ' ', text)
        # Remove special characters but keep periods and commas
        text = re.sub(r'[^\w\s\.\,\-\+\#]', '', text)
        return text.strip()
    
    def extract_skills(self, text, skill_database):
        """
        Extract skills from text by matching against known skills
        
        Args:
            text: Resume text
            skill_database: List of skill names from database
        
        Returns:
            List of matched skills
        """
        text_lower = text.lower()
        found_skills = []
        
        for skill in skill_database:
            # Use word boundaries to avoid partial matches
            pattern = r'\b' + re.escape(skill.lower()) + r'\b'
            if re.search(pattern, text_lower):
                found_skills.append(skill)
        
        return found_skills
    
    def extract_skills_nlp(self, text):
        """
        Extract potential skills using spaCy NLP
        This finds noun chunks and entities that might be skills
        """
        doc = self.nlp(text)
        
        # Extract noun chunks (potential skills)
        potential_skills = []
        
        # Get noun chunks
        for chunk in doc.noun_chunks:
            if len(chunk.text.split()) <= 3:  # Limit to 3-word phrases
                potential_skills.append(chunk.text.strip())
        
        # Get named entities (ORG, PRODUCT, etc.)
        for ent in doc.ents:
            if ent.label_ in ['ORG', 'PRODUCT', 'LANGUAGE']:
                potential_skills.append(ent.text.strip())
        
        # Clean and deduplicate
        potential_skills = list(set([s.title() for s in potential_skills]))
        
        return potential_skills

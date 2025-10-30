from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np


class SkillRecommender:
    """Recommend similar skills using sentence embeddings and cosine similarity"""
    
    def __init__(self, model_name='all-MiniLM-L6-v2'):
        """
        Initialize with a pre-trained sentence transformer model
        all-MiniLM-L6-v2 is lightweight and efficient (384 dimensions)
        """
        self.enabled = False  # Initialize first to avoid AttributeError
        self.model = None
        
        try:
            print(f"Loading SentenceTransformer model: {model_name}...")
            self.model = SentenceTransformer(model_name)
            self.enabled = True
            print("✓ SentenceTransformer model loaded successfully")
        except Exception as e:
            print(f"⚠ Warning: Could not load SentenceTransformer: {str(e)}")
            print("  Skill recommendations will be disabled")
            self.enabled = False
            self.model = None
    
    def generate_embedding(self, skill_name):
        """Generate embedding vector for a single skill"""
        if not self.enabled or self.model is None:
            return None
        
        try:
            embedding = self.model.encode(skill_name, convert_to_tensor=False)
            return embedding
        except Exception as e:
            print(f"⚠ Error generating embedding for '{skill_name}': {str(e)}")
            return None
    
    def generate_embeddings_batch(self, skill_names):
        """Generate embeddings for multiple skills at once (more efficient)"""
        if not self.enabled or self.model is None:
            return []
        
        try:
            embeddings = self.model.encode(skill_names, convert_to_tensor=False, show_progress_bar=False)
            return embeddings
        except Exception as e:
            print(f"⚠ Error generating batch embeddings: {str(e)}")
            return []
    
    def calculate_similarity(self, embedding1, embedding2):
        """Calculate cosine similarity between two embeddings"""
        if not self.enabled or embedding1 is None or embedding2 is None:
            return 0.0
        
        try:
            # Reshape to 2D array for sklearn
            emb1 = np.array(embedding1).reshape(1, -1)
            emb2 = np.array(embedding2).reshape(1, -1)
            similarity = cosine_similarity(emb1, emb2)[0][0]
            return float(similarity)
        except Exception as e:
            print(f"⚠ Error calculating similarity: {str(e)}")
            return 0.0
    
    def find_similar_skills(self, user_skills, all_skills_with_embeddings, top_n=5, threshold=0.5):
        """
        Find similar skills based on what the user already has
        
        Args:
            user_skills: List of skill names the user has
            all_skills_with_embeddings: List of dicts [{'name': 'Python', 'embedding': [...]}, ...]
            top_n: Number of recommendations to return
            threshold: Minimum similarity score (0-1)
        
        Returns:
            List of recommended skill names with similarity scores
        """
        if not self.enabled or not user_skills or not all_skills_with_embeddings:
            return []
        
        try:
            # Generate embeddings for user skills
            user_embeddings = self.generate_embeddings_batch(user_skills)
            
            if len(user_embeddings) == 0:
                print("⚠ No embeddings generated for user skills")
                return []
            
            # Calculate similarity scores
            recommendations = {}
            
            for skill_data in all_skills_with_embeddings:
                skill_name = skill_data['name']
                
                # Skip if skill is already in user's skills
                if skill_name in user_skills:
                    continue
                
                skill_embedding = skill_data.get('embedding')
                if skill_embedding is None:
                    continue
                
                skill_embedding = np.array(skill_embedding)
                
                # Calculate max similarity with any of the user's skills
                max_similarity = 0
                for user_emb in user_embeddings:
                    similarity = self.calculate_similarity(user_emb, skill_embedding)
                    max_similarity = max(max_similarity, similarity)
                
                # Only add if above threshold
                if max_similarity >= threshold:
                    recommendations[skill_name] = max_similarity
            
            # Sort by similarity score (descending) and return top N
            sorted_recommendations = sorted(
                recommendations.items(), 
                key=lambda x: x[1], 
                reverse=True
            )[:top_n]
            
            return [
                {'skill': skill, 'similarity': round(score, 3)} 
                for skill, score in sorted_recommendations
            ]
            
        except Exception as e:
            print(f"⚠ Error in find_similar_skills: {str(e)}")
            import traceback
            traceback.print_exc()
            return []
    
    def recommend_complementary_skills(self, matched_skills, missing_skills, all_skills, top_n=5):
        """
        Recommend skills that complement what's matched and fill gaps from missing
        
        Args:
            matched_skills: Skills user already has
            missing_skills: Skills required by job but user doesn't have
            all_skills: All available skills with embeddings
            top_n: Number of recommendations
        
        Returns:
            List of recommended skills
        """
        if not self.enabled:
            return []
        
        # Focus more on missing skills
        focus_skills = missing_skills if missing_skills else matched_skills
        
        if not focus_skills:
            return []
        
        return self.find_similar_skills(
            user_skills=matched_skills,
            all_skills_with_embeddings=all_skills,
            top_n=top_n,
            threshold=0.4  # Lower threshold for broader recommendations
        )

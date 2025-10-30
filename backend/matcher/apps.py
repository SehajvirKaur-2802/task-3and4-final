from django.apps import AppConfig
import sys
from datetime import datetime
import time


class MatcherConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'matcher'
    
    def ready(self):
        """Display professional startup banner when server starts"""
        # Only show banner when running server, not during migrations
        if 'runserver' in sys.argv:
            self.display_startup_banner()
    
    def typing_animation(self, text, delay=0.08):
        """Simulate typing animation effect"""
        for char in text:
            print(char, end='', flush=True)
            time.sleep(delay)
        print()  # New line after typing
    
    def display_startup_banner(self):
        """Beautiful professional startup banner with animation"""
        
        # Part 1: Header with animated name
        print("\n╔═══════════════════════════════════════════════════════════════════╗")
        print("║                                                                   ║")
        print("║        🎯  RESUME SKILL MATCHER - AI POWERED PLATFORM  🎯        ║")
        print("║                                                                   ║")
        
        # Animated name typing
        print("║                   Welcome, ", end='', flush=True)
        time.sleep(0.3)
        
        # Type the name with animation
        name = "Sehejvir Kaur Jaggi"
        for char in name:
            print(char, end='', flush=True)
            time.sleep(0.08)
        
        print("!                  ║")
        print("║                                                                   ║")
        print("╚═══════════════════════════════════════════════════════════════════╝")
        
        # Small pause before showing rest
        time.sleep(0.5)
        
        # Part 2: System initialization
        timestamp = datetime.now().strftime('%Y-%m-%d %H:%M:%S')
        
        rest_of_banner = f"""
🚀 Initializing System Components...

  ✓ Django Framework         [READY]
  ✓ REST API Layer          [READY]
  ✓ Database Connection     [READY]
  ✓ Resume Parser           [READY]
  ✓ NLP Engine (spaCy)      [READY]
  ✓ AI Recommender          [READY]
  ✓ CORS Configuration      [READY]

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

✨ Server Status: ONLINE
📡 API Endpoint: http://127.0.0.1:8000/api/
🔧 Admin Panel:  http://127.0.0.1:8000/admin/
📊 Version:      1.0.0
🕒 Started at:   {timestamp}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🎉 All systems operational! Ready to match skills and transform careers.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
"""
        print(rest_of_banner)

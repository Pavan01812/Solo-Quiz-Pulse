import os
import json
from google import genai
from dotenv import load_dotenv

# Load the API key from the .env file
load_dotenv()
client = genai.Client(api_key=os.getenv("GEMINI_API_KEY"))

def generate_batch(domain, difficulty=1):
    diff_mapping = {1: "Easy (Basic concepts)", 2: "Medium (Applied knowledge)", 3: "Hard (Expert nuances)"}
    level = diff_mapping.get(difficulty, "Medium")
    
    prompt = f"""You are an AI Game Master. Generate 5 multiple-choice questions about: {domain}.
    The difficulty must be strictly: {level}.
    Respond ONLY with a raw JSON array. Do not include markdown formatting.
    Format exactly like this:
    [
        {{"question": "What is the capital of France?", "options": ["London", "Berlin", "Paris", "Madrid"], "answer": "Paris"}}
    ]"""
    
    try:
        response = client.models.generate_content(
            model='gemini-2.5-flash', 
            contents=prompt
        )
        
        raw_text = response.text.strip()
        if raw_text.startswith("```json"): 
            raw_text = raw_text[7:-3].strip()
        elif raw_text.startswith("```"): 
            raw_text = raw_text[3:-3].strip()
            
        return json.loads(raw_text)
    except Exception as e:
        print(f"AI Error: {e}")
        return [{"question": f"API Error: {str(e)[:30]}", "options": ["A", "B", "C", "D"], "answer": "A"}]
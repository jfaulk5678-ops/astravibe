import json
import os
from http.server import BaseHTTPRequestHandler
import google.generativeai as genai
# import swisseph as swe  # (will enable once calculations are wired up)

class handler(BaseHTTPRequestHandler):
    def do_POST(self):
        # 1. Parse JSON from the incoming request
        content_length = int(self.headers['Content-Length'])
        post_data = self.rfile.read(content_length)
        body = json.loads(post_data.decode('utf-8'))
        
        # Expecting date, time, location
        date = body.get('date')
        time = body.get('time')
        location = body.get('location')

        if not date or not time or not location:
            self.send_response(400)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({'error': 'Missing birth data parameters'}).encode('utf-8'))
            return

        try:
            # 2. Check API Key
            api_key = os.environ.get("GEMINI_API_KEY")
            if not api_key:
                raise ValueError("Server missing GEMINI_API_KEY")
            
            genai.configure(api_key=api_key)
            
            # --- FUTURE: Calculate exact planetary positions with PySwissEph here ---
            # calculated_positions = run_ephemeris(date, time, location)
            
            # 3. Request dynamic synthesis from Gemini
            model = genai.GenerativeModel('gemini-1.5-pro-latest')
            prompt = f"""
            You are a master psychological astrologer. The user was born on {date} at {time} in {location}.
            Ignore the math for now (we'll provide exact planets later). Just provide a psychological analysis structure.
            Return a JSON object with this exact structure:
            {{
                "core_identity": {{"title": "The Strategic Observer", "sign": "Placeholder"}},
                "emotional_driver": {{"title": "The Analytical Optimizer", "sign": "Placeholder"}},
                "first_impression": {{"title": "The Natural Leader", "sign": "Placeholder"}},
                "professional_briefing": "A 2 sentence summary of their career edge."
            }}
            """
            
            response = model.generate_content(prompt)
            # Find the JSON block in the response
            response_text = response.text
            start_index = response_text.find('{')
            end_index = response_text.rfind('}') + 1
            json_str = response_text[start_index:end_index]
            
            synthesized_data = json.loads(json_str)

            # 4. Respond to frontend
            self.send_response(200)
            self.send_header('Content-type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*') # Quick CORS
            self.end_headers()
            self.wfile.write(json.dumps(synthesized_data).encode('utf-8'))
            
        except Exception as e:
            self.send_response(500)
            self.send_header('Content-type', 'application/json')
            self.end_headers()
            self.wfile.write(json.dumps({'error': str(e)}).encode('utf-8'))

    # Handle CORS preflight
    def do_OPTIONS(self):
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()

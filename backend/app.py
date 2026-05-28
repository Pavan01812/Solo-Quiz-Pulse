from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3
from ai_generator import generate_batch

app = Flask(__name__)
# Enable CORS so our React frontend can talk to this API
CORS(app)

def init_db():
    """Initializes the SQLite database to store player stats."""
    conn = sqlite3.connect('nexus.db')
    c = conn.cursor()
    c.execute('''CREATE TABLE IF NOT EXISTS stats 
                 (id INTEGER PRIMARY KEY, games_played INTEGER, total_xp INTEGER, high_score INTEGER)''')
    
    # Create the initial row if the database is brand new
    c.execute('SELECT * FROM stats')
    if not c.fetchone():
        c.execute('INSERT INTO stats (games_played, total_xp, high_score) VALUES (0, 0, 0)')
        
    conn.commit()
    conn.close()

init_db()

@app.route('/api/stats', methods=['GET', 'POST'])
def handle_stats():
    """Handles fetching and updating the player's lifetime stats."""
    conn = sqlite3.connect('nexus.db')
    c = conn.cursor()
    
    if request.method == 'GET':
        c.execute('SELECT games_played, total_xp, high_score FROM stats WHERE id=1')
        row = c.fetchone()
        conn.close()
        return jsonify({"games_played": row[0], "total_xp": row[1], "high_score": row[2]})
        
    else:
        # POST method to update stats after a game ends
        data = request.json
        c.execute('SELECT high_score FROM stats WHERE id=1')
        current_high = c.fetchone()[0]
        new_high = max(current_high, data.get('score', 0))
        
        c.execute('''UPDATE stats SET 
                     games_played = games_played + 1, 
                     total_xp = total_xp + ?, 
                     high_score = ? 
                     WHERE id=1''', (data.get('xp', 0), new_high))
        conn.commit()
        conn.close()
        return jsonify({"success": True, "high_score": new_high})

@app.route('/api/generate', methods=['POST'])
def generate():
    """Endpoint for React to request a new batch of AI questions."""
    data = request.json
    questions = generate_batch(data.get('domain', 'General'), data.get('difficulty', 1))
    return jsonify({"questions": questions})

if __name__ == '__main__':
    print("SOLO QUIZ PULSE API starting on port 5000...")
    app.run(debug=True, port=5000)
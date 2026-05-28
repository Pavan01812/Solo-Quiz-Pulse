import React, { useState, useEffect } from 'react'
import Dashboard from './components/Dashboard'
import Arena from './components/Arena'

export default function App() {
  const [phase, setPhase] = useState('Dashboard');
  const [stats, setStats] = useState({ games_played: 0, total_xp: 0, high_score: 0 });
  const [gameData, setGameData] = useState({ domain: '', questions: [] });
  const [finalScore, setFinalScore] = useState(0);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const res = await fetch('http://localhost:5000/api/stats');
      const data = await res.json();
      setStats(data);
    } catch (err) {
      console.error('API Offline. Please start the Flask server.');
    }
  };

  const startRun = async (domain) => {
    setPhase('Loading');
    try {
      const res = await fetch('http://localhost:5000/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ domain: domain, difficulty: 1 })
      });
      const data = await res.json();

      setGameData({ domain, questions: data.questions });
      setPhase('Arena');
    } catch (err) {
      alert('Failed to connect to AI server. Make sure Python is running.');
      setPhase('Dashboard');
    }
  };

  const endGame = async (score) => {
    setFinalScore(score);
    setPhase('GameOver');

    try {
      await fetch('http://localhost:5000/api/stats', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ score: score, xp: Math.floor(score / 10) })
      });
      fetchStats();
    } catch (err) {
      console.error('Could not save stats.');
    }
  };

  return (
    <div className="min-h-screen font-sans p-6 text-white bg-slate-950">
      {phase === 'Dashboard' && <Dashboard stats={stats} onStart={startRun} />}

      {phase === 'Loading' && (
        <div className="flex flex-col items-center justify-center min-h-[80vh]">
          <h1 className="text-4xl text-cyan-400 font-bold mb-4 animate-pulse">Summoning AI Game Master...</h1>
          <p className="text-slate-400">Forging your custom arena...</p>
        </div>
      )}

      {phase === 'Arena' && <Arena gameData={gameData} onEnd={endGame} />}

      {phase === 'GameOver' && (
        <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
          <h1 className="text-7xl text-red-500 font-black tracking-tighter mb-4 uppercase">Run Terminated</h1>
          <p className="text-3xl text-slate-300 mb-2">Final Score</p>
          <p className="text-6xl text-yellow-500 font-bold mb-10">{finalScore} <span className="text-2xl">pts</span></p>
          <button
            onClick={() => setPhase('Dashboard')}
            className="bg-cyan-500 hover:bg-cyan-400 transition-all text-slate-950 px-10 py-4 rounded-xl font-bold text-xl"
          >
            Return to Base
          </button>
        </div>
      )}
    </div>
  );
}
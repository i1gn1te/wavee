import { useState, useEffect } from 'react';
import { testConnection } from './services/api';

function App() {
  const [backendStatus, setBackendStatus] = useState('checking');

  useEffect(() => {
    const testBackend = async () => {
      try {
        await testConnection();
        setBackendStatus('connected');
      } catch (error) {
        setBackendStatus('disconnected');
      }
    };
    testBackend();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 via-cyan-500 to-purple-600">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-bold text-white mb-4">
            🌊 Wavee
          </h1>
          <p className="text-xl text-white/90">
            Your Music Review & Playlist Platform
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-white hover: bg-white/20 transition">
            <div className="text-4xl mb-4">⭐</div>
            <h3 className="text-xl font-bold mb-2">Review Music</h3>
            <p className="text-white/80">
              Rate and review your favorite tracks
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-white hover:bg-white/20 transition">
            <div className="text-4xl mb-4">🎲</div>
            <h3 className="text-xl font-bold mb-2">Discover</h3>
            <p className="text-white/80">
              Find new music based on preferences
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-xl p-6 text-white hover:bg-white/20 transition">
            <div className="text-4xl mb-4">🎧</div>
            <h3 className="text-xl font-bold mb-2">Playlists</h3>
            <p className="text-white/80">
              Generate personalized playlists
            </p>
          </div>
        </div>

        <div className="text-center mt-16">
          <button className="bg-white text-blue-600 font-bold py-4 px-8 rounded-full text-lg hover:bg-blue-50 transition shadow-xl">
            Get Started with Spotify
          </button>
        </div>

        <div className="mt-16 max-w-md mx-auto bg-white rounded-lg shadow-xl p-6">
          <h3 className="text-lg font-bold text-gray-800 mb-2">
            System Status
          </h3>
          <div className="flex items-center justify-between">
            <span className="text-gray-600">Frontend</span>
            <span className="text-green-600 font-semibold">✓ Running</span>
          </div>
          <div className="flex items-center justify-between mt-2">
            <span className="text-gray-600">Backend</span>
            <span className={`font-semibold ${
              backendStatus === 'connected' ? 'text-green-600' : 
              backendStatus === 'checking' ? 'text-yellow-600' : 
              'text-red-600'
            }`}>
              {backendStatus === 'connected' ? '✓ Connected' : 
               backendStatus === 'checking' ? '○ Checking.. .' : 
               '✗ Disconnected'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
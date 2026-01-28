import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyStats } from '../services/api';

function Dashboard({ user }) {
  const [stats, setStats] = useState({ total_reviews: 0, average_rating: null });

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const data = await getMyStats();
      setStats(data);
    } catch (error) {
      console.error('Failed to load stats:', error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">
                Cześć, {user.display_name}! 👋
              </h1>
              <p className="text-gray-400 mt-1">Oto Twój muzyczny przegląd</p>
            </div>
            <Link
              to="/discover"
              className="px-4 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition"
            >
              Odkryj nowe utwory
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-900 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-xl">⭐</span>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stats.total_reviews}</p>
                  <p className="text-sm text-gray-400">Recenzji</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-900 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-xl">📈</span>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">{stats.average_rating?.toFixed(1) || '-'}</p>
                  <p className="text-sm text-gray-400">Śr. ocena</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-900 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-xl">🎵</span>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">12</p>
                  <p className="text-sm text-gray-400">Utworów</p>
                </div>
              </div>
            </div>
            <div className="bg-gray-900 rounded-xl p-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                  <span className="text-xl">🎧</span>
                </div>
                <div>
                  <p className="text-2xl font-bold text-white">5</p>
                  <p className="text-sm text-gray-400">Artystów</p>
                </div>
              </div>
            </div>
          </div>
          <section>
            <div className="grid md:grid-cols-3 gap-4">
            <Link 
              to="/discover" 
              className="group relative overflow-hidden bg-gradient-to-r from-blue-500 to-purple-500 text-white p-6 rounded-2xl hover:shadow-xl transition-all"
            >
              <div className="relative z-10">
                <span className="text-4xl">🎲</span>
                <h3 className="text-xl font-bold mt-3">Discover</h3>
                <p className="text-white/80 mt-1">Random track</p>
              </div>
            </Link>
            
            <Link 
              to="/tracks" 
              className="group relative overflow-hidden bg-gradient-to-r from-green-500 to-teal-500 text-white p-6 rounded-2xl hover:shadow-xl transition-all"
            >
              <div className="relative z-10">
                <span className="text-4xl">📚</span>
                <h3 className="text-xl font-bold mt-3">Library</h3>
                <p className="text-white/80 mt-1">Browse all tracks</p>
              </div>
            </Link>
            
            <Link 
              to="/reviews" 
              className="group relative overflow-hidden bg-gradient-to-r from-orange-400 to-pink-500 text-white p-6 rounded-2xl hover:shadow-xl transition-all"
            >
              <div className="relative z-10">
                <span className="text-4xl">📝</span>
                <h3 className="text-xl font-bold mt-3">Reviews</h3>
                <p className="text-white/80 mt-1">Your reviews</p>
              </div>
            </Link>
          </div>
          </section>
          <section className="bg-gray-900/30 rounded-xl p-6 border border-gray-800">
            <h2 className="text-xl font-semibold text-white mb-4">Jak korzystać z Wavee?</h2>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  1
                </div>
                <p className="text-gray-300">Przejdź do <span className="text-primary-400"><a href="/discover">Discover</a></span> aby znaleźć nowe utwory</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  2
                </div>
                <p className="text-gray-300">Ustaw preferencje (energia, tempo, nastrój)</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  3
                </div>
                <p className="text-gray-300">Oceń utwory od 1-5 gwiazdek</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 bg-primary-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  4
                </div>
                <p className="text-gray-300">Przeglądaj swoje recenzje w sekcji <span className="text-primary-400"><a href="/reviews">Recenzje</a></span></p>
              </div>
            </div>
          </section>

        </div>
      </div>
    </div>
  );
}

export default Dashboard;

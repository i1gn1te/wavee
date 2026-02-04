import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { useState, useEffect } from 'react';
import { getCurrentUser, logout } from './services/api';
import Navbar from './components/layout/Navbar';
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Discover from './pages/Discover';
import MyReviews from './pages/MyReviews';
import Search from './pages/Search';
import TrackDetail from './pages/TrackDetail';
import AllTracks from './pages/AllTracks';
import PlaylistGenerator from './pages/PlaylistGenerator';
import Profile from './pages/Profile';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const userData = await getCurrentUser();
      setUser(userData);
    } catch (error) {
      setUser(null);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = () => {
    checkAuth();
  };

  const handleLogout = async () => {
    try {
      await logout();
      setUser(null);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const openLogoutModal = () => setShowLogoutConfirm(true);
  const closeLogoutModal = () => setShowLogoutConfirm(false);
  const confirmLogout = async () => {
    setShowLogoutConfirm(false);
    await handleLogout();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="text-2xl">🌊 Loading...</div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      {user && <Navbar user={user} onLogoutClick={openLogoutModal} />}

      <Routes>
        <Route 
          path="/search" 
          element={user ? <Search /> : <Navigate to="/" />} 
        />
        <Route 
          path="/track/:id" 
          element={user ? <TrackDetail /> : <Navigate to="/" />} 
        />
        <Route 
          path="/tracks" 
          element={user ? <AllTracks /> : <Navigate to="/" />} 
        />
        <Route 
          path="/" 
          element={user ? <Navigate to="/dashboard" /> : <Home onLogin={handleLogin} />} 
        />
        <Route 
          path="/dashboard" 
          element={user ? <Dashboard user={user} /> : <Navigate to="/" />} 
        />
        <Route 
          path="/discover" 
          element={user ? <Discover /> : <Navigate to="/" />} 
        />
        <Route 
          path="/reviews" 
          element={user ? <MyReviews /> : <Navigate to="/" />} 
        />
        <Route 
          path="/playlists" 
          element={user ? <PlaylistGenerator /> : <Navigate to="/" />} 
        />
        <Route 
          path="/profile" 
          element={user ? <Profile user={user} onUserUpdate={setUser} onLogout={handleLogout} /> : <Navigate to="/" />} 
        />
      </Routes>

      {/* Logout confirmation modal - global */}
      {showLogoutConfirm && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-[1000]"
          style={{
            animation: 'fadeIn 0.2s ease-out'
          }}
        >
          <div 
            className="bg-gray-800 rounded-xl p-6 max-w-sm mx-4 border border-gray-700 shadow-xl"
            style={{
              animation: 'slideIn 0.3s ease-out',
              animationFillMode: 'both'
            }}
          >
            <div className="text-center">
              <div className="w-12 h-12 mx-auto mb-4 bg-red-500/20 rounded-full flex items-center justify-center">
                <span className="text-red-400 text-2xl">🚪</span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Logout</h3>
              <p className="text-gray-300 mb-6">Are you sure you want to logout?</p>
              <div className="flex gap-3 justify-center">
                <button
                  onClick={closeLogoutModal}
                  className="px-4 py-2 bg-gray-700 hover:bg-gray-600 text-white rounded-lg transition"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmLogout}
                  className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition"
                >
                  Logout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideIn {
          from {
            opacity: 0;
            transform: translateY(-20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }
      `}</style>
    </BrowserRouter>
  );
}

export default App;
import { Link, useLocation } from 'react-router-dom';
function Navbar({ user, onLogoutClick }) {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;
  return (
    <nav className="sticky top-0 z-50 bg-gray-900/80 backdrop-blur-lg border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-lg">🎵</span>
            </div>
            <span className="text-xl font-bold text-white">Wavee</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            <Link 
              to="/dashboard" 
              className={`flex items-center gap-2 transition ${
                isActive('/dashboard') ? 'text-white' : 'text-gray-300 hover:text-white'
              }`}
            >
              📊 Dashboard
            </Link>
            <Link 
              to="/search" 
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                isActive('/search') 
                ? 'bg-green-100 text-green-600' 
                : 'text-gray-600 hover:bg-gray-100'
              }`}
            >
            🔍 Search
            </Link>
            <Link 
              to="/discover" 
              className={`flex items-center gap-2 transition ${
                isActive('/discover') ? 'text-white' : 'text-gray-300 hover:text-white'
              }`}
            >
              🎲 Discover
            </Link>
            <Link 
              to="/reviews" 
              className={`flex items-center gap-2 transition ${
                isActive('/reviews') ? 'text-white' : 'text-gray-300 hover:text-white'
              }`}
            >
              ⭐ Reviews
            </Link>
            <Link 
              to="/playlists" 
              className={`flex items-center gap-2 transition ${
                isActive('/playlists') ? 'text-white' : 'text-gray-300 hover:text-white'
              }`}
            >
              🎧 Playlists
            </Link>
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-4">
            <Link 
              to="/profile"
              className="flex items-center gap-2 text-gray-300 hover:text-white transition"
            >
              <div className="w-8 h-8 bg-gradient-to-br from-primary-400 to-primary-600 rounded-full flex items-center justify-center text-white font-bold">
                {user.display_name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <span className="text-sm hidden sm:inline">{user.display_name}</span>
            </Link>
            <button 
              onClick={onLogoutClick}
              className="text-gray-400 hover:text-white transition"
            >
              <img id="logout" src="/logoutIcon1.png" alt="Logout" style={{ width: '28px', height: '28px' }}/>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;

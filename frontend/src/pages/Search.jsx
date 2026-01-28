import { useState } from 'react';
import { searchTracks, getAllTracks } from '../services/api';
import { Link } from 'react-router-dom';

function Search() {
  const [query, setQuery] = useState('');
  const [tracks, setTracks] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    
    if (query.trim().length < 2) {
      setError('Enter at least 2 characters');
      return;
    }
    
    setLoading(true);
    setSearched(true);
    setError('');
    
    try {
      const results = await searchTracks(query);
      setTracks(results);
    } catch (err) {
      console.error('Search failed:', err);
      setError('Search failed. Try again.');
    } finally {
      setLoading(false);
    }
  };

  const loadAll = async () => {
    setLoading(true);
    setSearched(true);
    setQuery('');
    setError('');
    
    try {
      const results = await getAllTracks();
      setTracks(results);
    } catch (err) {
      console.error('Failed to load:', err);
      setError('Failed to load tracks.');
    } finally {
      setLoading(false);
    }
  };

  const formatDuration = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Search <span className="gradient-text">Music</span> 🔍
          </h1>
          <p className="text-gray-500">Find tracks by name, artist, album or genre</p>
        </div>
        
        {/* Search Bar */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 animate-fade-in" style={{animationDelay: '0.1s'}}>
          <form onSubmit={handleSearch}>
            <div className="flex flex-col md:flex-row gap-3">
              <input
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setError('');
                }}
                placeholder="Search for tracks, artists, albums..."
                className="flex-grow px-6 py-4 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 transition-colors text-lg"
              />
              <button
                type="submit"
                disabled={loading}
                className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold px-8 py-4 rounded-xl hover:opacity-90 transition-all disabled:opacity-50 shadow-lg whitespace-nowrap"
              >
                {loading ? '⏳ Searching...' : '🔍 Search'}
              </button>
              <button
                type="button"
                onClick={loadAll}
                disabled={loading}
                className="bg-gray-600 text-white font-bold px-6 py-4 rounded-xl hover:bg-gray-700 transition-all disabled:opacity-50 whitespace-nowrap"
              >
                📚 All Tracks
              </button>
            </div>
          </form>

          {/* Error message */}
          {error && (
            <div className="mt-4 bg-red-50 border border-red-200 text-red-600 p-3 rounded-lg">
              ⚠️ {error}
            </div>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4 animate-pulse-slow">🎵</div>
            <p className="text-2xl text-gray-600 font-medium">Searching...</p>
          </div>
        )}

        {/* No results */}
        {!loading && searched && tracks.length === 0 && (
          <div className="bg-white rounded-2xl shadow-lg p-16 text-center animate-fade-in">
            <div className="text-7xl mb-6">😢</div>
            <h3 className="text-2xl font-bold text-gray-700 mb-3">No tracks found</h3>
            <p className="text-gray-500 mb-6">Try a different search term or browse all tracks</p>
            <button
              onClick={loadAll}
              className="bg-blue-500 text-white font-bold px-8 py-3 rounded-xl hover:bg-blue-600 transition-all"
            >
              📚 Browse All Tracks
            </button>
          </div>
        )}

        {/* Results */}
        {!loading && tracks.length > 0 && (
          <div className="animate-fade-in">
            <div className="flex justify-between items-center mb-6">
              <p className="text-gray-600 text-lg">
                Found <strong className="text-blue-600">{tracks.length}</strong> track{tracks.length !== 1 ? 's' : ''}
              </p>
              {query && (
                <button
                  onClick={() => {
                    setQuery('');
                    setSearched(false);
                    setTracks([]);
                  }}
                  className="text-gray-500 hover:text-blue-600 font-medium transition-colors"
                >
                  ✕ Clear search
                </button>
              )}
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {tracks.map((track, index) => (
                <Link
                  key={track.id}
                  to={`/track/${track.id}`}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all group animate-fade-in"
                  style={{animationDelay: `${index * 0.05}s`}}
                >
                  {/* Album Cover */}
                  <div className="relative overflow-hidden">
                    <img
                      src={track.image_url}
                      alt={track.album}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                      <span className="text-white text-sm">
                        ⏱️ {formatDuration(track.duration_ms)}
                      </span>
                    </div>
                  </div>
                  
                  {/* Track Info */}
                  <div className="p-4">
                    <h3 className="font-bold text-gray-800 truncate group-hover:text-blue-600 transition-colors text-lg">
                      {track.name}
                    </h3>
                    <p className="text-gray-500 text-sm truncate mt-1">{track.artist}</p>
                    <p className="text-gray-400 text-xs truncate mt-1">{track.album}</p>
                    
                    {/* Audio Features Mini */}
                    <div className="flex justify-between text-xs text-gray-400 mt-3 pt-3 border-t border-gray-100">
                      <span title="Energy">⚡ {Math.round(track.audio_features.energy * 100)}%</span>
                      <span title="Danceability">💃 {Math.round(track.audio_features.danceability * 100)}%</span>
                      <span title="Tempo">🎵 {track.audio_features.tempo}</span>
                    </div>
                    
                    {/* Genres */}
                    <div className="flex flex-wrap gap-1 mt-3">
                      {track.genres.slice(0, 2).map(genre => (
                        <span key={genre} className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 px-2 py-1 rounded-full text-xs font-medium">
                          {genre}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Empty state */}
        {!searched && !loading && (
          <div className="bg-white rounded-2xl shadow-lg p-16 text-center animate-fade-in" style={{animationDelay: '0.2s'}}>
            <div className="text-7xl mb-6">🎵</div>
            <h3 className="text-2xl font-bold text-gray-700 mb-3">Start Searching</h3>
            <p className="text-gray-500 mb-8 max-w-md mx-auto">
              Enter a track name, artist, or album above, or browse all tracks
            </p>
            <button
              onClick={loadAll}
              className="bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold px-10 py-4 rounded-xl hover:opacity-90 transition-all shadow-lg"
            >
              📚 Browse All Tracks
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Search;
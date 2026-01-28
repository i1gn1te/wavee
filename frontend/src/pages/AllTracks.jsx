import { useState, useEffect } from 'react';
import { getAllTracks, getGenres } from '../services/api';
import { Link } from 'react-router-dom';

function AllTracks() {
  const [tracks, setTracks] = useState([]);
  const [filteredTracks, setFilteredTracks] = useState([]);
  const [genres, setGenres] = useState([]);
  const [selectedGenre, setSelectedGenre] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    filterAndSort();
  }, [tracks, selectedGenre, sortBy]);

  const loadData = async () => {
    setLoading(true);
    setError('');
    
    try {
      const [tracksData, genresData] = await Promise.all([
        getAllTracks(),
        getGenres()
      ]);
      setTracks(tracksData);
      setGenres(genresData);
    } catch (err) {
      console.error('Failed to load:', err);
      setError('Failed to load library');
    } finally {
      setLoading(false);
    }
  };

  const filterAndSort = () => {
    let result = [...tracks];

    // Filter by genre
    if (selectedGenre) {
      result = result.filter(track => 
        track.genres.some(g => g.toLowerCase() === selectedGenre.toLowerCase())
      );
    }

    // Sort
    if (sortBy === 'name') {
      result.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === 'artist') {
      result.sort((a, b) => a.artist.localeCompare(b.artist));
    } else if (sortBy === 'tempo') {
      result.sort((a, b) => b.audio_features.tempo - a.audio_features.tempo);
    }

    setFilteredTracks(result);
  };

  const formatDuration = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4 animate-pulse-slow">📚</div>
          <p className="text-2xl text-gray-600 font-medium">Loading library...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <div className="text-6xl mb-4">😢</div>
          <h3 className="text-2xl font-bold text-gray-700 mb-3">{error}</h3>
          <button
            onClick={loadData}
            className="bg-blue-500 text-white font-bold px-8 py-3 rounded-xl hover:bg-blue-600"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Music <span className="gradient-text">Library</span> 📚
          </h1>
          <p className="text-gray-500">Browse and filter {tracks.length} tracks</p>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8 animate-fade-in" style={{animationDelay: '0.1s'}}>
          <div className="grid md:grid-cols-2 gap-4 mb-4">
            
            {/* Genre filter */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                🎸 Filter by Genre
              </label>
              <select
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="w-full p-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 cursor-pointer transition-colors"
              >
                <option value="">All Genres ({tracks.length} tracks)</option>
                {genres.map(genre => {
                  const count = tracks.filter(t => t.genres.includes(genre)).length;
                  return (
                    <option key={genre} value={genre}>
                      {genre.charAt(0).toUpperCase() + genre.slice(1)} ({count})
                    </option>
                  );
                })}
              </select>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-gray-700 font-semibold mb-2">
                🔄 Sort by
              </label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full p-3 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 cursor-pointer transition-colors"
              >
                <option value="name">Track Name (A-Z)</option>
                <option value="artist">Artist Name (A-Z)</option>
                <option value="tempo">Tempo (Highest first)</option>
              </select>
            </div>
          </div>

          {/* Active filters */}
          {selectedGenre && (
            <div className="flex items-center gap-2">
              <span className="text-sm text-gray-600">Active filter:</span>
              <button
                onClick={() => setSelectedGenre('')}
                className="bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-200 transition-colors flex items-center gap-2"
              >
                {selectedGenre}
                <span className="text-blue-400">✕</span>
              </button>
            </div>
          )}
        </div>

        {/* Results count */}
        <div className="flex justify-between items-center mb-6">
          <p className="text-gray-600 text-lg">
            Showing <strong className="text-blue-600">{filteredTracks.length}</strong> of {tracks.length} tracks
          </p>
        </div>

        {/* Tracks grid */}
        {filteredTracks.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredTracks.map((track, index) => (
              <Link
                key={track.id}
                to={`/track/${track.id}`}
                className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all group animate-fade-in"
                style={{animationDelay: `${index * 0.03}s`}}
              >
                {/* Album cover */}
                <div className="relative overflow-hidden">
                  <img
                    src={track.image_url}
                    alt={track.album}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="text-white text-5xl">▶️</span>
                  </div>
                  <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded">
                    {formatDuration(track.duration_ms)}
                  </div>
                </div>

                {/* Info */}
                <div className="p-4">
                  <h3 className="font-bold text-gray-800 truncate group-hover:text-blue-600 transition-colors text-lg">
                    {track.name}
                  </h3>
                  <p className="text-gray-500 text-sm truncate mt-1">{track.artist}</p>
                  
                  {/* Audio features */}
                  <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-gray-100">
                    <div className="text-center">
                      <div className="text-xs text-gray-400">Energy</div>
                      <div className="text-sm font-bold text-blue-600">
                        {Math.round(track.audio_features.energy * 100)}%
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-gray-400">Dance</div>
                      <div className="text-sm font-bold text-purple-600">
                        {Math.round(track.audio_features.danceability * 100)}%
                      </div>
                    </div>
                    <div className="text-center">
                      <div className="text-xs text-gray-400">BPM</div>
                      <div className="text-sm font-bold text-pink-600">
                        {track.audio_features.tempo}
                      </div>
                    </div>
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
        ) : (
          <div className="bg-white rounded-2xl shadow-lg p-16 text-center animate-fade-in">
            <div className="text-7xl mb-6">🎵</div>
            <h3 className="text-2xl font-bold text-gray-700 mb-3">No tracks found</h3>
            <p className="text-gray-500 mb-6">Try changing your filters</p>
            <button
              onClick={() => setSelectedGenre('')}
              className="bg-blue-500 text-white font-bold px-8 py-3 rounded-xl hover:bg-blue-600 transition-all"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default AllTracks;
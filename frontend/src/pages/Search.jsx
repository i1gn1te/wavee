import { useState, useEffect } from 'react';
import { getAllTracks } from '../services/api';
import { Link } from 'react-router-dom';

// Local data in case API is not working
const localTracks = [
  // American Rap - 10 tracks
  {
    id: "track_1",
    name: "Lose Yourself",
    artist: "Eminem",
    album: "8 Mile Soundtrack",
    duration_ms: 326000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273726d48d93d02e1271774f023",
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 87, energy: 0.72, danceability: 0.75, valence: 0.37 }
  },
  {
    id: "track_2",
    name: "HUMBLE.",
    artist: "Kendrick Lamar",
    album: "DAMN.",
    duration_ms: 177000,
    image_url: "https://i.scdn.co/image/ab67616d0000b2738b52c6b9bc4e43d873869699",
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 150, energy: 0.62, danceability: 0.91, valence: 0.43 }
  },
  {
    id: "track_3",
    name: "Sicko Mode",
    artist: "Travis Scott",
    album: "ASTROWORLD",
    duration_ms: 312000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273072e9faef2ef7b6db63834a3",
    genres: ["hip-hop", "rap", "trap"],
    audio_features: { tempo: 155, energy: 0.76, danceability: 0.73, valence: 0.45 }
  },
  {
    id: "track_4",
    name: "God's Plan",
    artist: "Drake",
    album: "Scorpion",
    duration_ms: 198973,
    image_url: "https://i.scdn.co/image/ab67616d0000b273f907de96b9a4fbc04accc0d5",
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 77, energy: 0.45, danceability: 0.75, valence: 0.36 }
  },
  {
    id: "track_5",
    name: "Stronger",
    artist: "Kanye West",
    album: "Graduation",
    duration_ms: 311000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273b5b8a0e1c0e47b4e6d5c3e9d",
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 104, energy: 0.82, danceability: 0.78, valence: 0.51 }
  },
  {
    id: "track_6",
    name: "The Box",
    artist: "Roddy Ricch",
    album: "Please Excuse Me for Being Antisocial",
    duration_ms: 196653,
    image_url: "https://i.scdn.co/image/ab67616d0000b2731ba8fc5a3b3e1f37b7419649",
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 98, energy: 0.59, danceability: 0.90, valence: 0.34 }
  },
  {
    id: "track_7",
    name: "Jumpman",
    artist: "Drake & Future",
    album: "What a Time to Be Alive",
    duration_ms: 205920,
    image_url: "https://i.scdn.co/image/ab67616d0000b2736b2b9c2c0377e2bd2d6ed39d",
    genres: ["hip-hop", "rap", "trap"],
    audio_features: { tempo: 143, energy: 0.70, danceability: 0.85, valence: 0.55 }
  },
  {
    id: "track_8",
    name: "Alright",
    artist: "Kendrick Lamar",
    album: "To Pimp a Butterfly",
    duration_ms: 219000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273cdb645498cd3d8a2db4d05e1",
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 94, energy: 0.71, danceability: 0.68, valence: 0.63 }
  },
  {
    id: "track_9",
    name: "No Role Modelz",
    artist: "J. Cole",
    album: "2014 Forest Hills Drive",
    duration_ms: 292000,
    image_url: "https://i.scdn.co/image/ab67616d0000b27358267bd34420a00d5cf83a49",
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 85, energy: 0.66, danceability: 0.77, valence: 0.52 }
  },
  {
    id: "track_10",
    name: "Money Trees",
    artist: "Kendrick Lamar ft. Jay Rock",
    album: "good kid, m.A.A.d city",
    duration_ms: 386000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273d28d2ebdedb220e479743797",
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 89, energy: 0.58, danceability: 0.74, valence: 0.39 }
  },
  // Other genres - 10 tracks
  {
    id: "track_11",
    name: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    duration_ms: 200040,
    image_url: "https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36",
    genres: ["pop", "synth-pop"],
    audio_features: { tempo: 171, energy: 0.73, danceability: 0.51, valence: 0.33 }
  },
  {
    id: "track_12",
    name: "Bohemian Rhapsody",
    artist: "Queen",
    album: "A Night at the Opera",
    duration_ms: 354320,
    image_url: "https://i.scdn.co/image/ab67616d0000b273ce4f1737bc8a646c8c4bd25a",
    genres: ["rock", "classic rock"],
    audio_features: { tempo: 72, energy: 0.40, danceability: 0.39, valence: 0.22 }
  },
  {
    id: "track_13",
    name: "Watermelon Sugar",
    artist: "Harry Styles",
    album: "Fine Line",
    duration_ms: 174000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273adaa848d52b921d6c1f21f11",
    genres: ["pop", "rock"],
    audio_features: { tempo: 95, energy: 0.82, danceability: 0.55, valence: 0.56 }
  },
  {
    id: "track_14",
    name: "Levitating",
    artist: "Dua Lipa",
    album: "Future Nostalgia",
    duration_ms: 203000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273be841ba4bc24340152e3a79a",
    genres: ["pop", "disco"],
    audio_features: { tempo: 103, energy: 0.82, danceability: 0.70, valence: 0.91 }
  },
  {
    id: "track_15",
    name: "Smells Like Teen Spirit",
    artist: "Nirvana",
    album: "Nevermind",
    duration_ms: 301000,
    image_url: "https://i.scdn.co/image/ab67616d0000b2739e7c5ec8a760e8c3fcdbc4c2",
    genres: ["grunge", "rock"],
    audio_features: { tempo: 117, energy: 0.91, danceability: 0.50, valence: 0.26 }
  },
  {
    id: "track_16",
    name: "Stairway to Heaven",
    artist: "Led Zeppelin",
    album: "Led Zeppelin IV",
    duration_ms: 482000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273c8a11e48c91a982d086afc69",
    genres: ["rock", "classic rock"],
    audio_features: { tempo: 82, energy: 0.54, danceability: 0.36, valence: 0.27 }
  },
  {
    id: "track_17",
    name: "One More Time",
    artist: "Daft Punk",
    album: "Discovery",
    duration_ms: 320000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273e5d7c894e6dfb8eb86e6c2d2",
    genres: ["electronic", "house"],
    audio_features: { tempo: 123, energy: 0.82, danceability: 0.61, valence: 0.81 }
  },
  {
    id: "track_18",
    name: "Someone Like You",
    artist: "Adele",
    album: "21",
    duration_ms: 285000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273893489768d051e72108308b2",
    genres: ["pop", "soul"],
    audio_features: { tempo: 68, energy: 0.30, danceability: 0.50, valence: 0.18 }
  },
  {
    id: "track_19",
    name: "Mr. Brightside",
    artist: "The Killers",
    album: "Hot Fuss",
    duration_ms: 222000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273ccdddd46119a4ff53eaf1f5d",
    genres: ["rock", "indie rock"],
    audio_features: { tempo: 148, energy: 0.92, danceability: 0.35, valence: 0.35 }
  },
  {
    id: "track_20",
    name: "Bad Guy",
    artist: "Billie Eilish",
    album: "WHEN WE ALL FALL ASLEEP, WHERE DO WE GO?",
    duration_ms: 194000,
    image_url: "https://i.scdn.co/image/ab67616d0000b27350a3147b4edd7701a876c6ce",
    genres: ["pop", "electropop"],
    audio_features: { tempo: 135, energy: 0.43, danceability: 0.70, valence: 0.56 }
  }
];

function Search() {
  const [query, setQuery] = useState('');
  const [tracks, setTracks] = useState([]);
  const [suggestions, setSuggestions] = useState([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [error, setError] = useState('');
  const [allTracks, setAllTracks] = useState(localTracks); // Use local data as default

  // Load all tracks on start for autocomplete suggestions
  useEffect(() => {
    const loadTracksForSuggestions = async () => {
      try {
        const data = await getAllTracks();
        if (data && data.length > 0) {
          setAllTracks(data);
        }
      } catch (err) {
        console.error('Failed to load tracks from API, using local data:', err);
        // Already using local data as default
      }
    };
    loadTracksForSuggestions();
  }, []);

  // Generate suggestions based on input text
  const handleQueryChange = (value) => {
    setQuery(value);
    setError('');
    
    // Use local data if allTracks is empty
    const tracksToSearch = allTracks && allTracks.length > 0 ? allTracks : localTracks;
    
    if (value.trim().length >= 1) {
      const lowerQuery = value.toLowerCase();
      const filtered = tracksToSearch.filter(track =>
        (track.name && track.name.toLowerCase().includes(lowerQuery)) ||
        (track.artist && track.artist.toLowerCase().includes(lowerQuery)) ||
        (track.album && track.album.toLowerCase().includes(lowerQuery))
      ).slice(0, 6);
      setSuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
    } else {
      setSuggestions([]);
      setShowSuggestions(false);
    }
  };

  const handleSuggestionClick = (track) => {
    setQuery(track.name);
    setShowSuggestions(false);
    performSearch(track.name);
  };

  const performSearch = (searchQuery) => {
    const q = searchQuery || query;
    
    if (q.trim().length < 1) {
      setError('Enter at least 1 character');
      return;
    }
    
    setLoading(true);
    setSearched(true);
    setError('');
    setShowSuggestions(false);
    
    // Use local data if allTracks is empty
    const tracksToSearch = allTracks && allTracks.length > 0 ? allTracks : localTracks;
    
    const lowerQuery = q.toLowerCase();
    const results = tracksToSearch.filter(track =>
      (track.name && track.name.toLowerCase().includes(lowerQuery)) ||
      (track.artist && track.artist.toLowerCase().includes(lowerQuery)) ||
      (track.album && track.album.toLowerCase().includes(lowerQuery)) ||
      (track.genres && track.genres.some(genre => genre.toLowerCase().includes(lowerQuery)))
    );
    
    setTracks(results);
    setLoading(false);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    performSearch();
  };

  const loadAll = async () => {
    setLoading(true);
    setSearched(true);
    setQuery('');
    setError('');
    setShowSuggestions(false);
    
    try {
      const results = await getAllTracks();
      if (results && results.length > 0) {
        setTracks(results);
      } else {
        setTracks(allTracks); // Use local data
      }
    } catch (err) {
      console.error('Failed to load from API, using local data:', err);
      setTracks(allTracks); // Use local data when API is not working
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
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #f9fafb, #f3f4f6)' }}>
      <div className="container mx-auto px-4 py-8">
        
        {/* Header */}
        <div className="mb-8">
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '0.5rem' }}>
            Search Music 🔍
          </h1>
          <p style={{ color: '#6b7280' }}>Find tracks by name, artist, album or genre</p>
        </div>
        
        {/* Search Bar */}
        <div style={{ background: 'white', borderRadius: '1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', padding: '1.5rem', marginBottom: '2rem' }}>
          <form onSubmit={handleSearch}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <div style={{ position: 'relative', flexGrow: 1 }}>
                <input
                  type="text"
                  value={query}
                  onChange={(e) => handleQueryChange(e.target.value)}
                  onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
                  placeholder="Search for tracks, artists, albums..."
                  style={{
                    width: '100%',
                    padding: '1rem 1.5rem',
                    backgroundColor: '#f9fafb',
                    border: '2px solid #e5e7eb',
                    borderRadius: '0.75rem',
                    fontSize: '1rem',
                    color: '#1f2937',
                    outline: 'none'
                  }}
                />
                
                {/* Suggestions dropdown */}
                {showSuggestions && suggestions.length > 0 && (
                  <ul style={{ 
                    position: 'absolute',
                    top: '100%',
                    left: 0,
                    right: 0,
                    marginTop: '0.5rem',
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '0.75rem',
                    boxShadow: '0 10px 25px rgba(0,0,0,0.15)',
                    zIndex: 9999,
                    maxHeight: '300px',
                    overflowY: 'auto',
                    listStyle: 'none',
                    padding: 0,
                    margin: 0
                  }}>
                    {suggestions.map((track, index) => (
                      <li
                        key={track.id}
                        onMouseDown={() => handleSuggestionClick(track)}
                        style={{ 
                          display: 'flex',
                          alignItems: 'center',
                          gap: '0.75rem',
                          padding: '0.75rem 1rem',
                          cursor: 'pointer',
                          backgroundColor: 'white',
                          borderBottom: index !== suggestions.length - 1 ? '1px solid #f3f4f6' : 'none'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'white'}
                      >
                        <img 
                          src={track.image_url} 
                          alt={track.album}
                          style={{ width: '40px', height: '40px', borderRadius: '0.5rem', objectFit: 'cover' }}
                        />
                        <div style={{ flexGrow: 1, minWidth: 0 }}>
                          <p style={{ fontWeight: 500, color: '#1f2937', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', margin: 0 }}>{track.name}</p>
                          <p style={{ fontSize: '0.875rem', color: '#6b7280', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', margin: 0 }}>{track.artist}</p>
                        </div>
                        <span style={{ fontSize: '0.75rem', color: '#9ca3af', whiteSpace: 'nowrap' }}>
                          {track.genres?.[0] || ''}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button
                  type="submit"
                  disabled={loading}
                  style={{
                    background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
                    color: 'white',
                    fontWeight: 'bold',
                    padding: '1rem 2rem',
                    borderRadius: '0.75rem',
                    border: 'none',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    opacity: loading ? 0.5 : 1
                  }}
                >
                  {loading ? '⏳ Searching...' : '🔍 Search'}
                </button>
                <button
                  type="button"
                  onClick={loadAll}
                  disabled={loading}
                  style={{
                    backgroundColor: '#4b5563',
                    color: 'white',
                    fontWeight: 'bold',
                    padding: '1rem 1.5rem',
                    borderRadius: '0.75rem',
                    border: 'none',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    opacity: loading ? 0.5 : 1
                  }}
                >
                  📚 All Tracks
                </button>
              </div>
            </div>
          </form>

          {/* Error message */}
          {error && (
            <div style={{ marginTop: '1rem', backgroundColor: '#fef2f2', border: '1px solid #fecaca', color: '#dc2626', padding: '0.75rem', borderRadius: '0.5rem' }}>
              ⚠️ {error}
            </div>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div style={{ textAlign: 'center', padding: '5rem 0' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎵</div>
            <p style={{ fontSize: '1.5rem', color: '#4b5563', fontWeight: 500 }}>Searching...</p>
          </div>
        )}

        {/* No results */}
        {!loading && searched && tracks.length === 0 && (
          <div style={{ background: 'white', borderRadius: '1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', padding: '4rem', textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>😢</div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#374151', marginBottom: '0.75rem' }}>No tracks found</h3>
            <p style={{ color: '#6b7280', marginBottom: '1.5rem' }}>Try a different search term or browse all tracks</p>
            <button
              onClick={loadAll}
              style={{
                backgroundColor: '#3b82f6',
                color: 'white',
                fontWeight: 'bold',
                padding: '0.75rem 2rem',
                borderRadius: '0.75rem',
                border: 'none',
                cursor: 'pointer'
              }}
            >
              📚 Browse All Tracks
            </button>
          </div>
        )}

        {/* Results */}
        {!loading && tracks.length > 0 && (
          <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <p style={{ color: '#4b5563', fontSize: '1.125rem' }}>
                Found <strong style={{ color: '#3b82f6' }}>{tracks.length}</strong> track{tracks.length !== 1 ? 's' : ''}
              </p>
              {query && (
                <button
                  onClick={() => {
                    setQuery('');
                    setSearched(false);
                    setTracks([]);
                    setShowSuggestions(false);
                  }}
                  style={{ color: '#6b7280', fontWeight: 500, background: 'none', border: 'none', cursor: 'pointer' }}
                >
                  ✕ Clear search
                </button>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1.5rem' }}>
              {tracks.map((track) => (
                <Link
                  key={track.id}
                  to={`/track/${track.id}`}
                  style={{ 
                    background: 'white', 
                    borderRadius: '1rem', 
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)', 
                    overflow: 'hidden',
                    textDecoration: 'none',
                    display: 'block'
                  }}
                >
                  {/* Album Cover */}
                  <div style={{ position: 'relative', overflow: 'hidden' }}>
                    <img
                      src={track.image_url}
                      alt={track.album}
                      style={{ width: '100%', height: '12rem', objectFit: 'cover' }}
                    />
                  </div>
                  
                  {/* Track Info */}
                  <div style={{ padding: '1rem' }}>
                    <h3 style={{ fontWeight: 'bold', color: '#1f2937', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', fontSize: '1.125rem', margin: 0 }}>
                      {track.name}
                    </h3>
                    <p style={{ color: '#6b7280', fontSize: '0.875rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginTop: '0.25rem' }}>{track.artist}</p>
                    <p style={{ color: '#9ca3af', fontSize: '0.75rem', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', marginTop: '0.25rem' }}>{track.album}</p>
                    
                    {/* Audio Features Mini */}
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: '#9ca3af', marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid #f3f4f6' }}>
                      <span>⚡ {Math.round(track.audio_features?.energy * 100 || 0)}%</span>
                      <span>💃 {Math.round(track.audio_features?.danceability * 100 || 0)}%</span>
                      <span>🎵 {track.audio_features?.tempo || 0}</span>
                    </div>
                    
                    {/* Genres */}
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem', marginTop: '0.75rem' }}>
                      {track.genres?.slice(0, 2).map(genre => (
                        <span key={genre} style={{ 
                          background: 'linear-gradient(to right, #dbeafe, #e9d5ff)', 
                          color: '#1d4ed8', 
                          padding: '0.25rem 0.5rem', 
                          borderRadius: '9999px', 
                          fontSize: '0.75rem', 
                          fontWeight: 500 
                        }}>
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
          <div style={{ background: 'white', borderRadius: '1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', padding: '4rem', textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>🎵</div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#374151', marginBottom: '0.75rem' }}>Start Searching</h3>
            <p style={{ color: '#6b7280', marginBottom: '2rem', maxWidth: '28rem', margin: '0 auto 2rem' }}>
              Enter a track name, artist, or album above, or browse all tracks
            </p>
            <button
              onClick={loadAll}
              style={{
                background: 'linear-gradient(to right, #3b82f6, #8b5cf6)',
                color: 'white',
                fontWeight: 'bold',
                padding: '1rem 2.5rem',
                borderRadius: '0.75rem',
                border: 'none',
                cursor: 'pointer',
                boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
              }}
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

// MOCK TRACKS - Tutaj możesz dodawać swoje utwory!
const mockTracks = [
  {
    id: "track_1",
    name: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    duration_ms: 200040,
    image_url: "https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36",
    preview_url: null,
    genres: ["pop", "synth-pop"],
    audio_features: {
      tempo: 171,
      energy: 0.73,
      danceability: 0.51,
      valence: 0.33,
      key: "F minor"
    }
  },
  {
    id: "track_2",
    name: "Shape of You",
    artist: "Ed Sheeran",
    album: "÷ (Divide)",
    duration_ms: 233713,
    image_url: "https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96",
    preview_url: null,
    genres: ["pop", "dancehall"],
    audio_features: {
      tempo: 96,
      energy: 0.65,
      danceability: 0.83,
      valence: 0.93,
      key: "C# minor"
    }
  },
  {
    id: "track_3",
    name: "Bohemian Rhapsody",
    artist: "Queen",
    album: "A Night at the Opera",
    duration_ms: 354320,
    image_url: "https://i.scdn.co/image/ab67616d0000b273ce4f1737bc8a646c8c4bd25a",
    preview_url: null,
    genres: ["rock", "classic rock"],
    audio_features: {
      tempo: 72,
      energy: 0.40,
      danceability: 0.39,
      valence: 0.22,
      key: "Bb major"
    }
  },
  {
    id: "track_4",
    name: "Uptown Funk",
    artist: "Mark Ronson ft. Bruno Mars",
    album: "Uptown Special",
    duration_ms: 269667,
    image_url: "https://i.scdn.co/image/ab67616d0000b273e419ccba0baa8bd3f3d7abf2",
    preview_url: null,
    genres: ["funk", "pop"],
    audio_features: {
      tempo: 115,
      energy: 0.89,
      danceability: 0.86,
      valence: 0.96,
      key: "D minor"
    }
  },
  {
    id: "track_5",
    name: "Someone Like You",
    artist: "Adele",
    album: "21",
    duration_ms: 285000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273893489768d051e72108308b2",
    preview_url: null,
    genres: ["pop", "soul"],
    audio_features: {
      tempo: 68,
      energy: 0.30,
      danceability: 0.50,
      valence: 0.18,
      key: "A major"
    }
  },
  {
    id: "track_6",
    name: "Lose Yourself",
    artist: "Eminem",
    album: "8 Mile Soundtrack",
    duration_ms: 326000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273726d48d93d02e1271774f023",
    preview_url: null,
    genres: ["hip-hop", "rap"],
    audio_features: {
      tempo: 87,
      energy: 0.72,
      danceability: 0.75,
      valence: 0.37,
      key: "D minor"
    }
  },
  {
    id: "track_7",
    name: "Billie Jean",
    artist: "Michael Jackson",
    album: "Thriller",
    duration_ms: 294000,
    image_url: "https://i.scdn.co/image/ab67616d0000b27351630f0f26aff5bbf9e10835",
    preview_url: null,
    genres: ["pop", "disco"],
    audio_features: {
      tempo: 117,
      energy: 0.63,
      danceability: 0.88,
      valence: 0.82,
      key: "F# minor"
    }
  },
  {
    id: "track_8",
    name: "Smells Like Teen Spirit",
    artist: "Nirvana",
    album: "Nevermind",
    duration_ms: 301000,
    image_url: "https://i.scdn.co/image/ab67616d0000b2739e7c5ec8a760e8c3fcdbc4c2",
    preview_url: null,
    genres: ["grunge", "rock"],
    audio_features: {
      tempo: 117,
      energy: 0.91,
      danceability: 0.50,
      valence: 0.26,
      key: "F minor"
    }
  },
  {
    id: "track_9",
    name: "Rolling in the Deep",
    artist: "Adele",
    album: "21",
    duration_ms: 228000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273893489768d051e72108308b2",
    preview_url: null,
    genres: ["pop", "soul"],
    audio_features: {
      tempo: 105,
      energy: 0.75,
      danceability: 0.73,
      valence: 0.43,
      key: "C minor"
    }
  },
  {
    id: "track_10",
    name: "Get Lucky",
    artist: "Daft Punk ft. Pharrell Williams",
    album: "Random Access Memories",
    duration_ms: 369000,
    image_url: "https://i.scdn.co/image/ab67616d0000b2739b9b36b0e22870b9f542d937",
    preview_url: null,
    genres: ["electronic", "disco"],
    audio_features: {
      tempo: 116,
      energy: 0.75,
      danceability: 0.87,
      valence: 0.88,
      key: "F# minor"
    }
  },
  {
    id: "track_11",
    name: "Hotel California",
    artist: "Eagles",
    album: "Hotel California",
    duration_ms: 391000,
    image_url: "https://i.scdn.co/image/ab67616d0000b2734637341b9f507521afa9a778",
    preview_url: null,
    genres: ["rock", "classic rock"],
    audio_features: {
      tempo: 75,
      energy: 0.50,
      danceability: 0.45,
      valence: 0.35,
      key: "B minor"
    }
  },
  {
    id: "track_12",
    name: "Stairway to Heaven",
    artist: "Led Zeppelin",
    album: "Led Zeppelin IV",
    duration_ms: 482000,
    image_url: "https://i.scdn.co/image/ab67616d0000b27351c02a77d09dfcd53c8676d0",
    preview_url: null,
    genres: ["rock", "hard rock"],
    audio_features: {
      tempo: 82,
      energy: 0.45,
      danceability: 0.30,
      valence: 0.25,
      key: "A minor"
    }
  }
];

// Funkcje do pobierania danych
function getAllTracks() {
  return mockTracks;
}

function getTrackById(id) {
  return mockTracks.find(track => track.id === id);
}

function searchTracks(query) {
  const lowerQuery = query.toLowerCase();
  return mockTracks.filter(track => 
    track.name.toLowerCase().includes(lowerQuery) ||
    track.artist.toLowerCase().includes(lowerQuery) ||
    track.album.toLowerCase().includes(lowerQuery) ||
    track.genres.some(genre => genre.toLowerCase().includes(lowerQuery))
  );
}

function getTracksByGenre(genre) {
  return mockTracks.filter(track => 
    track.genres.some(g => g.toLowerCase() === genre.toLowerCase())
  );
}

function getRandomTrack(preferences = {}) {
  let filtered = [...mockTracks];
  
  // Filtruj po energii
  if (preferences.energy === 'low') {
    filtered = filtered.filter(t => t.audio_features.energy < 0.4);
  } else if (preferences.energy === 'medium') {
    filtered = filtered.filter(t => t.audio_features.energy >= 0.4 && t.audio_features.energy < 0.7);
  } else if (preferences.energy === 'high') {
    filtered = filtered.filter(t => t.audio_features.energy >= 0.7);
  }
  
  // Filtruj po tempie
  if (preferences.tempo === 'slow') {
    filtered = filtered.filter(t => t.audio_features.tempo < 90);
  } else if (preferences.tempo === 'medium') {
    filtered = filtered.filter(t => t.audio_features.tempo >= 90 && t.audio_features.tempo < 120);
  } else if (preferences.tempo === 'fast') {
    filtered = filtered.filter(t => t.audio_features.tempo >= 120);
  }
  
  // Filtruj po nastroju
  if (preferences.mood === 'sad') {
    filtered = filtered.filter(t => t.audio_features.valence < 0.4);
  } else if (preferences.mood === 'neutral') {
    filtered = filtered.filter(t => t.audio_features.valence >= 0.4 && t.audio_features.valence < 0.7);
  } else if (preferences.mood === 'happy') {
    filtered = filtered.filter(t => t.audio_features.valence >= 0.7);
  }
  
  // Filtruj po gatunku
  if (preferences.genre) {
    filtered = filtered.filter(t => 
      t.genres.some(g => g.toLowerCase().includes(preferences.genre.toLowerCase()))
    );
  }
  
  // Jeśli nic nie pasuje, zwróć losowy z wszystkich
  if (filtered.length === 0) {
    filtered = mockTracks;
  }
  
  // Losuj jeden
  const randomIndex = Math.floor(Math.random() * filtered.length);
  return filtered[randomIndex];
}

function getAllGenres() {
  const genres = new Set();
  mockTracks.forEach(track => {
    track.genres.forEach(genre => genres.add(genre));
  });
  return Array.from(genres).sort();
}

module.exports = {
  getAllTracks,
  getTrackById,
  searchTracks,
  getTracksByGenre,
  getRandomTrack,
  getAllGenres,
  mockTracks
};
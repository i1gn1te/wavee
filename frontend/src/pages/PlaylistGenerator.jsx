import { useState, useEffect } from 'react';
import { getMyReviews, getAllTracks } from '../services/api';
import { Link } from 'react-router-dom';

// Local data in case API is not working
const localTracks = [
  // American Rap - 10 tracks
  {
    id: "track_1", name: "Lose Yourself", artist: "Eminem", album: "8 Mile Soundtrack",
    duration_ms: 326000, image_url: "https://i.scdn.co/image/ab67616d0000b273726d48d93d02e1271774f023",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 87, energy: 0.72, danceability: 0.75, valence: 0.37 }
  },
  {
    id: "track_2", name: "HUMBLE.", artist: "Kendrick Lamar", album: "DAMN.",
    duration_ms: 177000, image_url: "https://i.scdn.co/image/ab67616d0000b2738b52c6b9bc4e43d873869699",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 150, energy: 0.62, danceability: 0.91, valence: 0.43 }
  },
  {
    id: "track_3", name: "Sicko Mode", artist: "Travis Scott", album: "ASTROWORLD",
    duration_ms: 312000, image_url: "https://i.scdn.co/image/ab67616d0000b273072e9faef2ef7b6db63834a3",
    genres: ["hip-hop", "rap", "trap"], audio_features: { tempo: 155, energy: 0.76, danceability: 0.73, valence: 0.45 }
  },
  {
    id: "track_4", name: "God's Plan", artist: "Drake", album: "Scorpion",
    duration_ms: 198973, image_url: "https://i.scdn.co/image/ab67616d0000b273f907de96b9a4fbc04accc0d5",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 77, energy: 0.45, danceability: 0.75, valence: 0.36 }
  },
  {
    id: "track_5", name: "Stronger", artist: "Kanye West", album: "Graduation",
    duration_ms: 311000, image_url: "https://i.scdn.co/image/ab67616d0000b273b5b8a0e1c0e47b4e6d5c3e9d",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 104, energy: 0.82, danceability: 0.78, valence: 0.51 }
  },
  {
    id: "track_6", name: "The Box", artist: "Roddy Ricch", album: "Please Excuse Me for Being Antisocial",
    duration_ms: 196653, image_url: "https://i.scdn.co/image/ab67616d0000b2731ba8fc5a3b3e1f37b7419649",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 98, energy: 0.59, danceability: 0.90, valence: 0.34 }
  },
  {
    id: "track_7", name: "Jumpman", artist: "Drake & Future", album: "What a Time to Be Alive",
    duration_ms: 205920, image_url: "https://i.scdn.co/image/ab67616d0000b2736b2b9c2c0377e2bd2d6ed39d",
    genres: ["hip-hop", "rap", "trap"], audio_features: { tempo: 143, energy: 0.70, danceability: 0.85, valence: 0.55 }
  },
  {
    id: "track_8", name: "Alright", artist: "Kendrick Lamar", album: "To Pimp a Butterfly",
    duration_ms: 219000, image_url: "https://i.scdn.co/image/ab67616d0000b273cdb645498cd3d8a2db4d05e1",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 94, energy: 0.71, danceability: 0.68, valence: 0.63 }
  },
  {
    id: "track_9", name: "No Role Modelz", artist: "J. Cole", album: "2014 Forest Hills Drive",
    duration_ms: 292000, image_url: "https://i.scdn.co/image/ab67616d0000b27358267bd34420a00d5cf83a49",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 85, energy: 0.66, danceability: 0.77, valence: 0.52 }
  },
  {
    id: "track_10", name: "Money Trees", artist: "Kendrick Lamar ft. Jay Rock", album: "good kid, m.A.A.d city",
    duration_ms: 386000, image_url: "https://i.scdn.co/image/ab67616d0000b273d28d2ebdedb220e479743797",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 89, energy: 0.58, danceability: 0.74, valence: 0.39 }
  },
  // Other genres - 10 tracks
  {
    id: "track_11", name: "Blinding Lights", artist: "The Weeknd", album: "After Hours",
    duration_ms: 200040, image_url: "https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36",
    genres: ["pop", "synth-pop"], audio_features: { tempo: 171, energy: 0.73, danceability: 0.51, valence: 0.33 }
  },
  {
    id: "track_12", name: "Bohemian Rhapsody", artist: "Queen", album: "A Night at the Opera",
    duration_ms: 354320, image_url: "https://i.scdn.co/image/ab67616d0000b273ce4f1737bc8a646c8c4bd25a",
    genres: ["rock", "classic rock"], audio_features: { tempo: 72, energy: 0.40, danceability: 0.39, valence: 0.22 }
  },
  {
    id: "track_13", name: "Watermelon Sugar", artist: "Harry Styles", album: "Fine Line",
    duration_ms: 174000, image_url: "https://i.scdn.co/image/ab67616d0000b273adaa848d52b921d6c1f21f11",
    genres: ["pop", "rock"], audio_features: { tempo: 95, energy: 0.82, danceability: 0.55, valence: 0.56 }
  },
  {
    id: "track_14", name: "Levitating", artist: "Dua Lipa", album: "Future Nostalgia",
    duration_ms: 203000, image_url: "https://i.scdn.co/image/ab67616d0000b273be841ba4bc24340152e3a79a",
    genres: ["pop", "disco"], audio_features: { tempo: 103, energy: 0.82, danceability: 0.70, valence: 0.91 }
  },
  {
    id: "track_15", name: "Smells Like Teen Spirit", artist: "Nirvana", album: "Nevermind",
    duration_ms: 301000, image_url: "https://i.scdn.co/image/ab67616d0000b2739e7c5ec8a760e8c3fcdbc4c2",
    genres: ["grunge", "rock"], audio_features: { tempo: 117, energy: 0.91, danceability: 0.50, valence: 0.26 }
  },
  {
    id: "track_16", name: "Stairway to Heaven", artist: "Led Zeppelin", album: "Led Zeppelin IV",
    duration_ms: 482000, image_url: "https://i.scdn.co/image/ab67616d0000b273c8a11e48c91a982d086afc69",
    genres: ["rock", "classic rock"], audio_features: { tempo: 82, energy: 0.54, danceability: 0.36, valence: 0.27 }
  },
  {
    id: "track_17", name: "One More Time", artist: "Daft Punk", album: "Discovery",
    duration_ms: 320000, image_url: "https://i.scdn.co/image/ab67616d0000b273e5d7c894e6dfb8eb86e6c2d2",
    genres: ["electronic", "house"], audio_features: { tempo: 123, energy: 0.82, danceability: 0.61, valence: 0.81 }
  },
  {
    id: "track_18", name: "Someone Like You", artist: "Adele", album: "21",
    duration_ms: 285000, image_url: "https://i.scdn.co/image/ab67616d0000b273893489768d051e72108308b2",
    genres: ["pop", "soul"], audio_features: { tempo: 68, energy: 0.30, danceability: 0.50, valence: 0.18 }
  },
  {
    id: "track_19", name: "Mr. Brightside", artist: "The Killers", album: "Hot Fuss",
    duration_ms: 222000, image_url: "https://i.scdn.co/image/ab67616d0000b273ccdddd46119a4ff53eaf1f5d",
    genres: ["rock", "indie rock"], audio_features: { tempo: 148, energy: 0.92, danceability: 0.35, valence: 0.35 }
  },
  {
    id: "track_20", name: "Bad Guy", artist: "Billie Eilish", album: "WHEN WE ALL FALL ASLEEP, WHERE DO WE GO?",
    duration_ms: 194000, image_url: "https://i.scdn.co/image/ab67616d0000b27350a3147b4edd7701a876c6ce",
    genres: ["pop", "electropop"], audio_features: { tempo: 135, energy: 0.43, danceability: 0.70, valence: 0.56 }
  },
  // More American Rap - 20 tracks
  {
    id: "track_21", name: "Juicy", artist: "The Notorious B.I.G.", album: "Ready to Die",
    duration_ms: 305000, image_url: "https://i.scdn.co/image/ab67616d0000b273c0e495605c19e290eda89b6a",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 95, energy: 0.74, danceability: 0.89, valence: 0.76 }
  },
  {
    id: "track_22", name: "California Love", artist: "2Pac ft. Dr. Dre", album: "All Eyez on Me",
    duration_ms: 278000, image_url: "https://i.scdn.co/image/ab67616d0000b273e3b9b9f1e3f3f3e3e3e3e3e3",
    genres: ["hip-hop", "rap", "west coast"], audio_features: { tempo: 93, energy: 0.85, danceability: 0.84, valence: 0.72 }
  },
  {
    id: "track_23", name: "N.Y. State of Mind", artist: "Nas", album: "Illmatic",
    duration_ms: 295000, image_url: "https://i.scdn.co/image/ab67616d0000b2734c7bc52b8f6d8a3e1b3e1b3e",
    genres: ["hip-hop", "rap", "east coast"], audio_features: { tempo: 84, energy: 0.69, danceability: 0.71, valence: 0.31 }
  },
  {
    id: "track_24", name: "Still D.R.E.", artist: "Dr. Dre ft. Snoop Dogg", album: "2001",
    duration_ms: 271000, image_url: "https://i.scdn.co/image/ab67616d0000b273e5e5e5e5e5e5e5e5e5e5e5e5",
    genres: ["hip-hop", "rap", "west coast"], audio_features: { tempo: 93, energy: 0.76, danceability: 0.82, valence: 0.54 }
  },
  {
    id: "track_25", name: "In Da Club", artist: "50 Cent", album: "Get Rich or Die Tryin'",
    duration_ms: 253000, image_url: "https://i.scdn.co/image/ab67616d0000b273f5f5f5f5f5f5f5f5f5f5f5f5",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 90, energy: 0.81, danceability: 0.87, valence: 0.64 }
  },
  {
    id: "track_26", name: "A Milli", artist: "Lil Wayne", album: "Tha Carter III",
    duration_ms: 223000, image_url: "https://i.scdn.co/image/ab67616d0000b273c3c3c3c3c3c3c3c3c3c3c3c3",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 80, energy: 0.77, danceability: 0.75, valence: 0.48 }
  },
  {
    id: "track_27", name: "Hotline Bling", artist: "Drake", album: "Views",
    duration_ms: 267000, image_url: "https://i.scdn.co/image/ab67616d0000b273d3d3d3d3d3d3d3d3d3d3d3d3",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 135, energy: 0.52, danceability: 0.82, valence: 0.55 }
  },
  {
    id: "track_28", name: "Rap God", artist: "Eminem", album: "The Marshall Mathers LP 2",
    duration_ms: 363000, image_url: "https://i.scdn.co/image/ab67616d0000b273a1a1a1a1a1a1a1a1a1a1a1a1",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 148, energy: 0.86, danceability: 0.68, valence: 0.42 }
  },
  {
    id: "track_29", name: "m.A.A.d city", artist: "Kendrick Lamar ft. MC Eiht", album: "good kid, m.A.A.d city",
    duration_ms: 331000, image_url: "https://i.scdn.co/image/ab67616d0000b273d28d2ebdedb220e479743797",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 110, energy: 0.83, danceability: 0.66, valence: 0.29 }
  },
  {
    id: "track_30", name: "All of the Lights", artist: "Kanye West", album: "My Beautiful Dark Twisted Fantasy",
    duration_ms: 300000, image_url: "https://i.scdn.co/image/ab67616d0000b273e2e2e2e2e2e2e2e2e2e2e2e2",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 94, energy: 0.79, danceability: 0.58, valence: 0.38 }
  },
  {
    id: "track_31", name: "SICKO MODE", artist: "Travis Scott ft. Drake", album: "ASTROWORLD",
    duration_ms: 312820, image_url: "https://i.scdn.co/image/ab67616d0000b273072e9faef2ef7b6db63834a3",
    genres: ["hip-hop", "rap", "trap"], audio_features: { tempo: 155, energy: 0.76, danceability: 0.73, valence: 0.45 }
  },
  {
    id: "track_32", name: "Mask Off", artist: "Future", album: "FUTURE",
    duration_ms: 204000, image_url: "https://i.scdn.co/image/ab67616d0000b273b4b4b4b4b4b4b4b4b4b4b4b4",
    genres: ["hip-hop", "rap", "trap"], audio_features: { tempo: 150, energy: 0.64, danceability: 0.83, valence: 0.35 }
  },
  {
    id: "track_33", name: "XO TOUR Llif3", artist: "Lil Uzi Vert", album: "Luv Is Rage 2",
    duration_ms: 183000, image_url: "https://i.scdn.co/image/ab67616d0000b273c5c5c5c5c5c5c5c5c5c5c5c5",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 155, energy: 0.73, danceability: 0.73, valence: 0.23 }
  },
  {
    id: "track_34", name: "Praise The Lord", artist: "A$AP Rocky ft. Skepta", album: "TESTING",
    duration_ms: 211000, image_url: "https://i.scdn.co/image/ab67616d0000b273d4d4d4d4d4d4d4d4d4d4d4d4",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 145, energy: 0.72, danceability: 0.81, valence: 0.52 }
  },
  {
    id: "track_35", name: "EARFQUAKE", artist: "Tyler, The Creator", album: "IGOR",
    duration_ms: 190000, image_url: "https://i.scdn.co/image/ab67616d0000b273e6e6e6e6e6e6e6e6e6e6e6e6",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 158, energy: 0.61, danceability: 0.71, valence: 0.44 }
  },
  {
    id: "track_36", name: "Life's a Bitch", artist: "Nas ft. AZ", album: "Illmatic",
    duration_ms: 218000, image_url: "https://i.scdn.co/image/ab67616d0000b2734c7bc52b8f6d8a3e1b3e1b3e",
    genres: ["hip-hop", "rap", "east coast"], audio_features: { tempo: 93, energy: 0.67, danceability: 0.74, valence: 0.42 }
  },
  {
    id: "track_37", name: "Changes", artist: "2Pac", album: "Greatest Hits",
    duration_ms: 268000, image_url: "https://i.scdn.co/image/ab67616d0000b273f3f3f3f3f3f3f3f3f3f3f3f3",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 89, energy: 0.68, danceability: 0.76, valence: 0.38 }
  },
  {
    id: "track_38", name: "Gin and Juice", artist: "Snoop Dogg", album: "Doggystyle",
    duration_ms: 213000, image_url: "https://i.scdn.co/image/ab67616d0000b273a2a2a2a2a2a2a2a2a2a2a2a2",
    genres: ["hip-hop", "rap", "west coast"], audio_features: { tempo: 105, energy: 0.78, danceability: 0.89, valence: 0.81 }
  },
  {
    id: "track_39", name: "Empire State of Mind", artist: "Jay-Z ft. Alicia Keys", album: "The Blueprint 3",
    duration_ms: 276000, image_url: "https://i.scdn.co/image/ab67616d0000b273b3b3b3b3b3b3b3b3b3b3b3b3",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 87, energy: 0.77, danceability: 0.65, valence: 0.57 }
  },
  {
    id: "track_40", name: "HIGHEST IN THE ROOM", artist: "Travis Scott", album: "JACKBOYS",
    duration_ms: 175000, image_url: "https://i.scdn.co/image/ab67616d0000b273072e9faef2ef7b6db63834a3",
    genres: ["hip-hop", "rap", "trap"], audio_features: { tempo: 135, energy: 0.59, danceability: 0.76, valence: 0.28 }
  },
  // Polish Rap & Other
  {
    id: "track_41", name: "Skad Ty To Znasz", artist: "Sentino", album: "Polskie Tango",
    duration_ms: 234000, image_url: "https://i.scdn.co/image/ab67616d0000b273808080808080808080808080",
    genres: ["polish-rap", "rap"], audio_features: { tempo: 92, energy: 0.71, danceability: 0.79, valence: 0.58 }
  },
  {
    id: "track_42", name: "Szampana Do Reki", artist: "Diho & Sentino", album: "Single",
    duration_ms: 207000, image_url: "https://i.scdn.co/image/ab67616d0000b273909090909090909090909090",
    genres: ["polish-rap", "rap"], audio_features: { tempo: 98, energy: 0.68, danceability: 0.85, valence: 0.67 }
  },
  {
    id: "track_43", name: "Sentymenty", artist: "Malik Montana", album: "Sentymenty",
    duration_ms: 193000, image_url: "https://i.scdn.co/image/ab67616d0000b273a0a0a0a0a0a0a0a0a0a0a0a0",
    genres: ["polish-rap", "rap"], audio_features: { tempo: 88, energy: 0.64, danceability: 0.78, valence: 0.41 }
  },
  {
    id: "track_44", name: "Let the Music Play", artist: "Barry White", album: "The Icon Is Love",
    duration_ms: 343000, image_url: "https://i.scdn.co/image/ab67616d0000b273b0b0b0b0b0b0b0b0b0b0b0b0",
    genres: ["soul", "r&b", "funk"], audio_features: { tempo: 118, energy: 0.71, danceability: 0.82, valence: 0.74 }
  }
];

function PlaylistGenerator() {
  const [reviews, setReviews] = useState([]);
  const [allTracks, setAllTracks] = useState(localTracks);
  const [playlists, setPlaylists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [generating, setGenerating] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    setLoading(true);
    try {
      const [reviewsData, tracksData] = await Promise.all([
        getMyReviews().catch(() => []),
        getAllTracks().catch(() => localTracks)
      ]);
      
      setReviews(reviewsData || []);
      if (tracksData && tracksData.length > 0) {
        setAllTracks(tracksData);
      }
    } catch (err) {
      console.error('Failed to load data:', err);
    } finally {
      setLoading(false);
    }
  };

  const generatePlaylists = () => {
    setGenerating(true);
    setError('');

    if (reviews.length < 5) {
      setError(`You need at least 5 reviews to generate playlists. You have ${reviews.length}.`);
      setGenerating(false);
      return;
    }

    // Map reviews with track data
    const reviewedTracks = reviews.map(review => {
      const track = allTracks.find(t => t.id === review.track_id);
      return track ? { ...track, rating: review.rating, comment: review.comment } : null;
    }).filter(Boolean);

    const generatedPlaylists = [];

    // 1. Playlist: Favorites (rating >= 4)
    const favorites = reviewedTracks.filter(t => t.rating >= 4);
    if (favorites.length > 0) {
      generatedPlaylists.push({
        id: 'playlist-favorites',
        name: '⭐ Your Favorites',
        description: `Your top-rated tracks (${favorites.length} songs)`,
        tracks: favorites.sort((a, b) => b.rating - a.rating)
      });
    }

    // 2. Playlist: Discover (similar to favorites)
    if (favorites.length > 0) {
      const favoriteGenres = [...new Set(favorites.flatMap(t => t.genres || []))];
      const avgEnergy = favorites.reduce((sum, t) => sum + (t.audio_features?.energy || 0), 0) / favorites.length;
      const avgDanceability = favorites.reduce((sum, t) => sum + (t.audio_features?.danceability || 0), 0) / favorites.length;
      
      const reviewedIds = reviewedTracks.map(t => t.id);
      const similarTracks = allTracks
        .filter(t => !reviewedIds.includes(t.id))
        .filter(t => {
          const hasGenreMatch = t.genres?.some(g => favoriteGenres.includes(g));
          const energyMatch = Math.abs((t.audio_features?.energy || 0) - avgEnergy) < 0.3;
          const danceMatch = Math.abs((t.audio_features?.danceability || 0) - avgDanceability) < 0.3;
          return hasGenreMatch || (energyMatch && danceMatch);
        })
        .slice(0, 10);

      if (similarTracks.length > 0) {
        generatedPlaylists.push({
          id: 'playlist-discover',
          name: '🔍 Discover Similar',
          description: `Based on your taste (${similarTracks.length} songs)`,
          tracks: similarTracks
        });
      }
    }

    // 3. Playlist: Energetic (high energy + tempo)
    const energeticReviewed = reviewedTracks.filter(t => 
      (t.audio_features?.energy || 0) > 0.7 && t.rating >= 3
    );
    if (energeticReviewed.length >= 3) {
      const reviewedIds = reviewedTracks.map(t => t.id);
      const energeticNew = allTracks
        .filter(t => !reviewedIds.includes(t.id))
        .filter(t => (t.audio_features?.energy || 0) > 0.7)
        .slice(0, 7);
      
      const energeticPlaylist = [...energeticReviewed, ...energeticNew];
      generatedPlaylists.push({
        id: 'playlist-energetic',
        name: '⚡ High Energy',
        description: `Energetic tracks for your workout (${energeticPlaylist.length} songs)`,
        tracks: energeticPlaylist.sort((a, b) => (b.audio_features?.energy || 0) - (a.audio_features?.energy || 0))
      });
    }

    // 4. Playlist: Chill (low energy + valence)
    const chillReviewed = reviewedTracks.filter(t => 
      (t.audio_features?.energy || 0) < 0.5 && t.rating >= 3
    );
    if (chillReviewed.length >= 3) {
      const reviewedIds = reviewedTracks.map(t => t.id);
      const chillNew = allTracks
        .filter(t => !reviewedIds.includes(t.id))
        .filter(t => (t.audio_features?.energy || 0) < 0.5)
        .slice(0, 7);
      
      const chillPlaylist = [...chillReviewed, ...chillNew];
      generatedPlaylists.push({
        id: 'playlist-chill',
        name: '🌙 Chill Vibes',
        description: `Relaxing tracks for downtime (${chillPlaylist.length} songs)`,
        tracks: chillPlaylist.sort((a, b) => (a.audio_features?.energy || 0) - (b.audio_features?.energy || 0))
      });
    }

    // 5. Playlist: Dance (wysokie danceability)
    const danceReviewed = reviewedTracks.filter(t => 
      (t.audio_features?.danceability || 0) > 0.7 && t.rating >= 3
    );
    if (danceReviewed.length >= 3) {
      const reviewedIds = reviewedTracks.map(t => t.id);
      const danceNew = allTracks
        .filter(t => !reviewedIds.includes(t.id))
        .filter(t => (t.audio_features?.danceability || 0) > 0.7)
        .slice(0, 7);
      
      const dancePlaylist = [...danceReviewed, ...danceNew];
      generatedPlaylists.push({
        id: 'playlist-dance',
        name: '💃 Dance Party',
        description: `Perfect for dancing (${dancePlaylist.length} songs)`,
        tracks: dancePlaylist.sort((a, b) => (b.audio_features?.danceability || 0) - (a.audio_features?.danceability || 0))
      });
    }

    setPlaylists(generatedPlaylists);
    setGenerating(false);
  };

  const formatDuration = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const getTotalDuration = (tracks) => {
    const total = tracks.reduce((sum, t) => sum + (t.duration_ms || 0), 0);
    const minutes = Math.floor(total / 60000);
    return `${minutes} min`;
  };

  if (loading) {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #f9fafb, #f3f4f6)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '4rem', marginBottom: '1rem' }}>🎵</div>
          <p style={{ fontSize: '1.5rem', color: '#4b5563', fontWeight: 500 }}>Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: 'linear-gradient(to bottom right, #f9fafb, #f3f4f6)' }}>
      <div className="container mx-auto px-4 py-8">
        
        {/* Header */}
        <div className="mb-8">
          <h1 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '0.5rem' }}>
            Playlist Generator 🎧
          </h1>
          <p style={{ color: '#6b7280' }}>Create personalized playlists based on your reviews</p>
        </div>

        {/* Stats Card */}
        <div style={{ background: 'white', borderRadius: '1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', padding: '1.5rem', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.25rem' }}>Your Reviews</p>
              <p style={{ fontSize: '2rem', fontWeight: 'bold', color: '#3b82f6' }}>{reviews.length}</p>
            </div>
            <div>
              <p style={{ fontSize: '0.875rem', color: '#6b7280', marginBottom: '0.25rem' }}>Required</p>
              <p style={{ fontSize: '2rem', fontWeight: 'bold', color: reviews.length >= 5 ? '#10b981' : '#ef4444' }}>5</p>
            </div>
            <button
              onClick={generatePlaylists}
              disabled={reviews.length < 5 || generating}
              style={{
                background: reviews.length >= 5 ? 'linear-gradient(to right, #3b82f6, #8b5cf6)' : '#d1d5db',
                color: 'white',
                fontWeight: 'bold',
                padding: '1rem 2rem',
                borderRadius: '0.75rem',
                border: 'none',
                cursor: reviews.length >= 5 && !generating ? 'pointer' : 'not-allowed',
                boxShadow: reviews.length >= 5 ? '0 4px 6px rgba(0,0,0,0.1)' : 'none'
              }}
            >
              {generating ? '⏳ Generating...' : '🎵 Generate Playlists'}
            </button>
          </div>
          
          {reviews.length < 5 && (
            <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#fef3c7', border: '1px solid #fcd34d', borderRadius: '0.5rem', color: '#92400e' }}>
              ⚠️ You need {5 - reviews.length} more review{5 - reviews.length !== 1 ? 's' : ''} to generate playlists. 
              <Link to="/tracks" style={{ color: '#1d4ed8', fontWeight: 600, marginLeft: '0.5rem', textDecoration: 'underline' }}>
                Browse tracks
              </Link>
            </div>
          )}

          {error && (
            <div style={{ marginTop: '1rem', padding: '1rem', backgroundColor: '#fef2f2', border: '1px solid #fecaca', borderRadius: '0.5rem', color: '#dc2626' }}>
              ⚠️ {error}
            </div>
          )}
        </div>

        {/* Playlists */}
        {playlists.length === 0 && !generating && reviews.length >= 5 && (
          <div style={{ background: 'white', borderRadius: '1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', padding: '4rem', textAlign: 'center' }}>
            <div style={{ fontSize: '4rem', marginBottom: '1.5rem' }}>🎵</div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#374151', marginBottom: '0.75rem' }}>Ready to Generate</h3>
            <p style={{ color: '#6b7280', marginBottom: '2rem' }}>Click the button above to create personalized playlists</p>
          </div>
        )}

        {playlists.length > 0 && (
          <div>
            <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', color: '#1f2937', marginBottom: '1.5rem' }}>
              Your Playlists ({playlists.length})
            </h2>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
              {playlists.map((playlist) => (
                <div key={playlist.id} style={{ background: 'white', borderRadius: '1rem', boxShadow: '0 4px 6px rgba(0,0,0,0.1)', overflow: 'hidden' }}>
                  {/* Playlist Header */}
                  <div style={{ background: 'linear-gradient(to right, #3b82f6, #8b5cf6)', padding: '1.5rem', color: 'white' }}>
                    <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>{playlist.name}</h3>
                    <p style={{ opacity: 0.9, marginBottom: '0.5rem' }}>{playlist.description}</p>
                    <p style={{ fontSize: '0.875rem', opacity: 0.8 }}>{getTotalDuration(playlist.tracks)} • {playlist.tracks.length} songs</p>
                  </div>

                  {/* Tracks */}
                  <div style={{ padding: '1rem' }}>
                    <div style={{ display: 'grid', gap: '0.75rem' }}>
                      {playlist.tracks.map((track, index) => (
                        <Link
                          key={track.id}
                          to={`/track/${track.id}`}
                          style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '1rem',
                            padding: '0.75rem',
                            borderRadius: '0.5rem',
                            textDecoration: 'none',
                            transition: 'background-color 0.2s'
                          }}
                          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#f3f4f6'}
                          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                        >
                          <span style={{ fontSize: '0.875rem', color: '#9ca3af', minWidth: '1.5rem', textAlign: 'center' }}>{index + 1}</span>
                          <img 
                            src={track.image_url} 
                            alt={track.album}
                            style={{ width: '48px', height: '48px', borderRadius: '0.375rem', objectFit: 'cover' }}
                          />
                          <div style={{ flexGrow: 1, minWidth: 0 }}>
                            <p style={{ fontWeight: 600, color: '#1f2937', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', margin: 0 }}>{track.name}</p>
                            <p style={{ fontSize: '0.875rem', color: '#6b7280', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', margin: 0 }}>{track.artist}</p>
                          </div>
                          {track.rating && (
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', backgroundColor: '#fef3c7', padding: '0.25rem 0.5rem', borderRadius: '9999px' }}>
                              <span style={{ fontSize: '0.875rem' }}>⭐</span>
                              <span style={{ fontSize: '0.875rem', fontWeight: 600, color: '#92400e' }}>{track.rating}</span>
                            </div>
                          )}
                          <span style={{ fontSize: '0.875rem', color: '#9ca3af' }}>{formatDuration(track.duration_ms)}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default PlaylistGenerator;

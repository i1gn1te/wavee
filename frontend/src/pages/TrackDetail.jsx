import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { createReview } from '../services/api';

// Local track data - same as in AllTracks
const localTracks = [
  // American Rap - 10 tracks
  {
    id: "track_1", name: "Lose Yourself", artist: "Eminem", album: "8 Mile Soundtrack",
    duration_ms: 326000, image_url: "https://i.scdn.co/image/ab67616d0000b273726d48d93d02e1271774f023",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 87, energy: 0.72, danceability: 0.75, valence: 0.37, key: "E♭" }
  },
  {
    id: "track_2", name: "HUMBLE.", artist: "Kendrick Lamar", album: "DAMN.",
    duration_ms: 177000, image_url: "https://i.scdn.co/image/ab67616d0000b2738b52c6b9bc4e43d873869699",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 150, energy: 0.62, danceability: 0.91, valence: 0.43, key: "F#" }
  },
  {
    id: "track_3", name: "Sicko Mode", artist: "Travis Scott", album: "ASTROWORLD",
    duration_ms: 312000, image_url: "https://i.scdn.co/image/ab67616d0000b273072e9faef2ef7b6db63834a3",
    genres: ["hip-hop", "rap", "trap"], audio_features: { tempo: 155, energy: 0.76, danceability: 0.73, valence: 0.45, key: "C#" }
  },
  {
    id: "track_4", name: "God's Plan", artist: "Drake", album: "Scorpion",
    duration_ms: 198973, image_url: "https://i.scdn.co/image/ab67616d0000b273f907de96b9a4fbc04accc0d5",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 77, energy: 0.45, danceability: 0.75, valence: 0.36, key: "B" }
  },
  {
    id: "track_5", name: "Stronger", artist: "Kanye West", album: "Graduation",
    duration_ms: 311000, image_url: "https://i.scdn.co/image/ab67616d0000b273b5b8a0e1c0e47b4e6d5c3e9d",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 104, energy: 0.82, danceability: 0.78, valence: 0.51, key: "A" }
  },
  {
    id: "track_6", name: "The Box", artist: "Roddy Ricch", album: "Please Excuse Me for Being Antisocial",
    duration_ms: 196653, image_url: "https://i.scdn.co/image/ab67616d0000b2731ba8fc5a3b3e1f37b7419649",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 98, energy: 0.59, danceability: 0.90, valence: 0.34, key: "D#" }
  },
  {
    id: "track_7", name: "Jumpman", artist: "Drake & Future", album: "What a Time to Be Alive",
    duration_ms: 205920, image_url: "https://i.scdn.co/image/ab67616d0000b2736b2b9c2c0377e2bd2d6ed39d",
    genres: ["hip-hop", "rap", "trap"], audio_features: { tempo: 143, energy: 0.70, danceability: 0.85, valence: 0.55, key: "F" }
  },
  {
    id: "track_8", name: "Alright", artist: "Kendrick Lamar", album: "To Pimp a Butterfly",
    duration_ms: 219000, image_url: "https://i.scdn.co/image/ab67616d0000b273cdb645498cd3d8a2db4d05e1",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 94, energy: 0.71, danceability: 0.68, valence: 0.63, key: "G" }
  },
  {
    id: "track_9", name: "No Role Modelz", artist: "J. Cole", album: "2014 Forest Hills Drive",
    duration_ms: 292000, image_url: "https://i.scdn.co/image/ab67616d0000b27358267bd34420a00d5cf83a49",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 85, energy: 0.66, danceability: 0.77, valence: 0.52, key: "D" }
  },
  {
    id: "track_10", name: "Money Trees", artist: "Kendrick Lamar ft. Jay Rock", album: "good kid, m.A.A.d city",
    duration_ms: 386000, image_url: "https://i.scdn.co/image/ab67616d0000b273d28d2ebdedb220e479743797",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 89, energy: 0.58, danceability: 0.74, valence: 0.39, key: "F#" }
  },
  // Other genres - 10 tracks
  {
    id: "track_11", name: "Blinding Lights", artist: "The Weeknd", album: "After Hours",
    duration_ms: 200040, image_url: "https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36",
    genres: ["pop", "synth-pop"], audio_features: { tempo: 171, energy: 0.73, danceability: 0.51, valence: 0.33, key: "F#" }
  },
  {
    id: "track_12", name: "Bohemian Rhapsody", artist: "Queen", album: "A Night at the Opera",
    duration_ms: 354320, image_url: "https://i.scdn.co/image/ab67616d0000b273ce4f1737bc8a646c8c4bd25a",
    genres: ["rock", "classic rock"], audio_features: { tempo: 72, energy: 0.40, danceability: 0.39, valence: 0.22, key: "B♭" }
  },
  {
    id: "track_13", name: "Watermelon Sugar", artist: "Harry Styles", album: "Fine Line",
    duration_ms: 174000, image_url: "https://i.scdn.co/image/ab67616d0000b273adaa848d52b921d6c1f21f11",
    genres: ["pop", "rock"], audio_features: { tempo: 95, energy: 0.82, danceability: 0.55, valence: 0.56, key: "D" }
  },
  {
    id: "track_14", name: "Levitating", artist: "Dua Lipa", album: "Future Nostalgia",
    duration_ms: 203000, image_url: "https://i.scdn.co/image/ab67616d0000b273be841ba4bc24340152e3a79a",
    genres: ["pop", "disco"], audio_features: { tempo: 103, energy: 0.82, danceability: 0.70, valence: 0.91, key: "B" }
  },
  {
    id: "track_15", name: "Smells Like Teen Spirit", artist: "Nirvana", album: "Nevermind",
    duration_ms: 301000, image_url: "https://i.scdn.co/image/ab67616d0000b2739e7c5ec8a760e8c3fcdbc4c2",
    genres: ["grunge", "rock"], audio_features: { tempo: 117, energy: 0.91, danceability: 0.50, valence: 0.26, key: "F" }
  },
  {
    id: "track_16", name: "Stairway to Heaven", artist: "Led Zeppelin", album: "Led Zeppelin IV",
    duration_ms: 482000, image_url: "https://i.scdn.co/image/ab67616d0000b273c8a11e48c91a982d086afc69",
    genres: ["rock", "classic rock"], audio_features: { tempo: 82, energy: 0.54, danceability: 0.36, valence: 0.27, key: "A" }
  },
  {
    id: "track_17", name: "One More Time", artist: "Daft Punk", album: "Discovery",
    duration_ms: 320000, image_url: "https://i.scdn.co/image/ab67616d0000b273e5d7c894e6dfb8eb86e6c2d2",
    genres: ["electronic", "house"], audio_features: { tempo: 123, energy: 0.82, danceability: 0.61, valence: 0.81, key: "E" }
  },
  {
    id: "track_18", name: "Someone Like You", artist: "Adele", album: "21",
    duration_ms: 285000, image_url: "https://i.scdn.co/image/ab67616d0000b273893489768d051e72108308b2",
    genres: ["pop", "soul"], audio_features: { tempo: 68, energy: 0.30, danceability: 0.50, valence: 0.18, key: "A" }
  },
  {
    id: "track_19", name: "Mr. Brightside", artist: "The Killers", album: "Hot Fuss",
    duration_ms: 222000, image_url: "https://i.scdn.co/image/ab67616d0000b273ccdddd46119a4ff53eaf1f5d",
    genres: ["rock", "indie rock"], audio_features: { tempo: 148, energy: 0.92, danceability: 0.35, valence: 0.35, key: "D" }
  },
  {
    id: "track_20", name: "Bad Guy", artist: "Billie Eilish", album: "WHEN WE ALL FALL ASLEEP, WHERE DO WE GO?",
    duration_ms: 194000, image_url: "https://i.scdn.co/image/ab67616d0000b27350a3147b4edd7701a876c6ce",
    genres: ["pop", "electropop"], audio_features: { tempo: 135, energy: 0.43, danceability: 0.70, valence: 0.56, key: "G" }
  },
  // More American Rap - 20 tracks
  {
    id: "track_21", name: "Juicy", artist: "The Notorious B.I.G.", album: "Ready to Die",
    duration_ms: 305000, image_url: "https://i.scdn.co/image/ab67616d0000b273c0e495605c19e290eda89b6a",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 95, energy: 0.74, danceability: 0.89, valence: 0.76, key: "F" }
  },
  {
    id: "track_22", name: "California Love", artist: "2Pac ft. Dr. Dre", album: "All Eyez on Me",
    duration_ms: 278000, image_url: "https://i.scdn.co/image/ab67616d0000b273e3b9b9f1e3f3f3e3e3e3e3e3",
    genres: ["hip-hop", "rap", "west coast"], audio_features: { tempo: 93, energy: 0.85, danceability: 0.84, valence: 0.72, key: "C" }
  },
  {
    id: "track_23", name: "N.Y. State of Mind", artist: "Nas", album: "Illmatic",
    duration_ms: 295000, image_url: "https://i.scdn.co/image/ab67616d0000b2734c7bc52b8f6d8a3e1b3e1b3e",
    genres: ["hip-hop", "rap", "east coast"], audio_features: { tempo: 84, energy: 0.69, danceability: 0.71, valence: 0.31, key: "D" }
  },
  {
    id: "track_24", name: "Still D.R.E.", artist: "Dr. Dre ft. Snoop Dogg", album: "2001",
    duration_ms: 271000, image_url: "https://i.scdn.co/image/ab67616d0000b273e5e5e5e5e5e5e5e5e5e5e5e5",
    genres: ["hip-hop", "rap", "west coast"], audio_features: { tempo: 93, energy: 0.76, danceability: 0.82, valence: 0.54, key: "A" }
  },
  {
    id: "track_25", name: "In Da Club", artist: "50 Cent", album: "Get Rich or Die Tryin'",
    duration_ms: 253000, image_url: "https://i.scdn.co/image/ab67616d0000b273f5f5f5f5f5f5f5f5f5f5f5f5",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 90, energy: 0.81, danceability: 0.87, valence: 0.64, key: "D" }
  },
  {
    id: "track_26", name: "A Milli", artist: "Lil Wayne", album: "Tha Carter III",
    duration_ms: 223000, image_url: "https://i.scdn.co/image/ab67616d0000b273c3c3c3c3c3c3c3c3c3c3c3c3",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 80, energy: 0.77, danceability: 0.75, valence: 0.48, key: "G" }
  },
  {
    id: "track_27", name: "Hotline Bling", artist: "Drake", album: "Views",
    duration_ms: 267000, image_url: "https://i.scdn.co/image/ab67616d0000b273d3d3d3d3d3d3d3d3d3d3d3d3",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 135, energy: 0.52, danceability: 0.82, valence: 0.55, key: "F" }
  },
  {
    id: "track_28", name: "Rap God", artist: "Eminem", album: "The Marshall Mathers LP 2",
    duration_ms: 363000, image_url: "https://i.scdn.co/image/ab67616d0000b273a1a1a1a1a1a1a1a1a1a1a1a1",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 148, energy: 0.86, danceability: 0.68, valence: 0.42, key: "C" }
  },
  {
    id: "track_29", name: "m.A.A.d city", artist: "Kendrick Lamar ft. MC Eiht", album: "good kid, m.A.A.d city",
    duration_ms: 331000, image_url: "https://i.scdn.co/image/ab67616d0000b273d28d2ebdedb220e479743797",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 110, energy: 0.83, danceability: 0.66, valence: 0.29, key: "A" }
  },
  {
    id: "track_30", name: "All of the Lights", artist: "Kanye West", album: "My Beautiful Dark Twisted Fantasy",
    duration_ms: 300000, image_url: "https://i.scdn.co/image/ab67616d0000b273e2e2e2e2e2e2e2e2e2e2e2e2",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 94, energy: 0.79, danceability: 0.58, valence: 0.38, key: "E" }
  },
  {
    id: "track_31", name: "SICKO MODE", artist: "Travis Scott ft. Drake", album: "ASTROWORLD",
    duration_ms: 312820, image_url: "https://i.scdn.co/image/ab67616d0000b273072e9faef2ef7b6db63834a3",
    genres: ["hip-hop", "rap", "trap"], audio_features: { tempo: 155, energy: 0.76, danceability: 0.73, valence: 0.45, key: "C#" }
  },
  {
    id: "track_32", name: "Mask Off", artist: "Future", album: "FUTURE",
    duration_ms: 204000, image_url: "https://i.scdn.co/image/ab67616d0000b273b4b4b4b4b4b4b4b4b4b4b4b4",
    genres: ["hip-hop", "rap", "trap"], audio_features: { tempo: 150, energy: 0.64, danceability: 0.83, valence: 0.35, key: "F#" }
  },
  {
    id: "track_33", name: "XO TOUR Llif3", artist: "Lil Uzi Vert", album: "Luv Is Rage 2",
    duration_ms: 183000, image_url: "https://i.scdn.co/image/ab67616d0000b273c5c5c5c5c5c5c5c5c5c5c5c5",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 155, energy: 0.73, danceability: 0.73, valence: 0.23, key: "G" }
  },
  {
    id: "track_34", name: "Praise The Lord", artist: "A$AP Rocky ft. Skepta", album: "TESTING",
    duration_ms: 211000, image_url: "https://i.scdn.co/image/ab67616d0000b273d4d4d4d4d4d4d4d4d4d4d4d4",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 145, energy: 0.72, danceability: 0.81, valence: 0.52, key: "C" }
  },
  {
    id: "track_35", name: "EARFQUAKE", artist: "Tyler, The Creator", album: "IGOR",
    duration_ms: 190000, image_url: "https://i.scdn.co/image/ab67616d0000b273e6e6e6e6e6e6e6e6e6e6e6e6",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 158, energy: 0.61, danceability: 0.71, valence: 0.44, key: "F" }
  },
  {
    id: "track_36", name: "Life's a Bitch", artist: "Nas ft. AZ", album: "Illmatic",
    duration_ms: 218000, image_url: "https://i.scdn.co/image/ab67616d0000b2734c7bc52b8f6d8a3e1b3e1b3e",
    genres: ["hip-hop", "rap", "east coast"], audio_features: { tempo: 93, energy: 0.67, danceability: 0.74, valence: 0.42, key: "A" }
  },
  {
    id: "track_37", name: "Changes", artist: "2Pac", album: "Greatest Hits",
    duration_ms: 268000, image_url: "https://i.scdn.co/image/ab67616d0000b273f3f3f3f3f3f3f3f3f3f3f3f3",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 89, energy: 0.68, danceability: 0.76, valence: 0.38, key: "E♭" }
  },
  {
    id: "track_38", name: "Gin and Juice", artist: "Snoop Dogg", album: "Doggystyle",
    duration_ms: 213000, image_url: "https://i.scdn.co/image/ab67616d0000b273a2a2a2a2a2a2a2a2a2a2a2a2",
    genres: ["hip-hop", "rap", "west coast"], audio_features: { tempo: 105, energy: 0.78, danceability: 0.89, valence: 0.81, key: "C" }
  },
  {
    id: "track_39", name: "Empire State of Mind", artist: "Jay-Z ft. Alicia Keys", album: "The Blueprint 3",
    duration_ms: 276000, image_url: "https://i.scdn.co/image/ab67616d0000b273b3b3b3b3b3b3b3b3b3b3b3b3",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 87, energy: 0.77, danceability: 0.65, valence: 0.57, key: "B♭" }
  },
  {
    id: "track_40", name: "HIGHEST IN THE ROOM", artist: "Travis Scott", album: "JACKBOYS",
    duration_ms: 175000, image_url: "https://i.scdn.co/image/ab67616d0000b273072e9faef2ef7b6db63834a3",
    genres: ["hip-hop", "rap", "trap"], audio_features: { tempo: 135, energy: 0.59, danceability: 0.76, valence: 0.28, key: "F" }
  },
  // Polish Rap & Other
  {
    id: "track_41", name: "Skad Ty To Znasz", artist: "Sentino", album: "Polskie Tango",
    duration_ms: 234000, image_url: "https://i.scdn.co/image/ab67616d0000b273808080808080808080808080",
    genres: ["polish-rap", "rap"], audio_features: { tempo: 92, energy: 0.71, danceability: 0.79, valence: 0.58, key: "D" }
  },
  {
    id: "track_42", name: "Szampana Do Reki", artist: "Diho & Sentino", album: "Single",
    duration_ms: 207000, image_url: "https://i.scdn.co/image/ab67616d0000b273909090909090909090909090",
    genres: ["polish-rap", "rap"], audio_features: { tempo: 98, energy: 0.68, danceability: 0.85, valence: 0.67, key: "G" }
  },
  {
    id: "track_43", name: "Sentymenty", artist: "Malik Montana", album: "Sentymenty",
    duration_ms: 193000, image_url: "https://i.scdn.co/image/ab67616d0000b273a0a0a0a0a0a0a0a0a0a0a0a0",
    genres: ["polish-rap", "rap"], audio_features: { tempo: 88, energy: 0.64, danceability: 0.78, valence: 0.41, key: "F" }
  },
  {
    id: "track_44", name: "Let the Music Play", artist: "Barry White", album: "The Icon Is Love",
    duration_ms: 343000, image_url: "https://i.scdn.co/image/ab67616d0000b273b0b0b0b0b0b0b0b0b0b0b0b0",
    genres: ["soul", "r&b", "funk"], audio_features: { tempo: 118, energy: 0.71, danceability: 0.82, valence: 0.74, key: "C" }
  }
];

function TrackDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [track, setTrack] = useState(null);
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [reviewStatus, setReviewStatus] = useState('');

  useEffect(() => {
    // Find track by ID in local data
    const foundTrack = localTracks.find(t => t.id === id);
    setTrack(foundTrack);
  }, [id]);

  const handleReview = async () => {
    if (!track || rating === 0) return;
    
    try {
      await createReview(track.id, rating, comment);
      setReviewStatus('success');
      setTimeout(() => {
        setReviewStatus('');
        setRating(0);
        setComment('');
      }, 3000);
    } catch (error) {
      console.log('Error creating review:', error);
      if (error.response?.data?.error?.includes('already reviewed')) {
        setReviewStatus('exists');
      } else {
        setReviewStatus('error');
        console.error('Review error:', error.response?.data || error.message);
      }
    }
  };

  const formatDuration = (ms) => {
    const minutes = Math.floor(ms / 60000);
    const seconds = Math.floor((ms % 60000) / 1000);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  if (!track) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🎵</div>
          <p className="text-xl text-gray-400">Track not found</p>
          <Link to="/tracks" className="mt-4 inline-block px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600">
            Back to Library
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Back button */}
        <button
          onClick={() => navigate(-1)}
          className="mb-6 flex items-center gap-2 text-gray-400 hover:text-white transition"
        >
          <span>←</span> Back
        </button>

        <div className="bg-gray-900 rounded-xl p-8">
          {/* Track header */}
          <div className="flex flex-col md:flex-row gap-8 mb-8">
            {/* Album art */}
            <div className="flex-shrink-0">
              <img
                src={track.image_url}
                alt={track.album}
                className="w-64 h-64 rounded-xl shadow-2xl object-cover"
              />
            </div>

            {/* Track info */}
            <div className="flex-1">
              <p className="text-sm text-primary-400 font-medium mb-2">TRACK</p>
              <h1 className="text-5xl font-bold text-white mb-3">{track.name}</h1>
              <p className="text-2xl text-gray-400 mb-2">{track.artist}</p>
              <p className="text-gray-500 mb-4">{track.album}</p>
              <p className="text-gray-500 mb-6">{formatDuration(track.duration_ms)}</p>

              {/* Genres */}
              <div className="flex flex-wrap gap-2 mb-6">
                {track.genres.map(genre => (
                  <span key={genre} className="px-4 py-2 bg-gray-800 text-gray-300 rounded-full text-sm">
                    {genre}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Audio Features */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-white mb-4">Audio Features</h2>
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="bg-gray-800 rounded-lg p-4 text-center">
                <p className="text-3xl font-bold text-primary-400">{track.audio_features.tempo}</p>
                <p className="text-sm text-gray-400">BPM</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-4 text-center">
                <p className="text-2xl font-bold text-primary-400">{track.audio_features.key}</p>
                <p className="text-sm text-gray-400">Key</p>
              </div>
              <div className="bg-gray-800 rounded-lg p-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Energy</span>
                  <span className="text-white">{Math.round(track.audio_features.energy * 100)}%</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-red-500 rounded-full"
                    style={{ width: `${track.audio_features.energy * 100}%` }}
                  />
                </div>
              </div>
              <div className="bg-gray-800 rounded-lg p-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Danceability</span>
                  <span className="text-white">{Math.round(track.audio_features.danceability * 100)}%</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-purple-500 rounded-full"
                    style={{ width: `${track.audio_features.danceability * 100}%` }}
                  />
                </div>
              </div>
              <div className="bg-gray-800 rounded-lg p-4">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-400">Valence</span>
                  <span className="text-white">{Math.round(track.audio_features.valence * 100)}%</span>
                </div>
                <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-green-500 rounded-full"
                    style={{ width: `${track.audio_features.valence * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Review Form */}
          <div className="border-t border-gray-800 pt-8">
            <h2 className="text-2xl font-bold text-white mb-4">Write a Review</h2>

            {/* Stars */}
            <div className="mb-4">
              <label className="block text-sm text-gray-400 mb-2">Your Rating</label>
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    onClick={() => setRating(star)}
                    onMouseEnter={() => setHoverRating(star)}
                    onMouseLeave={() => setHoverRating(0)}
                    className="text-4xl transition-transform hover:scale-110"
                  >
                    <span className={
                      (hoverRating || rating) >= star
                        ? 'text-yellow-400'
                        : 'text-gray-600'
                    }>
                      ★
                    </span>
                  </button>
                ))}
                <span className="ml-2 text-gray-400 text-lg">{rating > 0 && `${rating}.0`}</span>
              </div>
            </div>

            {/* Comment */}
            <div className="mb-4">
              <label className="block text-sm text-gray-400 mb-2">Your Review (optional)</label>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="What do you think about this track?"
                className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition resize-none"
                rows="4"
              />
            </div>

            {/* Submit */}
            <button
              onClick={handleReview}
              disabled={rating === 0}
              className="py-3 px-8 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Publish Review
            </button>

            {/* Status Messages */}
            {reviewStatus === 'success' && (
              <p className="text-green-500 mt-3">✓ Review saved successfully!</p>
            )}
            {reviewStatus === 'exists' && (
              <p className="text-yellow-500 mt-3">⚠️ You've already reviewed this track</p>
            )}
            {reviewStatus === 'error' && (
              <p className="text-red-500 mt-3">✗ Failed to save review</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrackDetail;
// MOCK TRACKS - all 44 tracks synchronized with frontend
const mockTracks = [
  // American Rap - 10 tracks
  {
    id: "track_1",
    name: "Lose Yourself",
    artist: "Eminem",
    album: "8 Mile Soundtrack",
    duration_ms: 326000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273726d48d93d02e1271774f023",
    preview_url: null,
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 87, energy: 0.72, danceability: 0.75, valence: 0.37, key: "E♭" }
  },
  {
    id: "track_2",
    name: "HUMBLE.",
    artist: "Kendrick Lamar",
    album: "DAMN.",
    duration_ms: 177000,
    image_url: "https://i.scdn.co/image/ab67616d0000b2738b52c6b9bc4e43d873869699",
    preview_url: null,
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 150, energy: 0.62, danceability: 0.91, valence: 0.43, key: "F#" }
  },
  {
    id: "track_3",
    name: "Sicko Mode",
    artist: "Travis Scott",
    album: "ASTROWORLD",
    duration_ms: 312000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273072e9faef2ef7b6db63834a3",
    preview_url: null,
    genres: ["hip-hop", "rap", "trap"],
    audio_features: { tempo: 155, energy: 0.76, danceability: 0.73, valence: 0.45, key: "C#" }
  },
  {
    id: "track_4",
    name: "God's Plan",
    artist: "Drake",
    album: "Scorpion",
    duration_ms: 198973,
    image_url: "https://i.scdn.co/image/ab67616d0000b273f907de96b9a4fbc04accc0d5",
    preview_url: null,
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 77, energy: 0.45, danceability: 0.75, valence: 0.36, key: "B" }
  },
  {
    id: "track_5",
    name: "Stronger",
    artist: "Kanye West",
    album: "Graduation",
    duration_ms: 311000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273b5b8a0e1c0e47b4e6d5c3e9d",
    preview_url: null,
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 104, energy: 0.82, danceability: 0.78, valence: 0.51, key: "A" }
  },
  {
    id: "track_6",
    name: "The Box",
    artist: "Roddy Ricch",
    album: "Please Excuse Me for Being Antisocial",
    duration_ms: 196653,
    image_url: "https://i.scdn.co/image/ab67616d0000b2731ba8fc5a3b3e1f37b7419649",
    preview_url: null,
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 98, energy: 0.59, danceability: 0.90, valence: 0.34, key: "D#" }
  },
  {
    id: "track_7",
    name: "Jumpman",
    artist: "Drake & Future",
    album: "What a Time to Be Alive",
    duration_ms: 205920,
    image_url: "https://i.scdn.co/image/ab67616d0000b2736b2b9c2c0377e2bd2d6ed39d",
    preview_url: null,
    genres: ["hip-hop", "rap", "trap"],
    audio_features: { tempo: 143, energy: 0.70, danceability: 0.85, valence: 0.55, key: "F" }
  },
  {
    id: "track_8",
    name: "Alright",
    artist: "Kendrick Lamar",
    album: "To Pimp a Butterfly",
    duration_ms: 219000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273cdb645498cd3d8a2db4d05e1",
    preview_url: null,
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 94, energy: 0.71, danceability: 0.68, valence: 0.63, key: "G" }
  },
  {
    id: "track_9",
    name: "No Role Modelz",
    artist: "J. Cole",
    album: "2014 Forest Hills Drive",
    duration_ms: 292000,
    image_url: "https://i.scdn.co/image/ab67616d0000b27358267bd34420a00d5cf83a49",
    preview_url: null,
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 85, energy: 0.66, danceability: 0.77, valence: 0.52, key: "D" }
  },
  {
    id: "track_10",
    name: "Money Trees",
    artist: "Kendrick Lamar ft. Jay Rock",
    album: "good kid, m.A.A.d city",
    duration_ms: 386000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273d28d2ebdedb220e479743797",
    preview_url: null,
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 89, energy: 0.58, danceability: 0.74, valence: 0.39, key: "F#" }
  },
  // Other genres - 10 tracks
  {
    id: "track_11",
    name: "Blinding Lights",
    artist: "The Weeknd",
    album: "After Hours",
    duration_ms: 200040,
    image_url: "https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36",
    preview_url: null,
    genres: ["pop", "synth-pop"],
    audio_features: { tempo: 171, energy: 0.73, danceability: 0.51, valence: 0.33, key: "F#" }
  },
  {
    id: "track_12",
    name: "Bohemian Rhapsody",
    artist: "Queen",
    album: "A Night at the Opera",
    duration_ms: 354320,
    image_url: "https://i.scdn.co/image/ab67616d0000b273ce4f1737bc8a646c8c4bd25a",
    preview_url: null,
    genres: ["rock", "classic rock"],
    audio_features: { tempo: 72, energy: 0.40, danceability: 0.39, valence: 0.22, key: "B♭" }
  },
  {
    id: "track_13",
    name: "Watermelon Sugar",
    artist: "Harry Styles",
    album: "Fine Line",
    duration_ms: 174000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273adaa848d52b921d6c1f21f11",
    preview_url: null,
    genres: ["pop", "rock"],
    audio_features: { tempo: 95, energy: 0.82, danceability: 0.55, valence: 0.56, key: "D" }
  },
  {
    id: "track_14",
    name: "Levitating",
    artist: "Dua Lipa",
    album: "Future Nostalgia",
    duration_ms: 203000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273be841ba4bc24340152e3a79a",
    preview_url: null,
    genres: ["pop", "disco"],
    audio_features: { tempo: 103, energy: 0.82, danceability: 0.70, valence: 0.91, key: "B" }
  },
  {
    id: "track_15",
    name: "Smells Like Teen Spirit",
    artist: "Nirvana",
    album: "Nevermind",
    duration_ms: 301000,
    image_url: "https://i.scdn.co/image/ab67616d0000b2739e7c5ec8a760e8c3fcdbc4c2",
    preview_url: null,
    genres: ["grunge", "rock"],
    audio_features: { tempo: 117, energy: 0.91, danceability: 0.50, valence: 0.26, key: "F" }
  },
  {
    id: "track_16",
    name: "Stairway to Heaven",
    artist: "Led Zeppelin",
    album: "Led Zeppelin IV",
    duration_ms: 482000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273c8a11e48c91a982d086afc69",
    preview_url: null,
    genres: ["rock", "classic rock"],
    audio_features: { tempo: 82, energy: 0.54, danceability: 0.36, valence: 0.27, key: "A" }
  },
  {
    id: "track_17",
    name: "One More Time",
    artist: "Daft Punk",
    album: "Discovery",
    duration_ms: 320000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273e5d7c894e6dfb8eb86e6c2d2",
    preview_url: null,
    genres: ["electronic", "house"],
    audio_features: { tempo: 123, energy: 0.82, danceability: 0.61, valence: 0.81, key: "E" }
  },
  {
    id: "track_18",
    name: "Someone Like You",
    artist: "Adele",
    album: "21",
    duration_ms: 285000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273893489768d051e72108308b2",
    preview_url: null,
    genres: ["pop", "soul"],
    audio_features: { tempo: 68, energy: 0.30, danceability: 0.50, valence: 0.18, key: "A" }
  },
  {
    id: "track_19",
    name: "Mr. Brightside",
    artist: "The Killers",
    album: "Hot Fuss",
    duration_ms: 222000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273ccdddd46119a4ff53eaf1f5d",
    preview_url: null,
    genres: ["rock", "indie rock"],
    audio_features: { tempo: 148, energy: 0.92, danceability: 0.35, valence: 0.35, key: "D" }
  },
  {
    id: "track_20",
    name: "Bad Guy",
    artist: "Billie Eilish",
    album: "WHEN WE ALL FALL ASLEEP, WHERE DO WE GO?",
    duration_ms: 194000,
    image_url: "https://i.scdn.co/image/ab67616d0000b27350a3147b4edd7701a876c6ce",
    preview_url: null,
    genres: ["pop", "electropop"],
    audio_features: { tempo: 135, energy: 0.43, danceability: 0.70, valence: 0.56, key: "G" }
  },
  // More American Rap - 20 tracks
  {
    id: "track_21",
    name: "Juicy",
    artist: "The Notorious B.I.G.",
    album: "Ready to Die",
    duration_ms: 305000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273c0e495605c19e290eda89b6a",
    preview_url: null,
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 95, energy: 0.74, danceability: 0.89, valence: 0.76, key: "F" }
  },
  {
    id: "track_22",
    name: "California Love",
    artist: "2Pac ft. Dr. Dre",
    album: "All Eyez on Me",
    duration_ms: 278000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273e3b9b9f1e3f3f3e3e3e3e3e3",
    preview_url: null,
    genres: ["hip-hop", "rap", "west coast"],
    audio_features: { tempo: 93, energy: 0.85, danceability: 0.84, valence: 0.72, key: "C" }
  },
  {
    id: "track_23",
    name: "N.Y. State of Mind",
    artist: "Nas",
    album: "Illmatic",
    duration_ms: 295000,
    image_url: "https://i.scdn.co/image/ab67616d0000b2734c7bc52b8f6d8a3e1b3e1b3e",
    preview_url: null,
    genres: ["hip-hop", "rap", "east coast"],
    audio_features: { tempo: 84, energy: 0.69, danceability: 0.71, valence: 0.31, key: "D" }
  },
  {
    id: "track_24",
    name: "Still D.R.E.",
    artist: "Dr. Dre ft. Snoop Dogg",
    album: "2001",
    duration_ms: 271000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273e5e5e5e5e5e5e5e5e5e5e5e5",
    preview_url: null,
    genres: ["hip-hop", "rap", "west coast"],
    audio_features: { tempo: 93, energy: 0.76, danceability: 0.82, valence: 0.54, key: "A" }
  },
  {
    id: "track_25",
    name: "In Da Club",
    artist: "50 Cent",
    album: "Get Rich or Die Tryin'",
    duration_ms: 253000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273f5f5f5f5f5f5f5f5f5f5f5f5",
    preview_url: null,
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 90, energy: 0.81, danceability: 0.87, valence: 0.64, key: "D" }
  },
  {
    id: "track_26",
    name: "A Milli",
    artist: "Lil Wayne",
    album: "Tha Carter III",
    duration_ms: 223000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273c3c3c3c3c3c3c3c3c3c3c3c3",
    preview_url: null,
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 80, energy: 0.77, danceability: 0.75, valence: 0.48, key: "G" }
  },
  {
    id: "track_27",
    name: "Hotline Bling",
    artist: "Drake",
    album: "Views",
    duration_ms: 267000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273d3d3d3d3d3d3d3d3d3d3d3d3",
    preview_url: null,
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 135, energy: 0.52, danceability: 0.82, valence: 0.55, key: "F" }
  },
  {
    id: "track_28",
    name: "Rap God",
    artist: "Eminem",
    album: "The Marshall Mathers LP 2",
    duration_ms: 363000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273a1a1a1a1a1a1a1a1a1a1a1a1",
    preview_url: null,
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 148, energy: 0.86, danceability: 0.68, valence: 0.42, key: "C" }
  },
  {
    id: "track_29",
    name: "m.A.A.d city",
    artist: "Kendrick Lamar ft. MC Eiht",
    album: "good kid, m.A.A.d city",
    duration_ms: 331000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273d28d2ebdedb220e479743797",
    preview_url: null,
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 110, energy: 0.83, danceability: 0.66, valence: 0.29, key: "A" }
  },
  {
    id: "track_30",
    name: "All of the Lights",
    artist: "Kanye West",
    album: "My Beautiful Dark Twisted Fantasy",
    duration_ms: 300000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273e2e2e2e2e2e2e2e2e2e2e2e2",
    preview_url: null,
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 94, energy: 0.79, danceability: 0.58, valence: 0.38, key: "E" }
  },
  {
    id: "track_31",
    name: "SICKO MODE",
    artist: "Travis Scott ft. Drake",
    album: "ASTROWORLD",
    duration_ms: 312820,
    image_url: "https://i.scdn.co/image/ab67616d0000b273072e9faef2ef7b6db63834a3",
    preview_url: null,
    genres: ["hip-hop", "rap", "trap"],
    audio_features: { tempo: 155, energy: 0.76, danceability: 0.73, valence: 0.45, key: "C#" }
  },
  {
    id: "track_32",
    name: "Mask Off",
    artist: "Future",
    album: "FUTURE",
    duration_ms: 204000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273b4b4b4b4b4b4b4b4b4b4b4b4",
    preview_url: null,
    genres: ["hip-hop", "rap", "trap"],
    audio_features: { tempo: 150, energy: 0.64, danceability: 0.83, valence: 0.35, key: "F#" }
  },
  {
    id: "track_33",
    name: "XO TOUR Llif3",
    artist: "Lil Uzi Vert",
    album: "Luv Is Rage 2",
    duration_ms: 183000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273c5c5c5c5c5c5c5c5c5c5c5c5",
    preview_url: null,
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 155, energy: 0.73, danceability: 0.73, valence: 0.23, key: "G" }
  },
  {
    id: "track_34",
    name: "Praise The Lord",
    artist: "A$AP Rocky ft. Skepta",
    album: "TESTING",
    duration_ms: 211000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273d4d4d4d4d4d4d4d4d4d4d4d4",
    preview_url: null,
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 145, energy: 0.72, danceability: 0.81, valence: 0.52, key: "C" }
  },
  {
    id: "track_35",
    name: "EARFQUAKE",
    artist: "Tyler, The Creator",
    album: "IGOR",
    duration_ms: 190000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273e6e6e6e6e6e6e6e6e6e6e6e6",
    preview_url: null,
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 158, energy: 0.61, danceability: 0.71, valence: 0.44, key: "F" }
  },
  {
    id: "track_36",
    name: "Life's a Bitch",
    artist: "Nas ft. AZ",
    album: "Illmatic",
    duration_ms: 218000,
    image_url: "https://i.scdn.co/image/ab67616d0000b2734c7bc52b8f6d8a3e1b3e1b3e",
    preview_url: null,
    genres: ["hip-hop", "rap", "east coast"],
    audio_features: { tempo: 93, energy: 0.67, danceability: 0.74, valence: 0.42, key: "A" }
  },
  {
    id: "track_37",
    name: "Changes",
    artist: "2Pac",
    album: "Greatest Hits",
    duration_ms: 268000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273f3f3f3f3f3f3f3f3f3f3f3f3",
    preview_url: null,
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 89, energy: 0.68, danceability: 0.76, valence: 0.38, key: "E♭" }
  },
  {
    id: "track_38",
    name: "Gin and Juice",
    artist: "Snoop Dogg",
    album: "Doggystyle",
    duration_ms: 213000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273a2a2a2a2a2a2a2a2a2a2a2a2",
    preview_url: null,
    genres: ["hip-hop", "rap", "west coast"],
    audio_features: { tempo: 105, energy: 0.78, danceability: 0.89, valence: 0.81, key: "C" }
  },
  {
    id: "track_39",
    name: "Empire State of Mind",
    artist: "Jay-Z ft. Alicia Keys",
    album: "The Blueprint 3",
    duration_ms: 276000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273b3b3b3b3b3b3b3b3b3b3b3b3",
    preview_url: null,
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 87, energy: 0.77, danceability: 0.65, valence: 0.57, key: "B♭" }
  },
  {
    id: "track_40",
    name: "HIGHEST IN THE ROOM",
    artist: "Travis Scott",
    album: "JACKBOYS",
    duration_ms: 175000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273072e9faef2ef7b6db63834a3",
    preview_url: null,
    genres: ["hip-hop", "rap", "trap"],
    audio_features: { tempo: 135, energy: 0.59, danceability: 0.76, valence: 0.28, key: "F" }
  },
  // Polish Rap & Other
  {
    id: "track_41",
    name: "Skad Ty To Znasz",
    artist: "Sentino",
    album: "Polskie Tango",
    duration_ms: 234000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273808080808080808080808080",
    preview_url: null,
    genres: ["polish-rap", "rap"],
    audio_features: { tempo: 92, energy: 0.71, danceability: 0.79, valence: 0.58, key: "D" }
  },
  {
    id: "track_42",
    name: "Szampana Do Reki",
    artist: "Diho & Sentino",
    album: "Single",
    duration_ms: 207000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273909090909090909090909090",
    preview_url: null,
    genres: ["polish-rap", "rap"],
    audio_features: { tempo: 98, energy: 0.68, danceability: 0.85, valence: 0.67, key: "G" }
  },
  {
    id: "track_43",
    name: "Sentymenty",
    artist: "Malik Montana",
    album: "Sentymenty",
    duration_ms: 193000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273a0a0a0a0a0a0a0a0a0a0a0a0",
    preview_url: null,
    genres: ["polish-rap", "rap"],
    audio_features: { tempo: 88, energy: 0.64, danceability: 0.78, valence: 0.41, key: "F" }
  },
  {
    id: "track_44",
    name: "Let the Music Play",
    artist: "Barry White",
    album: "The Icon Is Love",
    duration_ms: 343000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273b0b0b0b0b0b0b0b0b0b0b0b0",
    preview_url: null,
    genres: ["soul", "r&b", "funk"],
    audio_features: { tempo: 118, energy: 0.71, danceability: 0.82, valence: 0.74, key: "C" }
  },
  // Additional tracks 45-100 (56 more tracks)
  {
    id: "track_45",
    name: "Starboy",
    artist: "The Weeknd ft. Daft Punk",
    album: "Starboy",
    duration_ms: 230453,
    image_url: "https://i.scdn.co/image/ab67616d0000b2734718e2b124f79258be7bc452",
    preview_url: null,
    genres: ["pop", "r&b"],
    audio_features: { tempo: 186, energy: 0.59, danceability: 0.68, valence: 0.49, key: "F" }
  },
  {
    id: "track_46",
    name: "Uptown Funk",
    artist: "Mark Ronson ft. Bruno Mars",
    album: "Uptown Special",
    duration_ms: 269667,
    image_url: "https://i.scdn.co/image/ab67616d0000b273e419ccba0baa8bd3f3d7abf2",
    preview_url: null,
    genres: ["funk", "pop"],
    audio_features: { tempo: 115, energy: 0.89, danceability: 0.86, valence: 0.96, key: "D" }
  },
  {
    id: "track_47",
    name: "Get Lucky",
    artist: "Daft Punk ft. Pharrell Williams",
    album: "Random Access Memories",
    duration_ms: 369000,
    image_url: "https://i.scdn.co/image/ab67616d0000b2739b9b36b0e22870b9f542d937",
    preview_url: null,
    genres: ["electronic", "disco"],
    audio_features: { tempo: 116, energy: 0.75, danceability: 0.87, valence: 0.88, key: "F#" }
  },
  {
    id: "track_48",
    name: "Purple Rain",
    artist: "Prince",
    album: "Purple Rain",
    duration_ms: 524000,
    image_url: "https://i.scdn.co/image/ab67616d0000b2737a0e50f6b5f23348f84491c0",
    preview_url: null,
    genres: ["rock", "pop"],
    audio_features: { tempo: 60, energy: 0.52, danceability: 0.39, valence: 0.31, key: "B♭" }
  },
  {
    id: "track_49",
    name: "Sweet Child O' Mine",
    artist: "Guns N' Roses",
    album: "Appetite for Destruction",
    duration_ms: 356000,
    image_url: "https://i.scdn.co/image/ab67616d0000b27321ebf49b3292c3f0f575f0f5",
    preview_url: null,
    genres: ["rock", "hard rock"],
    audio_features: { tempo: 125, energy: 0.93, danceability: 0.49, valence: 0.69, key: "D" }
  },
  {
    id: "track_50",
    name: "Thriller",
    artist: "Michael Jackson",
    album: "Thriller",
    duration_ms: 357000,
    image_url: "https://i.scdn.co/image/ab67616d0000b27351630f0f26aff5bbf9e10835",
    preview_url: null,
    genres: ["pop", "funk"],
    audio_features: { tempo: 118, energy: 0.67, danceability: 0.82, valence: 0.45, key: "C#" }
  },
  {
    id: "track_51",
    name: "Billie Jean",
    artist: "Michael Jackson",
    album: "Thriller",
    duration_ms: 294000,
    image_url: "https://i.scdn.co/image/ab67616d0000b27351630f0f26aff5bbf9e10835",
    preview_url: null,
    genres: ["pop", "disco"],
    audio_features: { tempo: 117, energy: 0.63, danceability: 0.88, valence: 0.82, key: "F#" }
  },
  {
    id: "track_52",
    name: "Superstition",
    artist: "Stevie Wonder",
    album: "Talking Book",
    duration_ms: 246000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273e5e5e5e5e5e5e5e5e5e5e5e5",
    preview_url: null,
    genres: ["funk", "soul"],
    audio_features: { tempo: 100, energy: 0.77, danceability: 0.73, valence: 0.85, key: "E♭" }
  },
  {
    id: "track_53",
    name: "Crazy",
    artist: "Gnarls Barkley",
    album: "St. Elsewhere",
    duration_ms: 179000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273d1d1d1d1d1d1d1d1d1d1d1d1",
    preview_url: null,
    genres: ["soul", "pop"],
    audio_features: { tempo: 112, energy: 0.66, danceability: 0.59, valence: 0.38, key: "C" }
  },
  {
    id: "track_54",
    name: "Radioactive",
    artist: "Imagine Dragons",
    album: "Night Visions",
    duration_ms: 187000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273b83b5c1c18140b329f2098a",
    preview_url: null,
    genres: ["rock", "indie"],
    audio_features: { tempo: 136, energy: 0.82, danceability: 0.61, valence: 0.31, key: "B" }
  },
  {
    id: "track_55",
    name: "Seven Nation Army",
    artist: "The White Stripes",
    album: "Elephant",
    duration_ms: 232000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273e2e2e2e2e2e2e2e2e2e2e2e2",
    preview_url: null,
    genres: ["rock", "alternative"],
    audio_features: { tempo: 124, energy: 0.88, danceability: 0.44, valence: 0.36, key: "E" }
  },
  {
    id: "track_56",
    name: "Fix You",
    artist: "Coldplay",
    album: "X&Y",
    duration_ms: 294000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273de09e0e9e9e9e9e9e9e9e9e9",
    preview_url: null,
    genres: ["rock", "alternative"],
    audio_features: { tempo: 138, energy: 0.54, danceability: 0.38, valence: 0.23, key: "E♭" }
  },
  {
    id: "track_57",
    name: "Clocks",
    artist: "Coldplay",
    album: "A Rush of Blood to the Head",
    duration_ms: 309000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273cd5d2b7e5c2e2e2e2e2e2e2",
    preview_url: null,
    genres: ["rock", "alternative"],
    audio_features: { tempo: 131, energy: 0.73, danceability: 0.49, valence: 0.43, key: "E♭" }
  },
  {
    id: "track_58",
    name: "Viva La Vida",
    artist: "Coldplay",
    album: "Viva la Vida",
    duration_ms: 242000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273f0f0f0f0f0f0f0f0f0f0f0f0",
    preview_url: null,
    genres: ["rock", "alternative"],
    audio_features: { tempo: 138, energy: 0.65, danceability: 0.51, valence: 0.67, key: "A♭" }
  },
  {
    id: "track_59",
    name: "Don't Stop Believin'",
    artist: "Journey",
    album: "Escape",
    duration_ms: 249000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273c4c4c4c4c4c4c4c4c4c4c4c4",
    preview_url: null,
    genres: ["rock", "classic rock"],
    audio_features: { tempo: 119, energy: 0.71, danceability: 0.58, valence: 0.79, key: "E" }
  },
  {
    id: "track_60",
    name: "Sweet Home Alabama",
    artist: "Lynyrd Skynyrd",
    album: "Second Helping",
    duration_ms: 284000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273b5b5b5b5b5b5b5b5b5b5b5b5",
    preview_url: null,
    genres: ["rock", "southern rock"],
    audio_features: { tempo: 100, energy: 0.74, danceability: 0.58, valence: 0.88, key: "G" }
  },
  {
    id: "track_61",
    name: "Take On Me",
    artist: "a-ha",
    album: "Hunting High and Low",
    duration_ms: 225000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273a6a6a6a6a6a6a6a6a6a6a6a6",
    preview_url: null,
    genres: ["synth-pop", "new wave"],
    audio_features: { tempo: 169, energy: 0.83, danceability: 0.62, valence: 0.95, key: "A" }
  },
  {
    id: "track_62",
    name: "Every Breath You Take",
    artist: "The Police",
    album: "Synchronicity",
    duration_ms: 253000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273a7a7a7a7a7a7a7a7a7a7a7a7",
    preview_url: null,
    genres: ["rock", "new wave"],
    audio_features: { tempo: 117, energy: 0.45, danceability: 0.73, valence: 0.29, key: "A" }
  },
  {
    id: "track_63",
    name: "Shape of You",
    artist: "Ed Sheeran",
    album: "÷ (Divide)",
    duration_ms: 233713,
    image_url: "https://i.scdn.co/image/ab67616d0000b273ba5db46f4b838ef6027e6f96",
    preview_url: null,
    genres: ["pop", "dancehall"],
    audio_features: { tempo: 96, energy: 0.65, danceability: 0.83, valence: 0.93, key: "C#" }
  },
  {
    id: "track_64",
    name: "Thinking Out Loud",
    artist: "Ed Sheeran",
    album: "x",
    duration_ms: 281560,
    image_url: "https://i.scdn.co/image/ab67616d0000b273a8a8a8a8a8a8a8a8a8a8a8a8",
    preview_url: null,
    genres: ["pop", "soul"],
    audio_features: { tempo: 79, energy: 0.44, danceability: 0.78, valence: 0.93, key: "D" }
  },
  {
    id: "track_65",
    name: "Can't Stop the Feeling!",
    artist: "Justin Timberlake",
    album: "Trolls OST",
    duration_ms: 236000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273a9a9a9a9a9a9a9a9a9a9a9a9",
    preview_url: null,
    genres: ["pop", "funk"],
    audio_features: { tempo: 113, energy: 0.84, danceability: 0.65, valence: 0.96, key: "C" }
  },
  {
    id: "track_66",
    name: "Happy",
    artist: "Pharrell Williams",
    album: "Girl",
    duration_ms: 232640,
    image_url: "https://i.scdn.co/image/ab67616d0000b273b0b0b0b0b0b0b0b0b0b0b0b0",
    preview_url: null,
    genres: ["pop", "soul"],
    audio_features: { tempo: 160, energy: 0.81, danceability: 0.65, valence: 0.96, key: "F" }
  },
  {
    id: "track_67",
    name: "Shallow",
    artist: "Lady Gaga & Bradley Cooper",
    album: "A Star Is Born",
    duration_ms: 215733,
    image_url: "https://i.scdn.co/image/ab67616d0000b273b1b1b1b1b1b1b1b1b1b1b1b1",
    preview_url: null,
    genres: ["pop", "rock"],
    audio_features: { tempo: 96, energy: 0.57, danceability: 0.42, valence: 0.36, key: "G" }
  },
  {
    id: "track_68",
    name: "Rolling in the Deep",
    artist: "Adele",
    album: "21",
    duration_ms: 228000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273893489768d051e72108308b2",
    preview_url: null,
    genres: ["pop", "soul"],
    audio_features: { tempo: 105, energy: 0.75, danceability: 0.73, valence: 0.43, key: "C" }
  },
  {
    id: "track_69",
    name: "Set Fire to the Rain",
    artist: "Adele",
    album: "21",
    duration_ms: 242000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273893489768d051e72108308b2",
    preview_url: null,
    genres: ["pop", "soul"],
    audio_features: { tempo: 108, energy: 0.69, danceability: 0.58, valence: 0.28, key: "D" }
  },
  {
    id: "track_70",
    name: "Titanium",
    artist: "David Guetta ft. Sia",
    album: "Nothing but the Beat",
    duration_ms: 245000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273b2b2b2b2b2b2b2b2b2b2b2b2",
    preview_url: null,
    genres: ["electronic", "pop"],
    audio_features: { tempo: 126, energy: 0.79, danceability: 0.64, valence: 0.36, key: "E♭" }
  },
  {
    id: "track_71",
    name: "Wake Me Up",
    artist: "Avicii",
    album: "True",
    duration_ms: 247000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273b3b3b3b3b3b3b3b3b3b3b3b3",
    preview_url: null,
    genres: ["electronic", "dance"],
    audio_features: { tempo: 124, energy: 0.69, danceability: 0.59, valence: 0.47, key: "B" }
  },
  {
    id: "track_72",
    name: "Levels",
    artist: "Avicii",
    album: "Levels",
    duration_ms: 203000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273b4b4b4b4b4b4b4b4b4b4b4b4",
    preview_url: null,
    genres: ["electronic", "house"],
    audio_features: { tempo: 126, energy: 0.85, danceability: 0.76, valence: 0.83, key: "C" }
  },
  {
    id: "track_73",
    name: "Animals",
    artist: "Martin Garrix",
    album: "Animals",
    duration_ms: 303000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273b5b5b5b5b5b5b5b5b5b5b5b5",
    preview_url: null,
    genres: ["electronic", "big room"],
    audio_features: { tempo: 128, energy: 0.94, danceability: 0.55, valence: 0.29, key: "C#" }
  },
  {
    id: "track_74",
    name: "Lean On",
    artist: "Major Lazer & DJ Snake ft. MØ",
    album: "Peace Is the Mission",
    duration_ms: 176000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273b6b6b6b6b6b6b6b6b6b6b6b6",
    preview_url: null,
    genres: ["electronic", "moombahton"],
    audio_features: { tempo: 98, energy: 0.74, danceability: 0.76, valence: 0.63, key: "F#" }
  },
  {
    id: "track_75",
    name: "Counting Stars",
    artist: "OneRepublic",
    album: "Native",
    duration_ms: 257000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273b7b7b7b7b7b7b7b7b7b7b7b7",
    preview_url: null,
    genres: ["pop", "rock"],
    audio_features: { tempo: 122, energy: 0.73, danceability: 0.68, valence: 0.52, key: "C#" }
  },
  {
    id: "track_76",
    name: "Demons",
    artist: "Imagine Dragons",
    album: "Night Visions",
    duration_ms: 175000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273b83b5c1c18140b329f2098a",
    preview_url: null,
    genres: ["rock", "indie"],
    audio_features: { tempo: 90, energy: 0.51, danceability: 0.61, valence: 0.22, key: "E♭" }
  },
  {
    id: "track_77",
    name: "Believer",
    artist: "Imagine Dragons",
    album: "Evolve",
    duration_ms: 204000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273b8b8b8b8b8b8b8b8b8b8b8b8",
    preview_url: null,
    genres: ["rock", "indie"],
    audio_features: { tempo: 125, energy: 0.78, danceability: 0.78, valence: 0.33, key: "B♭" }
  },
  {
    id: "track_78",
    name: "Thunder",
    artist: "Imagine Dragons",
    album: "Evolve",
    duration_ms: 187000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273b8b8b8b8b8b8b8b8b8b8b8b8",
    preview_url: null,
    genres: ["rock", "indie"],
    audio_features: { tempo: 168, energy: 0.57, danceability: 0.61, valence: 0.23, key: "C" }
  },
  {
    id: "track_79",
    name: "Sunflower",
    artist: "Post Malone & Swae Lee",
    album: "Spider-Man: Into the Spider-Verse",
    duration_ms: 158000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273b9b9b9b9b9b9b9b9b9b9b9b9",
    preview_url: null,
    genres: ["hip-hop", "pop"],
    audio_features: { tempo: 90, energy: 0.48, danceability: 0.76, valence: 0.77, key: "D" }
  },
  {
    id: "track_80",
    name: "Circles",
    artist: "Post Malone",
    album: "Hollywood's Bleeding",
    duration_ms: 215280,
    image_url: "https://i.scdn.co/image/ab67616d0000b273c0c0c0c0c0c0c0c0c0c0c0c0",
    preview_url: null,
    genres: ["hip-hop", "pop"],
    audio_features: { tempo: 120, energy: 0.76, danceability: 0.70, valence: 0.55, key: "C" }
  },
  {
    id: "track_81",
    name: "Rockstar",
    artist: "Post Malone ft. 21 Savage",
    album: "Beerbongs & Bentleys",
    duration_ms: 218146,
    image_url: "https://i.scdn.co/image/ab67616d0000b273c1c1c1c1c1c1c1c1c1c1c1c1",
    preview_url: null,
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 160, energy: 0.52, danceability: 0.74, valence: 0.13, key: "G#" }
  },
  {
    id: "track_82",
    name: "Better Now",
    artist: "Post Malone",
    album: "Beerbongs & Bentleys",
    duration_ms: 231266,
    image_url: "https://i.scdn.co/image/ab67616d0000b273c1c1c1c1c1c1c1c1c1c1c1c1",
    preview_url: null,
    genres: ["hip-hop", "pop"],
    audio_features: { tempo: 145, energy: 0.68, danceability: 0.68, valence: 0.33, key: "A" }
  },
  {
    id: "track_83",
    name: "Old Town Road",
    artist: "Lil Nas X ft. Billy Ray Cyrus",
    album: "7",
    duration_ms: 157000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273c2c2c2c2c2c2c2c2c2c2c2c2",
    preview_url: null,
    genres: ["country rap", "hip-hop"],
    audio_features: { tempo: 136, energy: 0.62, danceability: 0.88, valence: 0.64, key: "D" }
  },
  {
    id: "track_84",
    name: "Montero (Call Me By Your Name)",
    artist: "Lil Nas X",
    album: "Montero",
    duration_ms: 137000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273c3c3c3c3c3c3c3c3c3c3c3c3",
    preview_url: null,
    genres: ["hip-hop", "pop"],
    audio_features: { tempo: 178, energy: 0.69, danceability: 0.59, valence: 0.43, key: "F#" }
  },
  {
    id: "track_85",
    name: "Peaches",
    artist: "Justin Bieber ft. Daniel Caesar & Giveon",
    album: "Justice",
    duration_ms: 198000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273c4c4c4c4c4c4c4c4c4c4c4c4",
    preview_url: null,
    genres: ["pop", "r&b"],
    audio_features: { tempo: 90, energy: 0.52, danceability: 0.68, valence: 0.88, key: "C#" }
  },
  {
    id: "track_86",
    name: "Stay",
    artist: "The Kid LAROI & Justin Bieber",
    album: "F*ck Love 3: Over You",
    duration_ms: 141806,
    image_url: "https://i.scdn.co/image/ab67616d0000b273c5c5c5c5c5c5c5c5c5c5c5c5",
    preview_url: null,
    genres: ["pop", "hip-hop"],
    audio_features: { tempo: 170, energy: 0.76, danceability: 0.59, valence: 0.48, key: "C" }
  },
  {
    id: "track_87",
    name: "Drivers License",
    artist: "Olivia Rodrigo",
    album: "SOUR",
    duration_ms: 242000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273c6c6c6c6c6c6c6c6c6c6c6c6",
    preview_url: null,
    genres: ["pop", "alternative"],
    audio_features: { tempo: 144, energy: 0.42, danceability: 0.59, valence: 0.14, key: "B♭" }
  },
  {
    id: "track_88",
    name: "Good 4 U",
    artist: "Olivia Rodrigo",
    album: "SOUR",
    duration_ms: 178000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273c6c6c6c6c6c6c6c6c6c6c6c6",
    preview_url: null,
    genres: ["pop", "rock"],
    audio_features: { tempo: 166, energy: 0.66, danceability: 0.56, valence: 0.67, key: "F" }
  },
  {
    id: "track_89",
    name: "As It Was",
    artist: "Harry Styles",
    album: "Harry's House",
    duration_ms: 167303,
    image_url: "https://i.scdn.co/image/ab67616d0000b273c7c7c7c7c7c7c7c7c7c7c7c7",
    preview_url: null,
    genres: ["pop", "indie"],
    audio_features: { tempo: 174, energy: 0.73, danceability: 0.52, valence: 0.68, key: "A" }
  },
  {
    id: "track_90",
    name: "Heat Waves",
    artist: "Glass Animals",
    album: "Dreamland",
    duration_ms: 238805,
    image_url: "https://i.scdn.co/image/ab67616d0000b273c8c8c8c8c8c8c8c8c8c8c8c8",
    preview_url: null,
    genres: ["indie", "alternative"],
    audio_features: { tempo: 80, energy: 0.76, danceability: 0.76, valence: 0.55, key: "D" }
  },
  {
    id: "track_91",
    name: "Shivers",
    artist: "Ed Sheeran",
    album: "=",
    duration_ms: 207160,
    image_url: "https://i.scdn.co/image/ab67616d0000b273c9c9c9c9c9c9c9c9c9c9c9c9",
    preview_url: null,
    genres: ["pop", "dance"],
    audio_features: { tempo: 141, energy: 0.84, danceability: 0.68, valence: 0.70, key: "G" }
  },
  {
    id: "track_92",
    name: "abcdefu",
    artist: "GAYLE",
    album: "a study of the human experience volume one",
    duration_ms: 168493,
    image_url: "https://i.scdn.co/image/ab67616d0000b273d0d0d0d0d0d0d0d0d0d0d0d0",
    preview_url: null,
    genres: ["pop", "alternative"],
    audio_features: { tempo: 135, energy: 0.80, danceability: 0.57, valence: 0.69, key: "G" }
  },
  {
    id: "track_93",
    name: "Levitating",
    artist: "Dua Lipa ft. DaBaby",
    album: "Future Nostalgia",
    duration_ms: 203000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273be841ba4bc24340152e3a79a",
    preview_url: null,
    genres: ["pop", "disco"],
    audio_features: { tempo: 103, energy: 0.82, danceability: 0.70, valence: 0.91, key: "B" }
  },
  {
    id: "track_94",
    name: "Don't Start Now",
    artist: "Dua Lipa",
    album: "Future Nostalgia",
    duration_ms: 183290,
    image_url: "https://i.scdn.co/image/ab67616d0000b273be841ba4bc24340152e3a79a",
    preview_url: null,
    genres: ["pop", "disco"],
    audio_features: { tempo: 124, energy: 0.79, danceability: 0.79, valence: 0.68, key: "A" }
  },
  {
    id: "track_95",
    name: "Physical",
    artist: "Dua Lipa",
    album: "Future Nostalgia",
    duration_ms: 194000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273be841ba4bc24340152e3a79a",
    preview_url: null,
    genres: ["pop", "dance"],
    audio_features: { tempo: 144, energy: 0.90, danceability: 0.79, valence: 0.86, key: "G" }
  },
  {
    id: "track_96",
    name: "Save Your Tears",
    artist: "The Weeknd",
    album: "After Hours",
    duration_ms: 215626,
    image_url: "https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36",
    preview_url: null,
    genres: ["pop", "r&b"],
    audio_features: { tempo: 118, energy: 0.83, danceability: 0.68, valence: 0.43, key: "C" }
  },
  {
    id: "track_97",
    name: "After Hours",
    artist: "The Weeknd",
    album: "After Hours",
    duration_ms: 361000,
    image_url: "https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36",
    preview_url: null,
    genres: ["pop", "r&b"],
    audio_features: { tempo: 104, energy: 0.58, danceability: 0.52, valence: 0.19, key: "F" }
  },
  {
    id: "track_98",
    name: "Hawái",
    artist: "Maluma",
    album: "Papi Juancho",
    duration_ms: 207813,
    image_url: "https://i.scdn.co/image/ab67616d0000b273d1d1d1d1d1d1d1d1d1d1d1d1",
    preview_url: null,
    genres: ["reggaeton", "latin"],
    audio_features: { tempo: 120, energy: 0.79, danceability: 0.77, valence: 0.58, key: "F#" }
  },
  {
    id: "track_99",
    name: "Tusa",
    artist: "KAROL G & Nicki Minaj",
    album: "Ocean",
    duration_ms: 200960,
    image_url: "https://i.scdn.co/image/ab67616d0000b273d2d2d2d2d2d2d2d2d2d2d2d2",
    preview_url: null,
    genres: ["reggaeton", "latin"],
    audio_features: { tempo: 96, energy: 0.75, danceability: 0.74, valence: 0.61, key: "A" }
  },
  {
    id: "track_100",
    name: "Dakiti",
    artist: "Bad Bunny & Jhay Cortez",
    album: "El Último Tour Del Mundo",
    duration_ms: 205090,
    image_url: "https://i.scdn.co/image/ab67616d0000b273d3d3d3d3d3d3d3d3d3d3d3d3",
    preview_url: null,
    genres: ["reggaeton", "latin"],
    audio_features: { tempo: 92, energy: 0.63, danceability: 0.79, valence: 0.55, key: "B♭" }
  }
];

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
  
  if (preferences.energy === 'low') {
    filtered = filtered.filter(t => t.audio_features.energy < 0.4);
  } else if (preferences.energy === 'medium') {
    filtered = filtered.filter(t => t.audio_features.energy >= 0.4 && t.audio_features.energy < 0.7);
  } else if (preferences.energy === 'high') {
    filtered = filtered.filter(t => t.audio_features.energy >= 0.7);
  }
  
  if (preferences.tempo === 'slow') {
    filtered = filtered.filter(t => t.audio_features.tempo < 90);
  } else if (preferences.tempo === 'medium') {
    filtered = filtered.filter(t => t.audio_features.tempo >= 90 && t.audio_features.tempo < 120);
  } else if (preferences.tempo === 'fast') {
    filtered = filtered.filter(t => t.audio_features.tempo >= 120);
  }
  
  if (preferences.mood === 'sad') {
    filtered = filtered.filter(t => t.audio_features.valence < 0.4);
  } else if (preferences.mood === 'neutral') {
    filtered = filtered.filter(t => t.audio_features.valence >= 0.4 && t.audio_features.valence < 0.7);
  } else if (preferences.mood === 'happy') {
    filtered = filtered.filter(t => t.audio_features.valence >= 0.7);
  }
  
  if (preferences.genre) {
    filtered = filtered.filter(t => 
      t.genres.some(g => g.toLowerCase().includes(preferences.genre.toLowerCase()))
    );
  }
  
  if (filtered.length === 0) {
    filtered = mockTracks;
  }
  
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
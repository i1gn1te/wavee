import { useState, useEffect } from 'react';
import { getAllTracks, getGenres } from '../services/api';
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
  },
  // More American Rap - 20 tracks
  {
    id: "track_21",
    name: "Juicy",
    artist: "The Notorious B.I.G.",
    album: "Ready to Die",
    duration_ms: 305000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273c0e495605c19e290eda89b6a",
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 95, energy: 0.74, danceability: 0.89, valence: 0.76 }
  },
  {
    id: "track_22",
    name: "California Love",
    artist: "2Pac ft. Dr. Dre",
    album: "All Eyez on Me",
    duration_ms: 278000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273e3b9b9f1e3f3f3e3e3e3e3e3",
    genres: ["hip-hop", "rap", "west coast"],
    audio_features: { tempo: 93, energy: 0.85, danceability: 0.84, valence: 0.72 }
  },
  {
    id: "track_23",
    name: "N.Y. State of Mind",
    artist: "Nas",
    album: "Illmatic",
    duration_ms: 295000,
    image_url: "https://i.scdn.co/image/ab67616d0000b2734c7bc52b8f6d8a3e1b3e1b3e",
    genres: ["hip-hop", "rap", "east coast"],
    audio_features: { tempo: 84, energy: 0.69, danceability: 0.71, valence: 0.31 }
  },
  {
    id: "track_24",
    name: "Still D.R.E.",
    artist: "Dr. Dre ft. Snoop Dogg",
    album: "2001",
    duration_ms: 271000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273e5e5e5e5e5e5e5e5e5e5e5e5",
    genres: ["hip-hop", "rap", "west coast"],
    audio_features: { tempo: 93, energy: 0.76, danceability: 0.82, valence: 0.54 }
  },
  {
    id: "track_25",
    name: "In Da Club",
    artist: "50 Cent",
    album: "Get Rich or Die Tryin'",
    duration_ms: 253000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273f5f5f5f5f5f5f5f5f5f5f5f5",
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 90, energy: 0.81, danceability: 0.87, valence: 0.64 }
  },
  {
    id: "track_26",
    name: "A Milli",
    artist: "Lil Wayne",
    album: "Tha Carter III",
    duration_ms: 223000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273c3c3c3c3c3c3c3c3c3c3c3c3",
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 80, energy: 0.77, danceability: 0.75, valence: 0.48 }
  },
  {
    id: "track_27",
    name: "Hotline Bling",
    artist: "Drake",
    album: "Views",
    duration_ms: 267000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273d3d3d3d3d3d3d3d3d3d3d3d3",
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 135, energy: 0.52, danceability: 0.82, valence: 0.55 }
  },
  {
    id: "track_28",
    name: "Rap God",
    artist: "Eminem",
    album: "The Marshall Mathers LP 2",
    duration_ms: 363000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273a1a1a1a1a1a1a1a1a1a1a1a1",
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 148, energy: 0.86, danceability: 0.68, valence: 0.42 }
  },
  {
    id: "track_29",
    name: "m.A.A.d city",
    artist: "Kendrick Lamar ft. MC Eiht",
    album: "good kid, m.A.A.d city",
    duration_ms: 331000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273d28d2ebdedb220e479743797",
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 110, energy: 0.83, danceability: 0.66, valence: 0.29 }
  },
  {
    id: "track_30",
    name: "All of the Lights",
    artist: "Kanye West",
    album: "My Beautiful Dark Twisted Fantasy",
    duration_ms: 300000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273e2e2e2e2e2e2e2e2e2e2e2e2",
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 94, energy: 0.79, danceability: 0.58, valence: 0.38 }
  },
  {
    id: "track_31",
    name: "SICKO MODE",
    artist: "Travis Scott ft. Drake",
    album: "ASTROWORLD",
    duration_ms: 312820,
    image_url: "https://i.scdn.co/image/ab67616d0000b273072e9faef2ef7b6db63834a3",
    genres: ["hip-hop", "rap", "trap"],
    audio_features: { tempo: 155, energy: 0.76, danceability: 0.73, valence: 0.45 }
  },
  {
    id: "track_32",
    name: "Mask Off",
    artist: "Future",
    album: "FUTURE",
    duration_ms: 204000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273b4b4b4b4b4b4b4b4b4b4b4b4",
    genres: ["hip-hop", "rap", "trap"],
    audio_features: { tempo: 150, energy: 0.64, danceability: 0.83, valence: 0.35 }
  },
  {
    id: "track_33",
    name: "XO TOUR Llif3",
    artist: "Lil Uzi Vert",
    album: "Luv Is Rage 2",
    duration_ms: 183000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273c5c5c5c5c5c5c5c5c5c5c5c5",
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 155, energy: 0.73, danceability: 0.73, valence: 0.23 }
  },
  {
    id: "track_34",
    name: "Praise The Lord",
    artist: "A$AP Rocky ft. Skepta",
    album: "TESTING",
    duration_ms: 211000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273d4d4d4d4d4d4d4d4d4d4d4d4",
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 145, energy: 0.72, danceability: 0.81, valence: 0.52 }
  },
  {
    id: "track_35",
    name: "EARFQUAKE",
    artist: "Tyler, The Creator",
    album: "IGOR",
    duration_ms: 190000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273e6e6e6e6e6e6e6e6e6e6e6e6",
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 158, energy: 0.61, danceability: 0.71, valence: 0.44 }
  },
  {
    id: "track_36",
    name: "Life's a Bitch",
    artist: "Nas ft. AZ",
    album: "Illmatic",
    duration_ms: 218000,
    image_url: "https://i.scdn.co/image/ab67616d0000b2734c7bc52b8f6d8a3e1b3e1b3e",
    genres: ["hip-hop", "rap", "east coast"],
    audio_features: { tempo: 93, energy: 0.67, danceability: 0.74, valence: 0.42 }
  },
  {
    id: "track_37",
    name: "Changes",
    artist: "2Pac",
    album: "Greatest Hits",
    duration_ms: 268000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273f3f3f3f3f3f3f3f3f3f3f3f3",
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 89, energy: 0.68, danceability: 0.76, valence: 0.38 }
  },
  {
    id: "track_38",
    name: "Gin and Juice",
    artist: "Snoop Dogg",
    album: "Doggystyle",
    duration_ms: 213000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273a2a2a2a2a2a2a2a2a2a2a2a2",
    genres: ["hip-hop", "rap", "west coast"],
    audio_features: { tempo: 105, energy: 0.78, danceability: 0.89, valence: 0.81 }
  },
  {
    id: "track_39",
    name: "Empire State of Mind",
    artist: "Jay-Z ft. Alicia Keys",
    album: "The Blueprint 3",
    duration_ms: 276000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273b3b3b3b3b3b3b3b3b3b3b3b3",
    genres: ["hip-hop", "rap"],
    audio_features: { tempo: 87, energy: 0.77, danceability: 0.65, valence: 0.57 }
  },
  {
    id: "track_40",
    name: "HIGHEST IN THE ROOM",
    artist: "Travis Scott",
    album: "JACKBOYS",
    duration_ms: 175000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273072e9faef2ef7b6db63834a3",
    genres: ["hip-hop", "rap", "trap"],
    audio_features: { tempo: 135, energy: 0.59, danceability: 0.76, valence: 0.28 }
  },
  // Polish Rap & Other
  {
    id: "track_41",
    name: "Skad Ty To Znasz",
    artist: "Sentino",
    album: "Polskie Tango",
    duration_ms: 234000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273808080808080808080808080",
    genres: ["polish-rap", "rap"],
    audio_features: { tempo: 92, energy: 0.71, danceability: 0.79, valence: 0.58 }
  },
  {
    id: "track_42",
    name: "Szampana Do Reki",
    artist: "Diho & Sentino",
    album: "Single",
    duration_ms: 207000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273909090909090909090909090",
    genres: ["polish-rap", "rap"],
    audio_features: { tempo: 98, energy: 0.68, danceability: 0.85, valence: 0.67 }
  },
  {
    id: "track_43",
    name: "Sentymenty",
    artist: "Malik Montana",
    album: "Sentymenty",
    duration_ms: 193000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273a0a0a0a0a0a0a0a0a0a0a0a0",
    genres: ["polish-rap", "rap"],
    audio_features: { tempo: 88, energy: 0.64, danceability: 0.78, valence: 0.41 }
  },
  {
    id: "track_44",
    name: "Let the Music Play",
    artist: "Barry White",
    album: "The Icon Is Love",
    duration_ms: 343000,
    image_url: "https://i.scdn.co/image/ab67616d0000b273b0b0b0b0b0b0b0b0b0b0b0b0",
    genres: ["soul", "r&b", "funk"],
    audio_features: { tempo: 118, energy: 0.71, danceability: 0.82, valence: 0.74 }
  },
  // More tracks 45-100
  {
    id: "track_45", name: "Circles", artist: "Post Malone", album: "Hollywood's Bleeding",
    duration_ms: 215000, image_url: "https://i.scdn.co/image/ab67616d0000b273b1c4b76e23414c9f20242268",
    genres: ["pop", "hip-hop"], audio_features: { tempo: 120, energy: 0.62, danceability: 0.70, valence: 0.55, key: "C" }
  },
  {
    id: "track_46", name: "Rockstar", artist: "Post Malone ft. 21 Savage", album: "Beerbongs & Bentleys",
    duration_ms: 218000, image_url: "https://i.scdn.co/image/ab67616d0000b273b1c4b76e23414c9f20242268",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 160, energy: 0.59, danceability: 0.74, valence: 0.32, key: "F#" }
  },
  {
    id: "track_47", name: "Old Town Road", artist: "Lil Nas X ft. Billy Ray Cyrus", album: "7 EP",
    duration_ms: 157000, image_url: "https://i.scdn.co/image/ab67616d0000b273d0e99a1b801ced540304cb12",
    genres: ["country-rap", "hip-hop"], audio_features: { tempo: 136, energy: 0.62, danceability: 0.88, valence: 0.66, key: "D" }
  },
  {
    id: "track_48", name: "Sunflower", artist: "Post Malone & Swae Lee", album: "Spider-Man: Into the Spider-Verse",
    duration_ms: 158000, image_url: "https://i.scdn.co/image/ab67616d0000b273e2e352d89826aef6dbd5ff8f",
    genres: ["pop", "hip-hop"], audio_features: { tempo: 90, energy: 0.48, danceability: 0.76, valence: 0.76, key: "D" }
  },
  {
    id: "track_49", name: "Starboy", artist: "The Weeknd ft. Daft Punk", album: "Starboy",
    duration_ms: 230000, image_url: "https://i.scdn.co/image/ab67616d0000b2734718e2b124f79258be7bc452",
    genres: ["pop", "r&b"], audio_features: { tempo: 106, energy: 0.59, danceability: 0.68, valence: 0.49, key: "F" }
  },
  {
    id: "track_50", name: "Lucid Dreams", artist: "Juice WRLD", album: "Goodbye & Good Riddance",
    duration_ms: 240000, image_url: "https://i.scdn.co/image/ab67616d0000b2733e0698e4ae5ffb82a005aeeb",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 84, energy: 0.57, danceability: 0.51, valence: 0.23, key: "Bb" }
  },
  {
    id: "track_51", name: "Better Now", artist: "Post Malone", album: "Beerbongs & Bentleys",
    duration_ms: 231000, image_url: "https://i.scdn.co/image/ab67616d0000b273b1c4b76e23414c9f20242268",
    genres: ["pop", "hip-hop"], audio_features: { tempo: 145, energy: 0.67, danceability: 0.68, valence: 0.36, key: "A" }
  },
  {
    id: "track_52", name: "Congratulations", artist: "Post Malone ft. Quavo", album: "Stoney",
    duration_ms: 220000, image_url: "https://i.scdn.co/image/ab67616d0000b273b1c4b76e23414c9f20242268",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 123, energy: 0.64, danceability: 0.62, valence: 0.41, key: "D" }
  },
  {
    id: "track_53", name: "SAD!", artist: "XXXTENTACION", album: "?",
    duration_ms: 167000, image_url: "https://i.scdn.co/image/ab67616d0000b273806c160566580d6335d1f16c",
    genres: ["hip-hop", "emo-rap"], audio_features: { tempo: 75, energy: 0.61, danceability: 0.74, valence: 0.13, key: "F#" }
  },
  {
    id: "track_54", name: "Moonlight", artist: "XXXTENTACION", album: "?",
    duration_ms: 135000, image_url: "https://i.scdn.co/image/ab67616d0000b273806c160566580d6335d1f16c",
    genres: ["hip-hop", "emo-rap"], audio_features: { tempo: 130, energy: 0.72, danceability: 0.92, valence: 0.72, key: "C#" }
  },
  {
    id: "track_55", name: "INDUSTRY BABY", artist: "Lil Nas X ft. Jack Harlow", album: "MONTERO",
    duration_ms: 212000, image_url: "https://i.scdn.co/image/ab67616d0000b273be82673b5f79d9658ec0a9fd",
    genres: ["hip-hop", "rap"], audio_features: { tempo: 150, energy: 0.73, danceability: 0.73, valence: 0.58, key: "Eb" }
  },
  {
    id: "track_56", name: "Montero (Call Me By Your Name)", artist: "Lil Nas X", album: "MONTERO",
    duration_ms: 137000, image_url: "https://i.scdn.co/image/ab67616d0000b273be82673b5f79d9658ec0a9fd",
    genres: ["pop", "hip-hop"], audio_features: { tempo: 178, energy: 0.66, danceability: 0.59, valence: 0.44, key: "G" }
  },
  {
    id: "track_57", name: "Savage Love", artist: "Jawsh 685 & Jason Derulo", album: "Savage Love",
    duration_ms: 171000, image_url: "https://i.scdn.co/image/ab67616d0000b2737359994525d219f64872d3b1",
    genres: ["pop", "dance"], audio_features: { tempo: 100, energy: 0.72, danceability: 0.83, valence: 0.59, key: "F#" }
  },
  {
    id: "track_58", name: "Peaches", artist: "Justin Bieber ft. Daniel Caesar & Giveon", album: "Justice",
    duration_ms: 198000, image_url: "https://i.scdn.co/image/ab67616d0000b273e6f407c7f3a0ec98845e4431",
    genres: ["pop", "r&b"], audio_features: { tempo: 90, energy: 0.52, danceability: 0.68, valence: 0.58, key: "C" }
  },
  {
    id: "track_59", name: "Stay", artist: "The Kid LAROI & Justin Bieber", album: "F*CK LOVE 3+",
    duration_ms: 141000, image_url: "https://i.scdn.co/image/ab67616d0000b2735ef878a782c987d38d82b605",
    genres: ["pop", "hip-hop"], audio_features: { tempo: 169, energy: 0.76, danceability: 0.59, valence: 0.48, key: "C" }
  },
  {
    id: "track_60", name: "Without You", artist: "The Kid LAROI", album: "F*CK LOVE",
    duration_ms: 162000, image_url: "https://i.scdn.co/image/ab67616d0000b2735ef878a782c987d38d82b605",
    genres: ["pop", "hip-hop"], audio_features: { tempo: 100, energy: 0.59, danceability: 0.56, valence: 0.25, key: "G" }
  },
  {
    id: "track_61", name: "Drivers License", artist: "Olivia Rodrigo", album: "SOUR",
    duration_ms: 242000, image_url: "https://i.scdn.co/image/ab67616d0000b273a91c10fe9472d9bd89802e5a",
    genres: ["pop", "indie"], audio_features: { tempo: 144, energy: 0.41, danceability: 0.56, valence: 0.14, key: "Bb" }
  },
  {
    id: "track_62", name: "Good 4 U", artist: "Olivia Rodrigo", album: "SOUR",
    duration_ms: 178000, image_url: "https://i.scdn.co/image/ab67616d0000b273a91c10fe9472d9bd89802e5a",
    genres: ["pop", "rock"], audio_features: { tempo: 166, energy: 0.66, danceability: 0.56, valence: 0.67, key: "A" }
  },
  {
    id: "track_63", name: "Deja Vu", artist: "Olivia Rodrigo", album: "SOUR",
    duration_ms: 215000, image_url: "https://i.scdn.co/image/ab67616d0000b273a91c10fe9472d9bd89802e5a",
    genres: ["pop", "indie"], audio_features: { tempo: 123, energy: 0.59, danceability: 0.69, valence: 0.50, key: "F" }
  },
  {
    id: "track_64", name: "Heat Waves", artist: "Glass Animals", album: "Dreamland",
    duration_ms: 238000, image_url: "https://i.scdn.co/image/ab67616d0000b27393c2c5d9db5df32d84f1e7e3",
    genres: ["indie", "alternative"], audio_features: { tempo: 80, energy: 0.76, danceability: 0.76, valence: 0.55, key: "Eb" }
  },
  {
    id: "track_65", name: "Sweater Weather", artist: "The Neighbourhood", album: "I Love You.",
    duration_ms: 240000, image_url: "https://i.scdn.co/image/ab67616d0000b273c8e05c1f7e28e0e5f2f8b90b",
    genres: ["indie", "alternative"], audio_features: { tempo: 124, energy: 0.68, danceability: 0.52, valence: 0.53, key: "C" }
  },
  {
    id: "track_66", name: "The Less I Know The Better", artist: "Tame Impala", album: "Currents",
    duration_ms: 216000, image_url: "https://i.scdn.co/image/ab67616d0000b273f5f5f5f5f5f5f5f5f5f5f5f5",
    genres: ["psychedelic", "indie"], audio_features: { tempo: 117, energy: 0.66, danceability: 0.76, valence: 0.60, key: "E" }
  },
  {
    id: "track_67", name: "Riptide", artist: "Vance Joy", album: "Dream Your Life Away",
    duration_ms: 204000, image_url: "https://i.scdn.co/image/ab67616d0000b273e5e5e5e5e5e5e5e5e5e5e5e5",
    genres: ["indie", "folk"], audio_features: { tempo: 102, energy: 0.63, danceability: 0.58, valence: 0.81, key: "C#" }
  },
  {
    id: "track_68", name: "Take Me to Church", artist: "Hozier", album: "Hozier",
    duration_ms: 241000, image_url: "https://i.scdn.co/image/ab67616d0000b273f6f6f6f6f6f6f6f6f6f6f6f6",
    genres: ["indie", "soul"], audio_features: { tempo: 127, energy: 0.62, danceability: 0.55, valence: 0.24, key: "E" }
  },
  {
    id: "track_69", name: "Pumped Up Kicks", artist: "Foster The People", album: "Torches",
    duration_ms: 239000, image_url: "https://i.scdn.co/image/ab67616d0000b273e7e7e7e7e7e7e7e7e7e7e7e7",
    genres: ["indie", "alternative"], audio_features: { tempo: 128, energy: 0.71, danceability: 0.73, valence: 0.96, key: "F#" }
  },
  {
    id: "track_70", name: "Shut Up and Dance", artist: "Walk the Moon", album: "TALKING IS HARD",
    duration_ms: 199000, image_url: "https://i.scdn.co/image/ab67616d0000b273d8d8d8d8d8d8d8d8d8d8d8d8",
    genres: ["indie", "pop"], audio_features: { tempo: 128, energy: 0.91, danceability: 0.66, valence: 0.97, key: "D" }
  },
  {
    id: "track_71", name: "Electric Feel", artist: "MGMT", album: "Oracular Spectacular",
    duration_ms: 229000, image_url: "https://i.scdn.co/image/ab67616d0000b273d9d9d9d9d9d9d9d9d9d9d9d9",
    genres: ["indie", "psychedelic"], audio_features: { tempo: 106, energy: 0.82, danceability: 0.76, valence: 0.70, key: "A" }
  },
  {
    id: "track_72", name: "Kids", artist: "MGMT", album: "Oracular Spectacular",
    duration_ms: 307000, image_url: "https://i.scdn.co/image/ab67616d0000b273d9d9d9d9d9d9d9d9d9d9d9d9",
    genres: ["indie", "psychedelic"], audio_features: { tempo: 130, energy: 0.78, danceability: 0.64, valence: 0.75, key: "G" }
  },
  {
    id: "track_73", name: "Feel It Still", artist: "Portugal. The Man", album: "Woodstock",
    duration_ms: 163000, image_url: "https://i.scdn.co/image/ab67616d0000b273dadada dadadadadadadadada",
    genres: ["indie", "pop"], audio_features: { tempo: 79, energy: 0.79, danceability: 0.60, valence: 0.87, key: "D" }
  },
  {
    id: "track_74", name: "Somebody That I Used to Know", artist: "Gotye ft. Kimbra", album: "Making Mirrors",
    duration_ms: 244000, image_url: "https://i.scdn.co/image/ab67616d0000b273dbdbdbdbdbdbdbdbdbdbdbdb",
    genres: ["indie", "pop"], audio_features: { tempo: 129, energy: 0.57, danceability: 0.71, valence: 0.22, key: "D" }
  },
  {
    id: "track_75", name: "Radioactive", artist: "Imagine Dragons", album: "Night Visions",
    duration_ms: 187000, image_url: "https://i.scdn.co/image/ab67616d0000b273dcdcdcdcdcdcdcdcdcdcdcdc",
    genres: ["rock", "alternative"], audio_features: { tempo: 136, energy: 0.89, danceability: 0.61, valence: 0.28, key: "B" }
  },
  {
    id: "track_76", name: "Demons", artist: "Imagine Dragons", album: "Night Visions",
    duration_ms: 175000, image_url: "https://i.scdn.co/image/ab67616d0000b273dcdcdcdcdcdcdcdcdcdcdcdc",
    genres: ["rock", "alternative"], audio_features: { tempo: 90, energy: 0.51, danceability: 0.55, valence: 0.16, key: "Eb" }
  },
  {
    id: "track_77", name: "Believer", artist: "Imagine Dragons", album: "Evolve",
    duration_ms: 204000, image_url: "https://i.scdn.co/image/ab67616d0000b273dddddddddddddddddddddddd",
    genres: ["rock", "alternative"], audio_features: { tempo: 125, energy: 0.78, danceability: 0.78, valence: 0.40, key: "Bb" }
  },
  {
    id: "track_78", name: "Thunder", artist: "Imagine Dragons", album: "Evolve",
    duration_ms: 187000, image_url: "https://i.scdn.co/image/ab67616d0000b273dddddddddddddddddddddddd",
    genres: ["rock", "alternative"], audio_features: { tempo: 168, energy: 0.61, danceability: 0.61, valence: 0.30, key: "C#" }
  },
  {
    id: "track_79", name: "Centuries", artist: "Fall Out Boy", album: "American Beauty/American Psycho",
    duration_ms: 233000, image_url: "https://i.scdn.co/image/ab67616d0000b273dededededededededededede",
    genres: ["rock", "pop-punk"], audio_features: { tempo: 91, energy: 0.84, danceability: 0.56, valence: 0.44, key: "C#" }
  },
  {
    id: "track_80", name: "Uma Thurman", artist: "Fall Out Boy", album: "American Beauty/American Psycho",
    duration_ms: 230000, image_url: "https://i.scdn.co/image/ab67616d0000b273dededededededededededede",
    genres: ["rock", "pop-punk"], audio_features: { tempo: 120, energy: 0.77, danceability: 0.73, valence: 0.68, key: "C#" }
  },
  {
    id: "track_81", name: "Sugar, We're Goin Down", artist: "Fall Out Boy", album: "From Under the Cork Tree",
    duration_ms: 231000, image_url: "https://i.scdn.co/image/ab67616d0000b273dfdfdfdfdfdfdfdfdfdfdfdf",
    genres: ["rock", "pop-punk"], audio_features: { tempo: 152, energy: 0.89, danceability: 0.55, valence: 0.51, key: "F#" }
  },
  {
    id: "track_82", name: "Thnks fr th Mmrs", artist: "Fall Out Boy", album: "Infinity on High",
    duration_ms: 203000, image_url: "https://i.scdn.co/image/ab67616d0000b273e0e0e0e0e0e0e0e0e0e0e0e0",
    genres: ["rock", "pop-punk"], audio_features: { tempo: 138, energy: 0.91, danceability: 0.59, valence: 0.61, key: "D" }
  },
  {
    id: "track_83", name: "I Write Sins Not Tragedies", artist: "Panic! At The Disco", album: "A Fever You Can't Sweat Out",
    duration_ms: 187000, image_url: "https://i.scdn.co/image/ab67616d0000b273e1e1e1e1e1e1e1e1e1e1e1e1",
    genres: ["rock", "pop-punk"], audio_features: { tempo: 181, energy: 0.72, danceability: 0.38, valence: 0.48, key: "Bb" }
  },
  {
    id: "track_84", name: "High Hopes", artist: "Panic! At The Disco", album: "Pray for the Wicked",
    duration_ms: 191000, image_url: "https://i.scdn.co/image/ab67616d0000b273e2e2e2e2e2e2e2e2e2e2e2e2",
    genres: ["rock", "pop"], audio_features: { tempo: 82, energy: 0.68, danceability: 0.55, valence: 0.65, key: "Bb" }
  },
  {
    id: "track_85", name: "The Middle", artist: "Jimmy Eat World", album: "Bleed American",
    duration_ms: 166000, image_url: "https://i.scdn.co/image/ab67616d0000b273e3e3e3e3e3e3e3e3e3e3e3e3",
    genres: ["rock", "emo"], audio_features: { tempo: 148, energy: 0.89, danceability: 0.56, valence: 0.81, key: "C" }
  },
  {
    id: "track_86", name: "Welcome to the Black Parade", artist: "My Chemical Romance", album: "The Black Parade",
    duration_ms: 311000, image_url: "https://i.scdn.co/image/ab67616d0000b273e4e4e4e4e4e4e4e4e4e4e4e4",
    genres: ["rock", "emo"], audio_features: { tempo: 94, energy: 0.71, danceability: 0.38, valence: 0.23, key: "G" }
  },
  {
    id: "track_87", name: "Helena", artist: "My Chemical Romance", album: "Three Cheers for Sweet Revenge",
    duration_ms: 213000, image_url: "https://i.scdn.co/image/ab67616d0000b273e5e5e5e5e5e5e5e5e5e5e5e5",
    genres: ["rock", "emo"], audio_features: { tempo: 123, energy: 0.87, danceability: 0.44, valence: 0.31, key: "G" }
  },
  {
    id: "track_88", name: "Seven Nation Army", artist: "The White Stripes", album: "Elephant",
    duration_ms: 231000, image_url: "https://i.scdn.co/image/ab67616d0000b273e6e6e6e6e6e6e6e6e6e6e6e6",
    genres: ["rock", "garage rock"], audio_features: { tempo: 124, energy: 0.70, danceability: 0.59, valence: 0.48, key: "E" }
  },
  {
    id: "track_89", name: "Come As You Are", artist: "Nirvana", album: "Nevermind",
    duration_ms: 219000, image_url: "https://i.scdn.co/image/ab67616d0000b2739e7c5ec8a760e8c3fcdbc4c2",
    genres: ["grunge", "rock"], audio_features: { tempo: 122, energy: 0.69, danceability: 0.48, valence: 0.38, key: "E" }
  },
  {
    id: "track_90", name: "Heart-Shaped Box", artist: "Nirvana", album: "In Utero",
    duration_ms: 281000, image_url: "https://i.scdn.co/image/ab67616d0000b273e7e7e7e7e7e7e7e7e7e7e7e7",
    genres: ["grunge", "rock"], audio_features: { tempo: 87, energy: 0.76, danceability: 0.47, valence: 0.22, key: "A" }
  },
  {
    id: "track_91", name: "Black Hole Sun", artist: "Soundgarden", album: "Superunknown",
    duration_ms: 318000, image_url: "https://i.scdn.co/image/ab67616d0000b273e8e8e8e8e8e8e8e8e8e8e8e8",
    genres: ["grunge", "rock"], audio_features: { tempo: 104, energy: 0.56, danceability: 0.40, valence: 0.19, key: "G" }
  },
  {
    id: "track_92", name: "Under the Bridge", artist: "Red Hot Chili Peppers", album: "Blood Sugar Sex Magik",
    duration_ms: 264000, image_url: "https://i.scdn.co/image/ab67616d0000b273e9e9e9e9e9e9e9e9e9e9e9e9",
    genres: ["rock", "funk rock"], audio_features: { tempo: 70, energy: 0.57, danceability: 0.52, valence: 0.36, key: "E" }
  },
  {
    id: "track_93", name: "Californication", artist: "Red Hot Chili Peppers", album: "Californication",
    duration_ms: 329000, image_url: "https://i.scdn.co/image/ab67616d0000b273eaeaeaeaeaeaeaeaeaeaeaea",
    genres: ["rock", "funk rock"], audio_features: { tempo: 97, energy: 0.67, danceability: 0.61, valence: 0.49, key: "Am" }
  },
  {
    id: "track_94", name: "Snow (Hey Oh)", artist: "Red Hot Chili Peppers", album: "Stadium Arcadium",
    duration_ms: 334000, image_url: "https://i.scdn.co/image/ab67616d0000b273ebebebebebebebebebebebeb",
    genres: ["rock", "funk rock"], audio_features: { tempo: 104, energy: 0.81, danceability: 0.49, valence: 0.56, key: "D" }
  },
  {
    id: "track_95", name: "Everlong", artist: "Foo Fighters", album: "The Colour and the Shape",
    duration_ms: 250000, image_url: "https://i.scdn.co/image/ab67616d0000b273ecececececececececececec",
    genres: ["rock", "alternative"], audio_features: { tempo: 158, energy: 0.88, danceability: 0.42, valence: 0.55, key: "D" }
  },
  {
    id: "track_96", name: "Learn to Fly", artist: "Foo Fighters", album: "There Is Nothing Left to Lose",
    duration_ms: 238000, image_url: "https://i.scdn.co/image/ab67616d0000b273ededededededededededededed",
    genres: ["rock", "alternative"], audio_features: { tempo: 138, energy: 0.80, danceability: 0.51, valence: 0.71, key: "B" }
  },
  {
    id: "track_97", name: "The Pretender", artist: "Foo Fighters", album: "Echoes, Silence, Patience & Grace",
    duration_ms: 269000, image_url: "https://i.scdn.co/image/ab67616d0000b273eeeeeeeeeeeeeeeeeeeeeeee",
    genres: ["rock", "alternative"], audio_features: { tempo: 174, energy: 0.95, danceability: 0.45, valence: 0.37, key: "F#" }
  },
  {
    id: "track_98", name: "Wonderwall", artist: "Oasis", album: "(What's the Story) Morning Glory?",
    duration_ms: 258000, image_url: "https://i.scdn.co/image/ab67616d0000b273efefefefefefefefefefefef",
    genres: ["rock", "britpop"], audio_features: { tempo: 87, energy: 0.44, danceability: 0.58, valence: 0.53, key: "F#" }
  },
  {
    id: "track_99", name: "Don't Look Back in Anger", artist: "Oasis", album: "(What's the Story) Morning Glory?",
    duration_ms: 288000, image_url: "https://i.scdn.co/image/ab67616d0000b273efefefefefefefefefefefef",
    genres: ["rock", "britpop"], audio_features: { tempo: 84, energy: 0.57, danceability: 0.52, valence: 0.66, key: "C" }
  },
  {
    id: "track_100", name: "Champagne Supernova", artist: "Oasis", album: "(What's the Story) Morning Glory?",
    duration_ms: 447000, image_url: "https://i.scdn.co/image/ab67616d0000b273efefefefefefefefefefefef",
    genres: ["rock", "britpop"], audio_features: { tempo: 82, energy: 0.53, danceability: 0.46, valence: 0.41, key: "A" }
  }
];

// Extract unique genres from local data
const localGenres = [...new Set(localTracks.flatMap(t => t.genres))].sort();

function AllTracks() {
  const [tracks, setTracks] = useState(localTracks);
  const [filteredTracks, setFilteredTracks] = useState(localTracks);
  const [genres, setGenres] = useState(localGenres);
  const [selectedGenre, setSelectedGenre] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [loading, setLoading] = useState(false);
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
      if (tracksData && tracksData.length > 0) {
        setTracks(tracksData);
      }
      if (genresData && genresData.length > 0) {
        setGenres(genresData);
      }
    } catch (err) {
      console.error('Failed to load from API, using local data:', err);
      // Already using local data as default - don't show error
    } finally {
      setLoading(false);
    }
  };

  const filterAndSort = () => {
    let result = [...tracks];

    // Filter by genre
    if (selectedGenre) {
      result = result.filter(track => 
        track.genres && track.genres.some(g => g.toLowerCase() === selectedGenre.toLowerCase())
      );
    }

    // Sort
    if (sortBy === 'name') {
      result.sort((a, b) => (a.name || '').localeCompare(b.name || ''));
    } else if (sortBy === 'artist') {
      result.sort((a, b) => (a.artist || '').localeCompare(b.artist || ''));
    } else if (sortBy === 'tempo') {
      result.sort((a, b) => (b.audio_features?.tempo || 0) - (a.audio_features?.tempo || 0));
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
                  className="w-full p-3 bg-gray-500 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 cursor-pointer transition-colors"
              >
                <option value="" className='bg-gray-500'>All Genres ({tracks.length} tracks)</option>
                {genres.map(genre => {
                  const count = tracks.filter(t => t.genres.includes(genre)).length;
                  return (
                    <option key={genre} value={genre} className='bg-gray-500'>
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
                className="w-full p-3 bg-gray-500 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 cursor-pointer transition-colors"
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
import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getTrack, createReview } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

function TrackDetail() {
  const { id } = useParams();
  const [track, setTrack] = useState(null);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [reviewStatus, setReviewStatus] = useState('');

  useEffect(() => {
    loadTrack();
  }, [id]);

  const loadTrack = async () => {
    try {
      const data = await getTrack(id);
      setTrack(data);
    } catch (error) {
      console.error('Failed:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReview = async () => {
    if (rating === 0) return;
    
    try {
      await createReview(track.id, rating, comment);
      setReviewStatus('success');
    } catch (error) {
      if (error.response?.data?.error?.includes('already reviewed')) {
        setReviewStatus('exists');
      } else {
        setReviewStatus('error');
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="text-center">
          <div className="text-4xl mb-4">🎵</div>
          <p className="text-xl text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!track) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center">
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <div className="text-6xl mb-4">😢</div>
          <h3 className="text-xl font-bold text-gray-700">Track not found</h3>
        </div>
      </div>
    );
  }

  const chartData = [
    { name: 'Tempo', value: track.audio_features.tempo },
    { name: 'Energy', value: Math.round(track.audio_features.energy * 100) },
    { name: 'Dance', value: Math.round(track.audio_features.danceability * 100) },
    { name: 'Mood', value: Math.round(track.audio_features.valence * 100) }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-8">
        
        <Link to="/search" className="text-gray-600 hover:text-blue-600 mb-6 inline-block">
          ← Back
        </Link>

        {/* Main info */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8">
          <div className="flex flex-col lg:flex-row gap-8">
            
            <img
              src={track.image_url}
              alt={track.album}
              className="w-64 h-64 rounded-2xl shadow-xl object-cover"
            />

            <div className="flex-grow">
              <h1 className="text-4xl font-bold text-gray-800 mb-2">{track.name}</h1>
              <p className="text-2xl text-gray-600 mb-1">{track.artist}</p>
              <p className="text-lg text-gray-400 mb-4">{track.album}</p>

              <div className="flex gap-2 mb-6">
                {track.genres.map(genre => (
                  <span key={genre} className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-4 py-2 rounded-full">
                    {genre}
                  </span>
                ))}
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div className="bg-blue-50 p-4 rounded-xl text-center">
                  <p className="text-blue-600 text-sm">TEMPO</p>
                  <p className="text-3xl font-bold text-blue-700">{track.audio_features.tempo}</p>
                  <p className="text-blue-500 text-xs">BPM</p>
                </div>
                <div className="bg-purple-50 p-4 rounded-xl text-center">
                  <p className="text-purple-600 text-sm">ENERGY</p>
                  <p className="text-3xl font-bold text-purple-700">
                    {Math.round(track.audio_features.energy * 100)}%
                  </p>
                </div>
                <div className="bg-pink-50 p-4 rounded-xl text-center">
                  <p className="text-pink-600 text-sm">DANCE</p>
                  <p className="text-3xl font-bold text-pink-700">
                    {Math.round(track.audio_features.danceability * 100)}%
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Audio Features</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="value" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Review */}
        <div className="bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Rate this track</h2>

          <div className="flex gap-2 mb-6">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                onClick={() => setRating(star)}
                className="text-5xl transition-transform hover:scale-110"
              >
                <span className={rating >= star ? 'text-yellow-400' : 'text-gray-300'}>★</span>
              </button>
            ))}
            {rating > 0 && <span className="ml-3 text-2xl text-gray-500 self-center">{rating}/5</span>}
          </div>

          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Write your review..."
            className="w-full p-4 bg-gray-50 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-blue-500 resize-none mb-4"
            rows="4"
          />

          <div className="flex items-center gap-4">
            <button
              onClick={handleReview}
              disabled={rating === 0}
              className="bg-green-500 text-white font-bold py-4 px-8 rounded-xl hover:bg-green-600 disabled:opacity-50"
            >
              ✓ Submit Review
            </button>

            {reviewStatus === 'success' && <span className="text-green-600 font-medium">✓ Review submitted!</span>}
            {reviewStatus === 'exists' && <span className="text-yellow-600 font-medium">⚠️ Already reviewed</span>}
            {reviewStatus === 'error' && <span className="text-red-600 font-medium">✗ Failed</span>}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrackDetail;
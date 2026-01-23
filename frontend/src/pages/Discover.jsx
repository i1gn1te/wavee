import { useState } from 'react';
import { getRandomTrack, createReview } from '../services/api';

function Discover() {
  const [track, setTrack] = useState(null);
  const [loading, setLoading] = useState(false);
  const [preferences, setPreferences] = useState({
    energy: '',
    tempo: '',
    mood: '',
    genre: ''
  });
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [reviewStatus, setReviewStatus] = useState('');

  const handleDiscover = async () => {
    setLoading(true);
    setReviewStatus('');
    setRating(0);
    setComment('');
    try {
      const data = await getRandomTrack(preferences);
      setTrack(data);
    } catch (error) {
      console.error('Failed to get track:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReview = async () => {
    if (!track || rating === 0) return;
    
    try {
      await createReview(track.id, rating, comment);
      setReviewStatus('success');
    } catch (error) {
      if (error.response?.data?.error === 'You already reviewed this track') {
        setReviewStatus('exists');
      } else {
        setReviewStatus('error');
      }
    }
  };

  const SelectButton = ({ label, current, onChange, options }) => (
    <div>
      <label className="block text-sm text-gray-400 mb-2">{label}</label>
      <select 
        value={current}
        onChange={(e) => onChange(e.target.value)}
        className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white focus:outline-none focus:border-primary-500 transition cursor-pointer"
      >
        <option value="">Any</option>
        {options.map(opt => (
          <option key={opt.value} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Discover</h1>
            <p className="text-gray-400">Ustaw preferencje i znajdź nowe utwory</p>
          </div>
          
          {/* Preferences Card */}
          <div className="bg-gray-900 rounded-xl p-6">
            <h2 className="text-lg font-semibold text-white mb-4">🎛️ Preferencje</h2>
            
            <div className="grid md:grid-cols-4 gap-4 mb-6">
              <SelectButton 
                label="Energia"
                current={preferences.energy}
                onChange={(v) => setPreferences({...preferences, energy: v})}
                options={[
                  {value: 'low', label: '😌 Niska'},
                  {value: 'medium', label: '😊 Średnia'},
                  {value: 'high', label: '🔥 Wysoka'}
                ]}
              />
              <SelectButton 
                label="Tempo"
                current={preferences.tempo}
                onChange={(v) => setPreferences({...preferences, tempo: v})}
                options={[
                  {value: 'slow', label: '🐢 Wolne'},
                  {value: 'medium', label: '🚶 Średnie'},
                  {value: 'fast', label: '🏃 Szybkie'}
                ]}
              />
              <SelectButton 
                label="Nastrój"
                current={preferences.mood}
                onChange={(v) => setPreferences({...preferences, mood: v})}
                options={[
                  {value: 'sad', label: '😢 Smutny'},
                  {value: 'neutral', label: '😐 Neutralny'},
                  {value: 'happy', label: '😄 Wesoły'}
                ]}
              />
              <SelectButton 
                label="Gatunek"
                current={preferences.genre}
                onChange={(v) => setPreferences({...preferences, genre: v})}
                options={[
                  {value: 'pop', label: '🎤 Pop'},
                  {value: 'rock', label: '🎸 Rock'},
                  {value: 'hip-hop', label: '🎤 Hip-Hop'},
                  {value: 'electronic', label: '🎹 Electronic'}
                ]}
              />
            </div>
            
            <button
              onClick={handleDiscover}
              disabled={loading}
              className="w-full py-3 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                  </svg>
                  Szukam...
                </>
              ) : (
                <>🎲 Znajdź losowy utwór</>
              )}
            </button>
          </div>

          {/* Track Result */}
          {track && (
            <div className="bg-gray-900 rounded-xl p-6">
              <div className="flex flex-col md:flex-row gap-8">
                
                {/* Album Art */}
                <div className="flex-shrink-0">
                  <img 
                    src={track.image_url} 
                    alt={track.album}
                    className="w-64 h-64 rounded-xl shadow-2xl object-cover"
                  />
                </div>
                
                {/* Track Info */}
                <div className="flex-1">
                  <p className="text-sm text-primary-400 font-medium mb-2">UTWÓR</p>
                  <h2 className="text-4xl font-bold text-white mb-2">{track.name}</h2>
                  <p className="text-xl text-gray-400 mb-1">{track.artist}</p>
                  <p className="text-gray-500 mb-4">{track.album}</p>
                  
                  {/* Genres */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {track.genres.map(genre => (
                      <span key={genre} className="px-3 py-1 bg-gray-800 text-gray-300 rounded-full text-sm">
                        {genre}
                      </span>
                    ))}
                  </div>
                  
                  {/* Audio Features */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    <div className="bg-gray-800 rounded-lg p-4 text-center">
                      <p className="text-3xl font-bold text-primary-400">{track.audio_features.tempo}</p>
                      <p className="text-sm text-gray-400">BPM</p>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-4 text-center">
                      <p className="text-xl font-bold text-primary-400">{track.audio_features.key}</p>
                      <p className="text-sm text-gray-400">Tonacja</p>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-4">
                      <div className="flex justify-between text-sm mb-1">
                        <span className="text-gray-400">Energia</span>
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
                        <span className="text-gray-400">Taneczność</span>
                        <span className="text-white">{Math.round(track.audio_features.danceability * 100)}%</span>
                      </div>
                      <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-purple-500 rounded-full"
                          style={{ width: `${track.audio_features.danceability * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Review Form */}
              <div className="mt-8 pt-8 border-t border-gray-800">
                <h3 className="text-lg font-semibold text-white mb-4">Napisz recenzję</h3>
                
                {/* Stars */}
                <div className="mb-4">
                  <label className="block text-sm text-gray-400 mb-2">Twoja ocena</label>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        onMouseLeave={() => setHoverRating(0)}
                        className="text-3xl transition-transform hover:scale-110"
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
                    <span className="ml-2 text-gray-400">{rating > 0 && `${rating}.0`}</span>
                  </div>
                </div>
                
                {/* Comment */}
                <div className="mb-4">
                  <label className="block text-sm text-gray-400 mb-2">Twoja recenzja (opcjonalnie)</label>
                  <textarea
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Co sądzisz o tym utworze?"
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition resize-none"
                    rows="3"
                  />
                </div>
                
                {/* Submit */}
                <button
                  onClick={handleReview}
                  disabled={rating === 0}
                  className="py-3 px-6 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Opublikuj recenzję
                </button>
                
                {/* Status Messages */}
                {reviewStatus === 'success' && (
                  <p className="text-green-500 mt-3">✓ Recenzja została zapisana!</p>
                )}
                {reviewStatus === 'exists' && (
                  <p className="text-yellow-500 mt-3">⚠️ Już oceniłeś ten utwór</p>
                )}
                {reviewStatus === 'error' && (
                  <p className="text-red-500 mt-3">✗ Nie udało się zapisać recenzji</p>
                )}
              </div>
            </div>
          )}
          
          {/* Empty State */}
          {!track && !loading && (
            <div className="text-center py-12 bg-gray-900 rounded-xl">
              <span className="text-6xl mb-4 block">🎵</span>
              <p className="text-gray-400 mb-2">Gotowy do odkrywania?</p>
              <p className="text-sm text-gray-500">Ustaw preferencje i kliknij przycisk powyżej</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Discover;

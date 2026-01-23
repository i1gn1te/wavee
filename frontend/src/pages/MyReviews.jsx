import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getMyReviews, deleteReview } from '../services/api';

function MyReviews() {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReviews();
  }, []);

  const loadReviews = async () => {
    try {
      const data = await getMyReviews();
      setReviews(data);
    } catch (error) {
      console.error('Failed to load reviews:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (reviewId) => {
    if (!window.confirm('Czy na pewno chcesz usunąć tę recenzję?')) return;
    
    try {
      await deleteReview(reviewId);
      setReviews(reviews.filter(r => r.id !== reviewId));
    } catch (error) {
      console.error('Failed to delete review:', error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-950 flex justify-center py-12">
        <svg className="animate-spin h-8 w-8 text-primary-500" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
        </svg>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-6">
          
          {/* Header */}
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Twoje recenzje</h1>
            <p className="text-gray-400">
              {reviews.length > 0
                ? `Masz ${reviews.length} ${reviews.length === 1 ? 'recenzję' : reviews.length < 5 ? 'recenzje' : 'recenzji'}`
                : 'Nie masz jeszcze żadnych recenzji'}
            </p>
          </div>
          
          {reviews.length === 0 ? (
            <div className="text-center py-12 bg-gray-900 rounded-xl">
              <span className="text-6xl mb-4 block">📝</span>
              <p className="text-gray-400 mb-4">Zacznij recenzować muzykę!</p>
              <Link
                to="/discover"
                className="inline-block px-6 py-3 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition"
              >
                Szukaj utworów
              </Link>
            </div>
          ) : (
            <div className="space-y-4">
              {reviews.map((review) => (
                <div
                  key={review.id}
                  className="bg-gray-900 rounded-xl p-4 md:p-6 flex flex-col md:flex-row gap-4"
                >
                  {/* Album Art */}
                  {review.track && (
                    <div className="flex-shrink-0">
                      <img
                        src={review.track.image_url}
                        alt={review.track.album}
                        className="w-full md:w-24 h-48 md:h-24 object-cover rounded-lg"
                      />
                    </div>
                  )}

                  {/* Review Content */}
                  <div className="flex-1 min-w-0">
                    {review.track ? (
                      <>
                        <h3 className="text-lg font-semibold text-white truncate">
                          {review.track.name}
                        </h3>
                        <p className="text-gray-400 text-sm mb-2">{review.track.artist}</p>
                      </>
                    ) : (
                      <h3 className="text-lg font-semibold text-gray-500">Nieznany utwór</h3>
                    )}
                    
                    {/* Rating */}
                    <div className="flex items-center gap-1 mb-2">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <span
                          key={star}
                          className={`text-lg ${
                            star <= review.rating ? 'text-yellow-400' : 'text-gray-600'
                          }`}
                        >
                          ★
                        </span>
                      ))}
                      <span className="ml-2 text-gray-400 text-sm">{review.rating}.0</span>
                    </div>

                    {review.comment && (
                      <p className="text-gray-300 text-sm line-clamp-2">{review.comment}</p>
                    )}

                    {/* Date */}
                    <p className="text-gray-500 text-xs mt-2">
                      {new Date(review.created_at).toLocaleDateString('pl-PL', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex md:flex-col items-center gap-2">
                    <button
                      onClick={() => handleDelete(review.id)}
                      className="p-2 text-gray-400 hover:text-red-500 transition"
                      title="Usuń recenzję"
                    >
                      🗑️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default MyReviews;

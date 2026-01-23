import { useState } from 'react';
import { login, register } from '../services/api';

function Home({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        await login(username, password);
      } else {
        await register(username, email, password);
      }
      // Daj czas na zapisanie sesji
      await new Promise(resolve => setTimeout(resolve, 100));
      onLogin();
    } catch (err) {
      // Obsługa różnych typów błędów
      if (err.response?.data?.error) {
        setError(err.response.data.error);
      } else if (err.message) {
        setError(err.message);
      } else {
        setError('Wystąpił nieoczekiwany błąd. Spróbuj ponownie.');
      }
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (loginMode) => {
    setIsLogin(loginMode);
    setError('');
    setUsername('');
    setEmail('');
    setPassword('');
  };

  return (
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {/* Hero Section */}
        <section className="text-center py-16">
          <div className="max-w-3xl mx-auto">
            <div className="w-20 h-20 bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl flex items-center justify-center mx-auto mb-8">
              <span className="text-4xl">🎵</span>
            </div>
            <h1 className="text-5xl font-bold text-white mb-6">
              Odkryj swoją <span className="text-primary-400">muzyczną tożsamość</span>
            </h1>
            <p className="text-xl text-gray-400 mb-8">
              Wavee to Twój personalny przewodnik po świecie muzyki. 
              Recenzuj utwory, odkrywaj nowe brzmienia i twórz playlisty dopasowane do Twojego gustu.
            </p>
          </div>
        </section>

        {/* Features */}
        <section className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-800 hover:border-primary-500/50 transition">
            <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">⭐</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Recenzuj muzykę</h3>
            <p className="text-gray-400 text-sm">
              Oceniaj utwory i dziel się swoimi opiniami jak na Letterboxd - ale dla muzyki!
            </p>
          </div>

          <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-800 hover:border-primary-500/50 transition">
            <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">✨</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Personalne rekomendacje</h3>
            <p className="text-gray-400 text-sm">
              Odkrywaj nowe utwory na podstawie Twojego gustu i wysoko ocenionych piosenek.
            </p>
          </div>

          <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-800 hover:border-primary-500/50 transition">
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">📈</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Analiza utworów</h3>
            <p className="text-gray-400 text-sm">
              Poznaj tempo, tonację, energię i inne cechy każdego utworu.
            </p>
          </div>

          <div className="bg-gray-900/50 rounded-xl p-6 border border-gray-800 hover:border-primary-500/50 transition">
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🎶</span>
            </div>
            <h3 className="text-lg font-semibold text-white mb-2">Twórz playlisty</h3>
            <p className="text-gray-400 text-sm">
              Buduj playlisty na podstawie swoich recenzji i preferencji.
            </p>
          </div>
        </section>

        {/* Login/Register Form */}
        <section className="max-w-md mx-auto">
          <div className="bg-gray-900 rounded-xl p-8 border border-gray-800">
            
            {/* Tabs */}
            <div className="flex bg-gray-800 rounded-lg p-1 mb-6">
              <button
                onClick={() => switchMode(true)}
                className={`flex-1 py-3 text-center font-semibold rounded-md transition ${
                  isLogin 
                    ? 'bg-gray-700 text-white' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Logowanie
              </button>
              <button
                onClick={() => switchMode(false)}
                className={`flex-1 py-3 text-center font-semibold rounded-md transition ${
                  !isLogin 
                    ? 'bg-gray-700 text-white' 
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                Rejestracja
              </button>
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-500/10 border border-red-500/20 text-red-400 p-4 rounded-lg mb-4 flex items-center">
                <span className="mr-2">⚠️</span> {error}
              </div>
            )}

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-gray-400 mb-2">Nazwa użytkownika</label>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition"
                  placeholder="Wpisz nazwę użytkownika"
                  required
                />
              </div>

              {!isLogin && (
                <div>
                  <label className="block text-sm text-gray-400 mb-2">Email</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition"
                    placeholder="Wpisz email"
                    required
                  />
                </div>
              )}

              <div>
                <label className="block text-sm text-gray-400 mb-2">Hasło</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition"
                  placeholder="Wpisz hasło"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-primary-500 text-white rounded-lg font-medium hover:bg-primary-600 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                {loading ? (
                  <>
                    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                    </svg>
                    Proszę czekać...
                  </>
                ) : (
                  isLogin ? '🚀 Zaloguj się' : '✨ Utwórz konto'
                )}
              </button>
            </form>

            {/* Demo hint */}
            <p className="text-center text-gray-500 text-sm mt-6">
              🎵 Demo Mode - Utwórz dowolne konto, aby zacząć!
            </p>
          </div>
        </section>

        {/* How it works */}
        <section className="bg-gray-900/30 rounded-2xl p-8 md:p-12 mt-16">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Jak to działa?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                1
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Utwórz konto</h3>
              <p className="text-gray-400 text-sm">
                Zarejestruj się, aby uzyskać dostęp do biblioteki muzycznej.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                2
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Odkrywaj i recenzuj</h3>
              <p className="text-gray-400 text-sm">
                Oceniaj swoje ulubione utwory i przeglądaj szczegółową analizę każdej piosenki.
              </p>
            </div>
            <div className="text-center">
              <div className="w-12 h-12 bg-primary-500 text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                3
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">Otrzymuj rekomendacje</h3>
              <p className="text-gray-400 text-sm">
                Na podstawie Twoich recenzji otrzymujesz spersonalizowane propozycje nowych utworów.
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-500 text-sm py-8 mt-16 border-t border-gray-800">
          <p>Wavee - Twój personalny przewodnik muzyczny 🎵</p>
        </footer>
      </div>
    </div>
  );
}

export default Home;

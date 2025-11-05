import React, { useEffect, useState } from 'react';
import API from './api';
import TopSearchesBanner from './components/TopSearchesBanner';
import SearchBar from './components/SearchBar';
import ImageGrid from './components/ImageGrid';
import HistoryPanel from './components/HistoryPanel';

export default function App() {
  const [user, setUser] = useState(null);
  const [top, setTop] = useState([]);
  const [searchResult, setSearchResult] = useState(null);

  useEffect(() => {
    API.get('/me').then(r => setUser(r.data.user)).catch(() => setUser(null));
  }, []);

  useEffect(() => {
    if (!user) return;
    API.get('/api/top-searches').then(r => setTop(r.data.top)).catch(()=>{});
  }, [user]);

  function handleSearch(term) {
    API.post('/api/search', { term }).then(r => setSearchResult(r.data)).catch(err => alert('Search failed'));
  }

  if (!user) return (
    <div className="container centered">
      <h2>Login required</h2>
      <div className="login-buttons">
        <a className="btn" href="http://localhost:4000/auth/google">Sign in with Google</a>
        <a className="btn" href="http://localhost:4000/auth/github">Sign in with GitHub</a>
        <a className="btn" href="http://localhost:4000/auth/facebook">Sign in with Facebook</a>
      </div>
    </div>
  );

  return (
    <div className="container">
      <header>
        <h1>Image Search</h1>
        <div>Welcome, {user.name} — <a href="http://localhost:4000/auth/logout">Logout</a></div>
      </header>

      <TopSearchesBanner items={top} />

      <main className="main-grid">
        <section className="search-area">
          <SearchBar onSearch={handleSearch} />

          {searchResult && (
            <div>
              <p>You searched for <strong>{searchResult.term}</strong> — {searchResult.count} results.</p>
              <ImageGrid images={searchResult.results} />
            </div>
          )}
        </section>

        <aside className="history-area">
          <HistoryPanel />
        </aside>
      </main>
    </div>
  );
}

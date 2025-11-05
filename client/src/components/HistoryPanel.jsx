import React, { useEffect, useState } from 'react';
import API from '../api';

export default function HistoryPanel(){
  const [history, setHistory] = useState([]);
  useEffect(()=>{ API.get('/api/history').then(r=>setHistory(r.data.history)).catch(()=>{}); }, []);

  return (
    <div className="history-panel">
      <h3>Your search history</h3>
      {history.length === 0 && <div>No history yet</div>}
      <ul>
        {history.map(h => (
          <li key={h._id}>{h.term} <span className="ts">{new Date(h.timestamp).toLocaleString()}</span></li>
        ))}
      </ul>
    </div>
  );
}

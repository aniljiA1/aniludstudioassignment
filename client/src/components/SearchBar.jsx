import React, { useState } from 'react';
export default function SearchBar({ onSearch }){
  const [term, setTerm] = useState('');
  return (
    <form onSubmit={e=>{e.preventDefault(); if (term.trim()) onSearch(term.trim());}} className="search-form">
      <input value={term} onChange={e=>setTerm(e.target.value)} placeholder="Search images..." />
      <button type="submit">Search</button>
    </form>
  );
}

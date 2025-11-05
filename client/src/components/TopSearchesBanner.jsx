import React from 'react';
export default function TopSearchesBanner({ items=[] }){
  if (!items.length) return null;
  return (
    <div className="top-banner">
      Top searches: {items.map(i => `${i.term} (${i.count})`).join(' • ')}
    </div>
  );
}

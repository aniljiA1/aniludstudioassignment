import React, { useState } from 'react';

export default function ImageGrid({ images=[] }){
  const [selected, setSelected] = useState(new Set());

  function toggle(id){
    const s = new Set(selected);
    if (s.has(id)) s.delete(id); else s.add(id);
    setSelected(s);
  }

  return (
    <div>
      <div className="selected-counter">Selected: {selected.size} images</div>
      <div className="grid">
        {images.map(img => (
          <div key={img.id} className="grid-item">
            <label className="overlay-checkbox">
              <input type="checkbox" checked={selected.has(img.id)} onChange={()=>toggle(img.id)} />
            </label>
            <img src={img.thumb} alt={img.alt} />
          </div>
        ))}
      </div>
    </div>
  );
}

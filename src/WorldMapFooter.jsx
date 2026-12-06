import React from 'react';
import './world-map.css';

const markets = ['Canada', 'United States', 'United Kingdom', 'India'];

export default function WorldMapFooter() {
  return <section className="world-map-band" aria-labelledby="world-map-title">
    <div className="world-map-heading">
      <div>
        <span className="world-map-kicker">A WORLD OF POSSIBILITY</span>
        <h2 id="world-map-title">Built for work <em>without borders.</em></h2>
      </div>
      <p>Designed for international collaboration as FORZA grows.</p>
    </div>
    <figure className="world-map-frame">
      <img
        className="world-map-art"
        src="/world-map.svg"
        alt="World map showing FORZA’s planned international markets in Canada, the United States, the United Kingdom, and India"
        loading="lazy"
        decoding="async"
      />
      <figcaption className="world-map-credit">Map data: Natural Earth · Public domain</figcaption>
    </figure>
    <ul className="world-map-legend" aria-label="Planned client markets">
      {markets.map((market, index) => <li key={market}><span>{String(index + 1).padStart(2, '0')}</span>{market}</li>)}
    </ul>
  </section>;
}

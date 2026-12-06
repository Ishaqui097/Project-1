import React from 'react';
import './world-map.css';

const markets = ['United States', 'United Kingdom', 'Canada', 'India'];

export default function WorldMapFooter() {
  return (
    <section className="world-map-band" aria-labelledby="world-map-title">
      <div className="world-map-heading">
        <div>
          <span className="world-map-kicker">International Presence</span>
          <h2 id="world-map-title">
            Built for collaboration <em>without borders.</em>
          </h2>
        </div>
        <p>Focused delivery and consulting alignment across North America, Europe, and India.</p>
      </div>
      <figure className="world-map-frame">
        <img
          className="world-map-art"
          src="/world-map.svg"
          alt="World map highlighting FORZA’s target international markets in the United States, United Kingdom, Canada, and India"
          loading="lazy"
          decoding="async"
        />
        <figcaption className="world-map-credit">Map data: Natural Earth · Public domain</figcaption>
      </figure>
      <ul className="world-map-legend" aria-label="Target client markets">
        {markets.map((market, index) => (
          <li key={market}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            {market}
          </li>
        ))}
      </ul>
    </section>
  );
}

import React from 'react';
import './world-map.css';

const markets = ['Canada', 'United States', 'United Kingdom', 'India'];

function LocationPin({ x, y, labelX, labelY, label, width = 132 }) {
  return <g className="world-map-location">
    <path className="world-map-leader" d={`M${x + 5} ${y - 3} L${labelX} ${labelY + 15}`} />
    <g className="world-map-pin" transform={`translate(${x} ${y})`}>
      <path d="M0 0 C-2 -8 -15 -18 -15 -29 A15 15 0 1 1 15 -29 C15 -18 2 -8 0 0Z" />
      <circle cx="0" cy="-29" r="5.2" />
      <circle className="world-map-pin-halo" cx="0" cy="-29" r="20" />
    </g>
    <g className="world-map-label" transform={`translate(${labelX} ${labelY})`}>
      <rect width={width} height="30" rx="7" />
      <text x="12" y="20">{label}</text>
    </g>
  </g>;
}

export default function WorldMapFooter() {
  return <section className="world-map-band" aria-labelledby="world-map-title">
    <div className="world-map-heading">
      <div><span className="world-map-kicker">A WORLD OF POSSIBILITY</span><h2 id="world-map-title">Built for work <em>without borders.</em></h2></div>
      <p>Designed for international collaboration as FORZA grows.</p>
    </div>
    <div className="world-map-frame">
      <svg className="world-map-art" viewBox="0 0 1200 520" role="img" aria-labelledby="world-map-svg-title world-map-svg-desc">
        <title id="world-map-svg-title">FORZA’s planned international reach</title>
        <desc id="world-map-svg-desc">A world map highlighting Canada, the United States, the United Kingdom, and India.</desc>
        <defs>
          <linearGradient id="map-land-fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#1c5262"/><stop offset="1" stopColor="#123647"/></linearGradient>
          <linearGradient id="map-focus-fill" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#82c8bb"/><stop offset="1" stopColor="#3b8e8b"/></linearGradient>
          <filter id="map-glow" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="7" result="blur"/><feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
        </defs>
        <g className="world-map-graticule" aria-hidden="true">
          <path d="M35 130 H1165 M35 220 H1165 M35 310 H1165 M35 400 H1165"/>
          <path d="M200 35 V485 M400 35 V485 M600 35 V485 M800 35 V485 M1000 35 V485"/>
        </g>
        <g className="world-map-land">
          <path d="M68 127 92 111 107 91 137 82 156 67 180 73 194 59 222 65 237 82 262 77 282 94 304 91 323 106 353 114 369 134 362 151 383 164 378 184 355 195 346 216 321 211 310 224 285 215 268 226 251 219 232 235 216 224 204 241 185 233 170 215 154 205 144 188 126 183 117 168 96 161 91 145ZM370 263 394 256 406 273 419 278 426 302 419 319 414 343 402 362 399 390 384 422 378 453 365 470 355 453 359 429 352 405 355 379 346 355 352 332 345 312 353 294 349 276Z"/>
          <path d="M384 64 405 52 432 56 451 70 468 83 463 105 445 119 424 115 410 102 390 98 379 83Z"/>
          <path d="M528 139 546 126 562 129 571 141 587 139 598 151 611 152 617 166 605 177 590 175 582 188 569 184 557 195 546 184 534 180 527 164 515 157Z"/>
          <path d="M559 197 579 189 598 198 609 219 622 239 624 264 615 287 609 311 598 332 590 358 578 373 568 355 562 333 550 314 548 291 538 273 542 249 532 232 540 215Z"/>
          <path d="M609 143 627 130 649 134 660 126 684 132 700 124 726 132 745 123 770 131 795 126 818 136 841 130 862 139 884 135 905 145 927 140 947 152 973 149 991 160 1014 157 1034 169 1058 164 1075 176 1103 173 1129 189 1117 205 1090 207 1073 218 1050 212 1030 227 1009 222 994 239 970 235 952 249 932 245 914 259 893 254 876 268 854 259 838 271 816 262 800 274 778 267 761 277 744 266 724 272 704 256 688 246 669 247 653 231 635 226 625 208 612 196 604 176Z"/>
          <path d="M1058 294 1081 286 1105 293 1127 307 1147 323 1136 342 1113 348 1098 363 1076 356 1060 341 1046 324Z"/>
          <path d="M1150 391 1165 386 1173 396 1166 405 1154 403Z"/>
          <path d="M72 127 84 132 93 145 109 149 117 168 134 173 144 188 162 191 170 215 185 233 204 241 216 224 232 235 251 219 268 226 285 215 310 224 321 211 346 216 355 195 378 184 383 164 362 151 369 134 353 114 323 106 304 91 282 94 262 77 237 82 222 65 194 59 180 73 156 67 137 82 107 91 92 111ZM370 263 389 279 401 292 396 310 411 324 401 345 414 343 402 362 399 390 384 422 378 453 365 470 355 453 359 429 352 405 355 379 346 355 352 332 345 312 353 294 349 276ZM528 139 546 126 562 129 571 141 587 139 598 151 611 152 617 166 605 177 590 175 582 188 569 184 557 195 546 184 534 180 527 164 515 157ZM559 197 579 189 598 198 609 219 622 239 624 264 615 287 609 311 598 332 590 358 578 373 568 355 562 333 550 314 548 291 538 273 542 249 532 232 540 215Z"/>
        </g>
        <g className="world-map-focus">
          <path d="M118 108 137 82 156 67 180 73 194 59 222 65 237 82 262 77 282 94 304 91 323 106 353 114 369 134 362 151 383 164 378 184 355 195 346 216 321 211 310 224 285 215 268 226 251 219 232 235 216 224 204 241 185 233 170 215 154 205 144 188 126 183 117 168 96 161 91 145Z"/>
          <path d="M185 233 204 241 216 224 232 235 251 219 268 226 285 215 310 224 321 211 346 216 355 195 378 184 383 164 369 151 362 151 355 195 346 216 321 211 310 224 285 215 268 226 251 219 232 235 216 224 204 241Z"/>
          <path d="M765 219 780 210 798 214 808 227 803 245 793 263 782 256 774 240Z"/>
          <path d="M560 151 565 145 571 149 572 157 566 160Z"/>
        </g>
        <g className="world-map-borders" aria-hidden="true">
          <path d="M118 108 154 119 192 117 229 128 265 126 302 139 344 142 M128 183 164 173 200 177 237 171 275 179 312 176 355 195 M160 205 169 182 190 160 201 134 M232 235 239 211 237 185 246 159 M270 226 278 203 275 179 288 153 M384 64 408 82 432 78 451 70 M370 263 389 279 401 292 396 310 411 324 M395 300 380 318 376 344 390 360 M528 139 545 153 563 153 580 165 600 163 M546 184 564 169 582 188 598 198 M574 213 589 224 609 219 622 239 M568 250 586 250 605 267 M578 291 596 283 615 287 M609 143 633 158 658 158 681 171 706 166 731 180 757 174 780 190 807 181 831 198 860 186 887 201 914 190 942 203 970 191 999 207 1030 198 1060 214 1090 207 M635 226 653 207 669 187 688 171 703 150 M704 256 720 233 731 211 757 198 780 190 795 164 M838 271 841 245 831 220 831 198 841 175 M914 259 910 235 914 214 914 190 M970 235 968 218 970 191 M550 215 567 221 584 239 598 259 609 267 M562 333 578 319 598 332 M1060 341 1081 329 1105 334 1127 307"/>
        </g>
        <LocationPin x={171} y={147} labelX={194} labelY={109} label="Canada" width={112}/>
        <LocationPin x={201} y={214} labelX={224} labelY={219} label="United States" width={148}/>
        <LocationPin x={568} y={174} labelX={592} labelY={137} label="United Kingdom" width={164}/>
        <LocationPin x={790} y={248} labelX={814} labelY={254} label="India" width={86}/>
      </svg>
    </div>
    <ul className="world-map-legend" aria-label="Planned client markets">{markets.map((market,index)=><li key={market}><span>{String(index+1).padStart(2,'0')}</span>{market}</li>)}</ul>
  </section>;
}

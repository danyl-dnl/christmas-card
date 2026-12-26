import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './styles.css';

const templates = [
  { name: 'Classic Red', background: '#8E3B46', text: '#FFF6EC' },
  { name: 'Snowy Blue', background: '#CFE0EE', text: '#1E2A44' },
  { name: 'Forest Green', background: '#2F5D50', text: '#F6F1E7' },
];

const decorations = [
  { key: 'tree', label: 'Christmas tree', emoji: '🎄' },
  { key: 'stars', label: 'Stars', emoji: '⭐' },
  { key: 'snow', label: 'Snowflakes', emoji: '❄️' },
  { key: 'santa', label: 'Santa', emoji: '🎅' },
  { key: 'gifts', label: 'Gifts', emoji: '🎁' },
];

const greetings = [
  'Merry Christmas and a Happy New Year!',
  'Wishing you peace, joy and happiness this Christmas.',
  'May your Christmas be filled with warmth and wonder.',
  'Sending festive cheer to you and your loved ones.',
  'Wishing you a season of love and a bright New Year!',
];

const fontStyles = [
  { value: 'elegant', label: 'Elegant' },
  { value: 'handwritten', label: 'Handwritten' },
  { value: 'modern', label: 'Modern' },
];

function GiftIcon() {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <rect x="5" y="13" width="22" height="15" rx="2" stroke="currentColor" strokeWidth="2" />
      <rect x="3" y="9" width="26" height="6" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M16 9v19M16 9C8 10 7 3 11 3c3 0 5 6 5 6Zm0 0c8 1 9-6 5-6-3 0-5 6-5 6Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

function TemplateArt({ colour }) {
  return (
    <svg className="template-art" viewBox="0 0 100 62" aria-hidden="true">
      <rect width="100" height="62" rx="6" fill={colour} />
      <path d="M0 48 Q23 39 48 48 T100 44 V62 H0Z" fill="#e8f4f5" />
      <path d="M18 20 9 34h5L5 46q13 5 26 0l-9-12h5Z" fill="#4ba77a" />
      <path d="m18 13 2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Z" fill="#f8cd76" />
      <path d="m78 9 2 5 5 1-4 3 1 5-4-3-4 3 1-5-4-3 5-1Z" fill="#f8cd76" />
      <circle cx="33" cy="12" r="1.5" fill="#fff1d5" />
      <circle cx="88" cy="33" r="1.5" fill="#fff1d5" />
      <path d="M38 26h24 M33 32h34 M41 38h18" stroke="#fff1d5" strokeWidth="2.5" strokeLinecap="round" opacity=".9" />
    </svg>
  );
}

function Star({ x, y, size = 1 }) {
  return <path transform={`translate(${x} ${y}) scale(${size})`} d="M0 -12 3.5 -4 12 -3 5.5 3 7.5 12 0 7 -7.5 12 -5.5 3 -12 -3 -3.5 -4Z" fill="#f6c85f" stroke="#ffe6a0" strokeWidth="1.2" strokeLinejoin="round" />;
}

function Tree() {
  return (
    <g transform="translate(83 8)">
      <defs>
        <linearGradient id="tree-shade" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#408e63" />
          <stop offset=".48" stopColor="#176c47" />
          <stop offset="1" stopColor="#103f32" />
        </linearGradient>
        <radialGradient id="ornament-shade" cx=".3" cy=".25">
          <stop stopColor="#fff1bc" />
          <stop offset=".3" stopColor="#e8b450" />
          <stop offset="1" stopColor="#a26725" />
        </radialGradient>
      </defs>
      <rect x="41" y="115" width="16" height="28" rx="3" fill="#79452d" />
      <path d="M49 13 20 59 32 56 10 88 23 86 0 119 Q49 134 98 119 L75 86 88 88 66 56 78 59Z" fill="url(#tree-shade)" stroke="#104d36" strokeWidth="2" strokeLinejoin="round" />
      <path d="M20 59 32 56 49 29 65 56 78 59 49 13Z M10 88 23 86 36 68 49 53 62 72 75 86 88 88 66 56 49 40Z" fill="#24915c" />
      <path d="M22 72 Q48 87 76 74 M12 99 Q47 116 87 99" fill="none" stroke="#e6b750" strokeWidth="3" strokeLinecap="round" />
      {[[40,48],[57,63],[30,82],[67,94],[39,105],[79,112],[20,111]].map(([x,y], i) =>
        <circle key={i} className="tree-light" style={{ animationDelay: `-${i * 0.47}s` }} cx={x} cy={y} r="4" fill={i % 2 ? 'url(#ornament-shade)' : '#e95d56'} stroke="#fff0ba" strokeWidth="0.8" />
      )}
      <Star x={49} y={11} size={0.9} />
    </g>
  );
}

function Presents() {
  return (
    <g transform="translate(168 120)">
      <g transform="rotate(-7 20 18)">
        <rect x="0" y="8" width="38" height="29" rx="3" fill="#e25b52" stroke="#9d3738" />
        <path d="M16 8h7v29h-7z" fill="#f6c85f" />
        <rect x="-2" y="5" width="42" height="8" rx="2" fill="#f17a67" />
        <path d="M19 5c-18 0-13-13-6-8 4 3 6 8 6 8Zm0 0c17 0 13-13 6-8-4 3-6 8-6 8Z" fill="none" stroke="#f6c85f" strokeWidth="3" />
      </g>
      <g transform="translate(32 14)">
        <rect width="29" height="24" rx="3" fill="#398c70" stroke="#18543c" />
        <path d="M12 0h6v24h-6z" fill="#ffe09a" />
        <rect x="-2" y="-3" width="33" height="7" rx="2" fill="#58aa87" />
      </g>
    </g>
  );
}

function Santa() {
  return (
    <g transform="translate(571 55)">
      <path d="M7 34 Q9 2 35 5 Q54 6 60 26 L45 25Z" fill="#e6524b" stroke="#a52d37" strokeWidth="2" />
      <circle cx="59" cy="27" r="7" fill="#fff5e8" />
      <ellipse cx="30" cy="39" rx="20" ry="21" fill="#f5bf96" />
      <path d="M10 39 Q4 56 19 62 Q30 74 43 61 Q56 51 49 39 Q44 51 37 48 Q30 56 22 48 Q15 50 10 39Z" fill="#fff5e8" />
      <rect x="7" y="25" width="43" height="10" rx="5" fill="#fff5e8" />
      <circle cx="22" cy="39" r="2" fill="#553635" /><circle cx="38" cy="39" r="2" fill="#553635" />
      <circle cx="30" cy="45" r="4" fill="#e78d7c" />
    </g>
  );
}

function CardArtwork({ enabled }) {
  return (
    <>
      {enabled.stars && (
        <svg className="sky-art" viewBox="0 0 700 570" preserveAspectRatio="none" aria-hidden="true">
          <Star x={76} y={78} size={1.05} /><Star x={125} y={126} size={0.5} />
          <Star x={613} y={64} size={0.8} /><Star x={653} y={126} size={0.45} />
          <Star x={52} y={264} size={0.42} /><Star x={637} y={278} size={0.55} />
          {[[99,43],[155,72],[548,42],[581,111],[43,160],[669,210],[104,222],[590,245]].map(([x,y], i) =>
            <circle key={i} cx={x} cy={y} r="2" fill="#ffe2a0" opacity=".8" />
          )}
        </svg>
      )}
      {enabled.santa && <svg className="sky-art" viewBox="0 0 700 570" preserveAspectRatio="none" aria-hidden="true"><Santa /></svg>}
      {enabled.snow && (
        <div className="snowfall" aria-hidden="true">
          {Array.from({ length: 22 }, (_, i) => (
            <span key={i} style={{ '--x': `${(i * 37 + 7) % 100}%`, '--delay': `-${(i * 0.71) % 9}s`, '--duration': `${6 + (i % 5)}s`, '--size': `${8 + (i % 4) * 3}px`, '--blur': `${i % 4 === 0 ? 1 : 0}px`, '--drift': `${-12 - (i % 5) * 8}px` }}>{i % 3 === 0 ? '❄' : '•'}</span>
          ))}
        </div>
      )}
      <svg className="ground-art" viewBox="0 0 700 190" aria-hidden="true">
        <defs>
          <linearGradient id="snow-shade" x1="0" y1="0" x2="0" y2="1">
            <stop stopColor="#f8fcff" />
            <stop offset="1" stopColor="#dce9f0" />
          </linearGradient>
        </defs>
        <path d="M0 130 Q90 103 175 130 T350 129 T520 120 T700 125 V190 H0Z" fill="#cce3eb" />
        {enabled.tree && <Tree />}
        {enabled.gifts && <Presents />}
        <path d="M0 151 Q90 137 182 156 T365 153 T540 149 T700 142 V190 H0Z" fill="url(#snow-shade)" />
        <path d="M0 171 Q110 149 235 173 T475 168 T700 165 V190 H0Z" fill="#fffaf0" />
        <path d="M34 162 Q62 156 87 159 M280 166 Q310 160 339 163 M550 160 Q581 154 611 157" fill="none" stroke="#c2dce4" strokeWidth="2" strokeLinecap="round" />
      </svg>
    </>
  );
}

function App() {
  const cardRef = useRef(null);
  const [downloading, setDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState('');
  const [template, setTemplate] = useState(0);
  const [background, setBackground] = useState(templates[0].background);
  const [text, setText] = useState(templates[0].text);
  const [recipient, setRecipient] = useState('Dear Friend');
  const [message, setMessage] = useState(greetings[0]);
  const [fontStyle, setFontStyle] = useState('elegant');
  const [sender, setSender] = useState('Alex');
  const [enabled, setEnabled] = useState({ tree: true, stars: true, snow: true, santa: true, gifts: true });

  function selectTemplate(index) {
    setTemplate(index);
    setBackground(templates[index].background);
    setText(templates[index].text);
  }

  async function downloadCard() {
    if (!cardRef.current || downloading) return;
    setDownloading(true);
    setDownloadError('');
    try {
      await document.fonts.ready;
      const { toPng } = await import('html-to-image');
      const url = await toPng(cardRef.current, { pixelRatio: 3 });
      const link = document.createElement('a');
      link.download = 'christmas-card.png';
      link.href = url;
      link.click();
    } catch {
      setDownloadError('Could not download the card. Please try again.');
    } finally {
      setDownloading(false);
    }
  }

  return (
    <div className="app">
      <header className="site-header">
        <div className="header-inner">
          <div className="brand"><span className="brand-icon"><GiftIcon /></span><span>Christmas Studio</span></div>
          <span className="season-label">✦ &nbsp; Holiday edition</span>
        </div>
      </header>
      <main className="workspace">
        <div className="intro">
          <div className="eyebrow"><span /> HOLIDAY CREATIVE TOOLS</div>
          <h1>Christmas Card Maker</h1>
          <p>Create a festive greeting with a personal touch.</p>
        </div>
        <div className="layout">
          <aside className="controls" aria-label="Card controls">
            <h2>Card settings</h2>
            <section className="control-section">
              <h3>Templates</h3>
              <div className="templates">
                {templates.map((item, index) => (
                  <button key={item.name} type="button" className={`template ${template === index ? 'selected' : ''}`} aria-pressed={template === index} onClick={() => selectTemplate(index)}>
                    <TemplateArt colour={item.background} />
                    <span>{item.name}</span>
                    {template === index && <span className="check" aria-hidden="true">✓</span>}
                  </button>
                ))}
              </div>
            </section>
            <section className="control-section">
              <h3>Colours</h3>
              <div className="colours">
                <label className="colour-field"><input type="color" value={background} onChange={e => setBackground(e.target.value)} /><span>Background</span></label>
                <label className="colour-field"><input type="color" value={text} onChange={e => setText(e.target.value)} /><span>Text</span></label>
              </div>
            </section>
            <section className="control-section">
              <h3>Card text</h3>
              <div className="text-fields">
                <label>Recipient name<input value={recipient} onChange={e => setRecipient(e.target.value)} /></label>
                <label>Ready-made greeting
                  <select value={greetings.includes(message) ? greetings.indexOf(message) : ''} onChange={e => setMessage(greetings[Number(e.target.value)])}>
                    <option value="" disabled>Custom greeting</option>
                    {greetings.map((greeting, index) => <option key={greeting} value={index}>{greeting}</option>)}
                  </select>
                </label>
                <label>Greeting message<textarea rows="3" value={message} onChange={e => setMessage(e.target.value)} /></label>
                <label>Sender name<input value={sender} onChange={e => setSender(e.target.value)} /></label>
                <label>Card font
                  <select value={fontStyle} onChange={e => setFontStyle(e.target.value)}>
                    {fontStyles.map(font => <option key={font.value} value={font.value}>{font.label}</option>)}
                  </select>
                </label>
              </div>
            </section>
            <section className="control-section">
              <h3>Decorations</h3>
              <div className="decoration-list">
                {decorations.map(({ key, label, emoji }) => (
                  <label className="decoration" key={key}>
                    <span><span className="emoji" aria-hidden="true">{emoji}</span> {label}</span>
                    <input className="switch" type="checkbox" checked={enabled[key]} onChange={e => setEnabled(prev => ({ ...prev, [key]: e.target.checked }))} />
                  </label>
                ))}
              </div>
            </section>
          </aside>
          <section className="preview" aria-label="Live card preview">
            <div className="preview-heading">
              <h2>Card preview</h2>
              <div className="preview-actions">
                <span className="live"><i /> Live preview</span>
                <button className="primary-button" type="button" onClick={downloadCard} disabled={downloading}>
                  {downloading ? 'Downloading…' : 'Download Card'}
                </button>
              </div>
            </div>
            {downloadError && <p className="download-error" role="alert">{downloadError}</p>}
            <div className="preview-stage">
              <div className="card-rim" ref={cardRef}>
              <div className={`card font-${fontStyle}`} style={{ backgroundColor: background, color: text }}>
                <div className="card-frame" aria-hidden="true" />
                <CardArtwork enabled={enabled} />
                <div className="card-copy">
                  <div className="card-kicker">✦ &nbsp; CHRISTMAS GREETINGS &nbsp; ✦</div>
                  {recipient && <p className="recipient">{recipient}</p>}
                  <h2 className="greeting">{message}</h2>
                  {sender && <p className="sender">With love, {sender}</p>}
                </div>
              </div>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);

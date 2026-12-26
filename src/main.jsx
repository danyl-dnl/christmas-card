import React, { useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource/mountains-of-christmas/latin-700.css';
import '@fontsource/lora/latin-400.css';
import '@fontsource/lora/latin-600.css';
import '@fontsource/lora/latin-600-italic.css';
import '@fontsource/great-vibes/latin-400.css';
import './styles.css';

const templates = [
  { name: 'Classic Red', background: '#B3232C', text: '#FFF6EC' },
  { name: 'Snowy Blue', background: '#CFE0EE', text: '#1E2A44' },
  { name: 'Forest Green', background: '#2E7D32', text: '#F6F1E7' },
];

const decorations = [
  { key: 'tree', label: 'Christmas tree' },
  { key: 'stars', label: 'Stars' },
  { key: 'snow', label: 'Snowflakes' },
  { key: 'santa', label: 'Santa' },
  { key: 'gifts', label: 'Gifts' },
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

const artwork = (name) => `${import.meta.env.BASE_URL}artwork/${name}.png`;

function DecorationIcon({ name }) {
  const paths = {
    tree: <><path d="m12 2-5 7h3l-6 8h16l-6-8h3z" /><path d="M12 17v4" /></>,
    stars: <path d="m12 3 2.8 5.8 6.4.9-4.6 4.5 1.1 6.3-5.7-3-5.7 3 1.1-6.3-4.6-4.5 6.4-.9z" />,
    snow: <><path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7" /><path d="m9 4 3 3 3-3M9 20l3-3 3 3M4 10l4-1-1-4m13 9-4 1 1 4M4 14l4 1-1 4m13-9-4-1 1-4" /></>,
    santa: <><path d="M5 11c1-5 4-8 9-8 4 0 6 3 6 6-2-2-4-2-6-1" /><path d="M4 11h15v3H4zM6 14c0 5 3 7 6 7s6-2 6-7" /><circle cx="19" cy="10" r="2" /></>,
    gifts: <><rect x="4" y="11" width="16" height="10" rx="1" /><path d="M3 7h18v4H3zM12 7v14M12 7c-6 0-7-5-4-5 2 0 4 5 4 5Zm0 0c6 0 7-5 4-5-2 0-4 5-4 5Z" /></>,
  };
  return <svg className="decoration-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{paths[name]}</svg>;
}

function CardArtwork({ enabled }) {
  return (
    <>
      {enabled.stars && <div className="card-stars" aria-hidden="true">
        <img src={artwork('star')} alt="" /><img src={artwork('star')} alt="" />
      </div>}
      {enabled.snow && <div className="snowfall" aria-hidden="true">
        {Array.from({ length: 6 }, (_, i) => (
          <span key={i} style={{
            '--x': i % 2 ? `${90 + (i * 7) % 6}%` : `${5 + (i * 7) % 6}%`,
            '--delay': `-${(i * .71) % 9}s`, '--duration': `${6 + i % 5}s`,
            '--size': `${3 + i % 3}px`,
            '--drift': `${-4 - i % 4 * 2}px`,
          }} />
        ))}
      </div>}
      <div className="card-scene" aria-hidden="true">
        <svg className="ground-art" viewBox="0 0 700 130" preserveAspectRatio="none">
          <defs><linearGradient id="snow-ground" x2="0" y2="1">
            <stop stopColor="#f8fcff" /><stop offset="1" stopColor="#dce9f0" />
          </linearGradient></defs>
          <path d="M0 52 Q95 26 190 55 T380 55 T560 44 T700 48 V130 H0Z" fill="#c8dce5" />
          <path d="M0 72 Q110 44 220 75 T440 70 T700 65 V130 H0Z" fill="url(#snow-ground)" />
          <path d="M0 103 Q120 81 260 106 T520 99 T700 94 V130 H0Z" fill="#f6f9f8" />
        </svg>
        {enabled.tree && <img className="scene-tree" src={artwork('tree')} alt="" />}
        {enabled.gifts && <img className="scene-gift" src={artwork('gift')} alt="" />}
        {enabled.santa && <img className="scene-santa" src={artwork('santa')} alt="" />}
      </div>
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
          <span className="brand-icon"><GiftIcon /></span>
          <div><h1>Christmas Card Maker</h1><p>Create a personal Christmas greeting.</p></div>
        </div>
      </header>
      <main className="workspace">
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
                {decorations.map(({ key, label }) => (
                  <label className="decoration" key={key}>
                    <span><DecorationIcon name={key} />{label}</span>
                    <input className="switch" type="checkbox" checked={enabled[key]} onChange={e => setEnabled(prev => ({ ...prev, [key]: e.target.checked }))} />
                  </label>
                ))}
              </div>
            </section>
          </aside>
          <section className="preview" aria-label="Live card preview">
            <div className="preview-heading"><h2>Card preview</h2></div>
            {downloadError && <p className="download-error" role="alert">{downloadError}</p>}
            <div className="preview-stage">
              <div className="card-rim" ref={cardRef}>
              <div className={`card font-${fontStyle}`} style={{ backgroundColor: background, color: text }}>
                <CardArtwork enabled={enabled} />
                <div className="card-copy">
                  {recipient && <p className="recipient">{recipient}</p>}
                  <h2 className="greeting">{message}</h2>
                  {sender && <p className="sender">With love, {sender}</p>}
                </div>
                {(enabled.tree || enabled.stars || enabled.snow || enabled.santa || enabled.gifts) && (
                  <small className="art-credit">Art by OpenMoji · CC BY-SA 4.0</small>
                )}
              </div>
              </div>
            </div>
            <div className="preview-actions">
              <button className="primary-button" type="button" onClick={downloadCard} disabled={downloading}>
                {downloading ? 'Downloading…' : 'Download Card'}
              </button>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);

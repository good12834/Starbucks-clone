import { useState, useEffect, useRef } from 'react';
import Icon from '../ui/Icon';

const stores = [
  { id: 1, name: 'Starbucks Pike Place', address: '1912 Pike Pl, Seattle, WA 98101', distance: '0.8 mi', hours: 'Open until 7:00 PM', features: ['Drive-Thru', 'Mobile Order', 'Wi-Fi'], lat: 47.6097, lng: -122.3425 },
  { id: 2, name: 'Starbucks Capitol Hill', address: '434 Broadway E, Seattle, WA 98102', distance: '1.2 mi', hours: 'Open until 8:00 PM', features: ['Mobile Order', 'Wi-Fi', 'Nitro Cold Brew'], lat: 47.6225, lng: -122.3212 },
  { id: 3, name: 'Starbucks University District', address: '4215 University Way NE, Seattle, WA 98105', distance: '2.5 mi', hours: 'Open until 9:00 PM', features: ['Drive-Thru', 'Mobile Order', 'Wi-Fi', 'Study Area'], lat: 47.6587, lng: -122.3136 },
  { id: 4, name: 'Starbucks Bellevue Square', address: '1022 Bellevue Square, Bellevue, WA 98004', distance: '6.3 mi', hours: 'Open until 9:00 PM', features: ['Mobile Order', 'Wi-Fi'], lat: 47.6159, lng: -122.2050 },
  { id: 5, name: 'Starbucks Southcenter', address: '636 Tukwila Pkwy, Tukwila, WA 98188', distance: '8.1 mi', hours: 'Open until 10:00 PM', features: ['Drive-Thru', 'Mobile Order', 'Wi-Fi', 'Nitro Cold Brew'], lat: 47.4563, lng: -122.2490 },
  { id: 6, name: 'Starbucks Redmond Town Center', address: '16441 NE 74th St, Redmond, WA 98052', distance: '10.4 mi', hours: 'Open until 8:00 PM', features: ['Drive-Thru', 'Mobile Order', 'Wi-Fi'], lat: 47.6730, lng: -122.1240 },
  { id: 7, name: 'Starbucks Fremont', address: '3450 Fremont Ave N, Seattle, WA 98103', distance: '3.7 mi', hours: 'Open until 7:00 PM', features: ['Mobile Order', 'Wi-Fi', 'Outdoor Seating'], lat: 47.6506, lng: -122.3500 },
  { id: 8, name: 'Starbucks Ballard', address: '1443 NW Market St, Seattle, WA 98107', distance: '4.2 mi', hours: 'Open until 8:00 PM', features: ['Drive-Thru', 'Mobile Order', 'Wi-Fi', 'Nitro Cold Brew'], lat: 47.6682, lng: -122.3750 },
];

const css = `
  .store-locator-overlay {
    position: fixed;
    inset: 0;
    z-index: 100;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding-top: 68px;
  }
  .store-locator-backdrop {
    position: absolute;
    inset: 0;
    background: rgba(0,0,0,0.5);
    backdrop-filter: blur(4px);
    animation: fadeIn 0.2s ease;
  }
  .store-locator-panel {
    position: relative;
    width: 100%;
    max-width: 520px;
    max-height: calc(100vh - 88px);
    background: #1E3932;
    border-radius: 0 0 16px 16px;
    box-shadow: 0 20px 60px rgba(0,0,0,0.4);
    overflow: hidden;
    animation: slideDown 0.3s ease;
    display: flex;
    flex-direction: column;
  }
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes slideDown {
    from { opacity: 0; transform: translateY(-12px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .sl-header {
    padding: 1.25rem 1.5rem 1rem;
    border-bottom: 1px solid rgba(255,255,255,0.08);
    flex-shrink: 0;
  }
  .sl-search-wrap {
    position: relative;
    margin-top: 0.75rem;
  }
  .sl-search-input {
    width: 100%;
    background: rgba(255,255,255,0.08);
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 12px;
    padding: 10px 14px 10px 40px;
    color: white;
    font-family: 'Georgia', serif;
    font-size: 14px;
    outline: none;
    transition: all 0.2s;
    box-sizing: border-box;
  }
  .sl-search-input::placeholder { color: rgba(255,255,255,0.35); }
  .sl-search-input:focus {
    background: rgba(255,255,255,0.12);
    border-color: rgba(201,151,91,0.5);
  }
  .sl-search-icon {
    position: absolute;
    left: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: rgba(255,255,255,0.4);
    pointer-events: none;
  }
  .sl-list {
    overflow-y: auto;
    flex: 1;
    padding: 0.5rem 0;
  }
  .sl-list::-webkit-scrollbar { width: 4px; }
  .sl-list::-webkit-scrollbar-track { background: transparent; }
  .sl-list::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 4px; }
  .sl-store {
    padding: 1rem 1.5rem;
    cursor: pointer;
    transition: background 0.15s;
    border-bottom: 1px solid rgba(255,255,255,0.04);
  }
  .sl-store:hover { background: rgba(255,255,255,0.05); }
  .sl-store-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.5rem;
  }
  .sl-store-name {
    font-family: 'Georgia', serif;
    font-weight: 700;
    font-size: 14px;
    color: white;
  }
  .sl-store-distance {
    font-size: 12px;
    color: #CBA258;
    font-weight: 600;
    white-space: nowrap;
  }
  .sl-store-address {
    font-size: 12.5px;
    color: rgba(255,255,255,0.5);
    margin-top: 4px;
    line-height: 1.4;
  }
  .sl-store-hours {
    font-size: 11.5px;
    color: rgba(255,255,255,0.35);
    margin-top: 3px;
  }
  .sl-features {
    display: flex;
    gap: 6px;
    margin-top: 8px;
    flex-wrap: wrap;
  }
  .sl-feature {
    font-size: 10px;
    padding: 3px 8px;
    border-radius: 50px;
    background: rgba(201,151,91,0.12);
    color: #CBA258;
    font-weight: 500;
    letter-spacing: 0.2px;
  }
  .sl-empty {
    padding: 2rem;
    text-align: center;
    color: rgba(255,255,255,0.4);
    font-family: 'Georgia', serif;
    font-size: 14px;
  }
  .sl-detect-btn {
    display: flex;
    align-items: center;
    gap: 6px;
    margin-top: 0.5rem;
    background: rgba(201,151,91,0.12);
    border: 1px solid rgba(201,151,91,0.25);
    border-radius: 10px;
    padding: 8px 14px;
    color: #CBA258;
    font-family: 'Georgia', serif;
    font-size: 12.5px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.2s;
    width: 100%;
    box-sizing: border-box;
  }
  .sl-detect-btn:hover {
    background: rgba(201,151,91,0.2);
    border-color: rgba(201,151,91,0.4);
  }
  .sl-detect-btn:disabled {
    opacity: 0.5;
    cursor: not-allowed;
  }
  .sl-count {
    padding: 0.5rem 1.5rem;
    font-size: 11px;
    color: rgba(255,255,255,0.3);
    letter-spacing: 0.3px;
    border-top: 1px solid rgba(255,255,255,0.06);
    flex-shrink: 0;
  }
`;

export default function StoreLocator({ onClose }) {
  const [query, setQuery] = useState('');
  const [detecting, setDetecting] = useState(false);
  const [detected, setDetected] = useState(false);
  const panelRef = useRef(null);

  useEffect(() => {
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const handleDetectLocation = () => {
    setDetecting(true);
    if ('geolocation' in navigator) {
      navigator.geolocation.getCurrentPosition(
        () => {
          setDetecting(false);
          setDetected(true);
          setQuery('');
        },
        () => {
          setDetecting(false);
        },
        { timeout: 5000 }
      );
    } else {
      setDetecting(false);
    }
  };

  const filtered = stores.filter((s) => {
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      s.name.toLowerCase().includes(q) ||
      s.address.toLowerCase().includes(q) ||
      s.features.some((f) => f.toLowerCase().includes(q))
    );
  });

  return (
    <>
      <style>{css}</style>
      <div className="store-locator-overlay" onClick={handleBackdropClick}>
        <div className="store-locator-backdrop" />
        <div className="store-locator-panel" ref={panelRef}>
          <div className="sl-header">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontFamily: "'Georgia', serif", fontWeight: 700, fontSize: 18, color: 'white' }}>
                Find a Store
              </span>
              <button
                onClick={onClose}
                style={{
                  background: 'rgba(255,255,255,0.08)',
                  border: 'none',
                  borderRadius: 8,
                  width: 32,
                  height: 32,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  cursor: 'pointer',
                  color: 'white',
                }}
              >
                <Icon name="x" />
              </button>
            </div>
            <div className="sl-search-wrap">
              <div className="sl-search-icon">
                <Icon name="search" />
              </div>
              <input
                className="sl-search-input"
                type="text"
                placeholder="Search by city, zip, or store name..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                autoFocus
              />
            </div>
            <button
              className="sl-detect-btn"
              onClick={handleDetectLocation}
              disabled={detecting}
            >
              {detecting ? (
                <>
                  <span style={{ display: 'inline-block', animation: 'spin 1s linear infinite' }}>⟳</span>
                  Detecting...
                </>
              ) : detected ? (
                <>
                  <Icon name="check" />
                  Using your location
                </>
              ) : (
                <>
                  <Icon name="location" />
                  Use my current location
                </>
              )}
            </button>
          </div>

          <div className="sl-list">
            {filtered.length === 0 ? (
              <div className="sl-empty">No stores found matching "{query}"</div>
            ) : (
              filtered.map((store) => (
                <div key={store.id} className="sl-store" onClick={onClose}>
                  <div className="sl-store-top">
                    <span className="sl-store-name">{store.name}</span>
                    <span className="sl-store-distance">{store.distance}</span>
                  </div>
                  <div className="sl-store-address">{store.address}</div>
                  <div className="sl-store-hours">{store.hours}</div>
                  <div className="sl-features">
                    {store.features.map((f) => (
                      <span key={f} className="sl-feature">{f}</span>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="sl-count">
            {filtered.length} {filtered.length === 1 ? 'store' : 'stores'} found
          </div>
        </div>
      </div>
      <style>{`@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }`}</style>
    </>
  );
}

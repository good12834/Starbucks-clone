import { useState, useEffect, useRef, useMemo } from 'react';
import Icon from '../ui/Icon';
import { PRODUCTS } from '../../data';
import CoffeeIcon from '@mui/icons-material/Coffee';
import LocalCafeOutlinedIcon from '@mui/icons-material/LocalCafeOutlined';
import AcUnitOutlinedIcon from '@mui/icons-material/AcUnitOutlined';
import EmojiFoodBeverageOutlinedIcon from '@mui/icons-material/EmojiFoodBeverageOutlined';
import LocalBarOutlinedIcon from '@mui/icons-material/LocalBarOutlined';
import MenuBookOutlinedIcon from '@mui/icons-material/MenuBookOutlined';
import StarBorderOutlinedIcon from '@mui/icons-material/StarBorderOutlined';
import CardGiftcardOutlinedIcon from '@mui/icons-material/CardGiftcardOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';

const css = `
  .search-overlay {
    position: fixed;
    inset: 0;
    z-index: 100;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    padding-top: 68px;
  }
  .search-backdrop {
    position: absolute;
    inset: 0;
    background: rgba(0,0,0,0.5);
    backdrop-filter: blur(4px);
    animation: sFadeIn 0.2s ease;
  }
  .search-panel {
    position: relative;
    width: 100%;
    max-width: 640px;
    max-height: calc(100vh - 88px);
    background: #1E3932;
    border-radius: 0 0 16px 16px;
    box-shadow: 0 20px 60px rgba(0,0,0,0.4);
    overflow: hidden;
    animation: sSlideDown 0.3s ease;
    display: flex;
    flex-direction: column;
  }
  @keyframes sFadeIn { from { opacity: 0; } to { opacity: 1; } }
  @keyframes sSlideDown { from { opacity: 0; transform: translateY(-12px); } to { opacity: 1; transform: translateY(0); } }
  .si-wrap {
    position: relative;
    padding: 1rem 1.25rem;
    border-bottom: 1px solid rgba(255,255,255,0.08);
    flex-shrink: 0;
  }
  .si-input {
    width: 100%;
    background: rgba(255,255,255,0.08);
    border: 1px solid rgba(255,255,255,0.12);
    border-radius: 12px;
    padding: 12px 44px 12px 42px;
    color: white;
    font-family: 'Georgia', serif;
    font-size: 15px;
    outline: none;
    transition: all 0.2s;
    box-sizing: border-box;
  }
  .si-input::placeholder { color: rgba(255,255,255,0.35); }
  .si-input:focus { background: rgba(255,255,255,0.12); border-color: rgba(201,151,91,0.5); }
  .si-icon-left {
    position: absolute; left: 28px; top: 50%; transform: translateY(-50%);
    color: rgba(255,255,255,0.4); pointer-events: none;
  }
  .si-clear {
    position: absolute; right: 28px; top: 50%; transform: translateY(-50%);
    background: rgba(255,255,255,0.1); border: none; border-radius: 50%;
    width: 24px; height: 24px; display: flex; align-items: center;
    justify-content: center; cursor: pointer; color: rgba(255,255,255,0.5);
    transition: all 0.15s; padding: 0;
  }
  .si-clear:hover { background: rgba(255,255,255,0.2); color: white; }
  .si-body { overflow-y: auto; flex: 1; }
  .si-body::-webkit-scrollbar { width: 4px; }
  .si-body::-webkit-scrollbar-track { background: transparent; }
  .si-body::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.15); border-radius: 4px; }
  .si-section-label {
    padding: 0.75rem 1.25rem 0.4rem;
    font-size: 11px; font-weight: 600; letter-spacing: 1px;
    text-transform: uppercase; color: rgba(255,255,255,0.3);
  }
  .si-item {
    display: flex; align-items: center; gap: 14px;
    padding: 0.75rem 1.25rem; cursor: pointer;
    transition: background 0.15s; text-decoration: none;
  }
  .si-item:hover { background: rgba(255,255,255,0.05); }
  .si-item-img {
    width: 48px; height: 48px; border-radius: 10px;
    object-fit: cover; flex-shrink: 0;
  }
  .si-item-icon {
    width: 48px; height: 48px; border-radius: 10px;
    background: rgba(255,255,255,0.06); display: flex;
    align-items: center; justify-content: center;
    font-size: 22px; flex-shrink: 0;
  }
  .si-item-info { flex: 1; min-width: 0; }
  .si-item-name {
    font-family: 'Georgia', serif; font-weight: 600; font-size: 14px;
    color: white; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
  }
  .si-item-name mark {
    background: rgba(201,151,91,0.3); color: #E8C99A;
    border-radius: 2px; padding: 0 1px;
  }
  .si-item-sub {
    font-size: 12px; color: rgba(255,255,255,0.4); margin-top: 2px;
  }
  .si-item-price {
    font-size: 13px; font-weight: 700; color: #CBA258; white-space: nowrap;
  }
  .si-item-badge {
    font-size: 10px; padding: 2px 7px; border-radius: 50px;
    background: rgba(201,151,91,0.15); color: #CBA258;
    font-weight: 600; white-space: nowrap;
  }
  .si-quick-link {
    display: flex; align-items: center; gap: 10px;
    padding: 0.7rem 1.25rem; cursor: pointer;
    transition: background 0.15s; color: rgba(255,255,255,0.7);
    font-size: 14px; font-family: 'Georgia', serif;
  }
  .si-quick-link:hover { background: rgba(255,255,255,0.05); color: white; }
  .si-empty { padding: 2.5rem 1.25rem; text-align: center; }
  .si-empty-icon { font-size: 36px; margin-bottom: 8px; }
  .si-empty-text { font-family: 'Georgia', serif; font-size: 15px; color: rgba(255,255,255,0.5); }
  .si-empty-sub { font-size: 12px; color: rgba(255,255,255,0.3); margin-top: 4px; }
  .si-footer {
    padding: 0.6rem 1.25rem; border-top: 1px solid rgba(255,255,255,0.06);
    font-size: 11px; color: rgba(255,255,255,0.25); letter-spacing: 0.3px;
    flex-shrink: 0; display: flex; justify-content: space-between; align-items: center;
  }
`;

const quickLinks = [
  { label: 'Menu', icon: <MenuBookOutlinedIcon style={{ fontSize: 20, color: 'inherit' }} />, path: '/menu' },
  { label: 'Rewards', icon: <StarBorderOutlinedIcon style={{ fontSize: 20, color: 'inherit' }} />, path: '/rewards' },
  { label: 'Gift Cards', icon: <CardGiftcardOutlinedIcon style={{ fontSize: 20, color: 'inherit' }} />, path: '/gift-cards' },
];

const popularSearches = ['Latte', 'Cold Brew', 'Macchiato', 'Matcha', 'Chai', 'Nitro'];

const categoryKeywords = {
  'Hot Coffee': ['hot', 'espresso', 'latte', 'macchiato', 'cappuccino', 'mocha', 'americano', 'pumpkin', 'seasonal'],
  'Cold Coffee': ['cold', 'iced', 'ice', 'brew', 'nitro', 'frozen', 'chilled'],
  'Tea': ['tea', 'matcha', 'chai', 'green', 'herbal'],
  'Refreshers': ['refresher', 'dragon', 'pink', 'strawberry', 'mango', 'lemonade', 'acai'],
};

const getEmoji = (category) => {
  const map = {
    'Hot Coffee': <LocalCafeOutlinedIcon style={{ fontSize: 20, color: 'inherit' }} />,
    'Cold Coffee': <AcUnitOutlinedIcon style={{ fontSize: 20, color: 'inherit' }} />,
    'Tea': <EmojiFoodBeverageOutlinedIcon style={{ fontSize: 20, color: 'inherit' }} />,
    'Refreshers': <LocalBarOutlinedIcon style={{ fontSize: 20, color: 'inherit' }} />,
  };
  return map[category] || <CoffeeIcon style={{ fontSize: 20, color: 'inherit' }} />;
};

function highlightMatch(text, query) {
  if (!query) return text;
  const idx = text.toLowerCase().indexOf(query.toLowerCase());
  if (idx === -1) return text;
  return (
    <>
      {text.slice(0, idx)}
      <mark>{text.slice(idx, idx + query.length)}</mark>
      {text.slice(idx + query.length)}
    </>
  );
}

export default function SearchOverlay({ onClose, navigate }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', handleKey);
    setTimeout(() => inputRef.current?.focus(), 50);
    return () => document.removeEventListener('keydown', handleKey);
  }, [onClose]);

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) onClose();
  };

  const filteredProducts = useMemo(() => {
    if (!query.trim()) return [];
    const q = query.toLowerCase().trim();
    const qWords = q.split(/\s+/);

    return PRODUCTS.filter((p) => {
      const name = p.name.toLowerCase();
      const cat = p.category.toLowerCase();
      const desc = (p.description || '').toLowerCase();

      // Direct substring match on name (highest priority)
      if (name.includes(q)) return true;

      // All query words match somewhere
      const allWordsMatch = qWords.every(w =>
        name.includes(w) || cat.includes(w) || desc.includes(w)
      );
      if (allWordsMatch) return true;

      // Category keyword match
      const keywords = categoryKeywords[p.category] || [];
      if (keywords.some(kw => kw.includes(q) || q.includes(kw))) return true;

      return false;
    }).slice(0, 10);
  }, [query]);

  const handleProductClick = (product) => {
    onClose();
    navigate(`/menu?search=${encodeURIComponent(product.name)}`);
  };

  const handleViewAll = () => {
    onClose();
    if (query.trim()) {
      navigate(`/menu?search=${encodeURIComponent(query.trim())}`);
    } else {
      navigate('/menu');
    }
  };

  const handleQuickLink = (path) => {
    onClose();
    navigate(path);
  };

  return (
    <>
      <style>{css}</style>
      <div className="search-overlay" onClick={handleBackdropClick}>
        <div className="search-backdrop" />
        <div className="search-panel">
          <div className="si-wrap">
            <div className="si-icon-left"><Icon name="search" /></div>
            <input
              ref={inputRef}
              className="si-input"
              type="text"
              placeholder="Search drinks, food, categories..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
            {query && (
              <button className="si-clear" onClick={() => { setQuery(''); inputRef.current?.focus(); }}>
                <Icon name="x" />
              </button>
            )}
          </div>

          <div className="si-body">
            {!query.trim() ? (
              <>
                <div className="si-section-label">Quick Links</div>
                {quickLinks.map((link) => (
                  <div key={link.label} className="si-quick-link" onClick={() => handleQuickLink(link.path)}>
                    <span style={{ fontSize: 18 }}>{link.icon}</span>
                    {link.label}
                  </div>
                ))}
                <div className="si-section-label" style={{ paddingTop: '1rem' }}>Popular Searches</div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', padding: '0 1.25rem 1rem' }}>
                  {popularSearches.map((term) => (
                    <button
                      key={term}
                      onClick={() => { setQuery(term); inputRef.current?.focus(); }}
                      style={{
                        background: 'rgba(201,151,91,0.1)', border: '1px solid rgba(201,151,91,0.2)',
                        borderRadius: 50, padding: '6px 14px', color: '#CBA258', fontSize: 12.5,
                        fontWeight: 600, cursor: 'pointer', fontFamily: "'Georgia', serif",
                        transition: 'all 0.15s',
                      }}
                      onMouseEnter={(e) => e.target.style.background = 'rgba(201,151,91,0.2)'}
                      onMouseLeave={(e) => e.target.style.background = 'rgba(201,151,91,0.1)'}
                    >
                      {term}
                    </button>
                  ))}
                </div>
                <div className="si-section-label" style={{ paddingTop: '0.5rem' }}>Browse Categories</div>
                {['Hot Coffee', 'Cold Coffee', 'Tea', 'Refreshers'].map((cat) => (
                  <div key={cat} className="si-quick-link" onClick={() => { setQuery(cat); inputRef.current?.focus(); }}>
                    <span style={{ fontSize: 18 }}>{getEmoji(cat)}</span>
                    {cat}
                    <span style={{ marginLeft: 'auto', fontSize: 11, color: 'rgba(255,255,255,0.25)' }}>
                      {PRODUCTS.filter(p => p.category === cat).length} items
                    </span>
                  </div>
                ))}
              </>
            ) : filteredProducts.length > 0 ? (
              <>
                <div className="si-section-label">
                  {filteredProducts.length} result{filteredProducts.length !== 1 ? 's' : ''} for "{query}"
                </div>
                {filteredProducts.map((product) => (
                  <div key={product.id} className="si-item" onClick={() => handleProductClick(product)}>
                    {product.image ? (
                      <img className="si-item-img" src={product.image} alt={product.name} />
                    ) : (
                      <div className="si-item-icon">{getEmoji(product.category)}</div>
                    )}
                    <div className="si-item-info">
                      <div className="si-item-name">{highlightMatch(product.name, query)}</div>
                      <div className="si-item-sub">{product.category}</div>
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                      <div className="si-item-price">${product.price?.toFixed(2)}</div>
                      {product.badge && <span className="si-item-badge">{product.badge}</span>}
                    </div>
                  </div>
                ))}
                <div className="si-quick-link" onClick={handleViewAll}>
                   <ArrowForwardIcon style={{ fontSize: 16, color: 'inherit', marginRight: 4 }} />
                   View all results in Menu
                </div>
              </>
            ) : (
              <div className="si-empty">
                <CoffeeIcon style={{ fontSize: 36, color: 'rgba(255,255,255,0.3)' }} />
                <div className="si-empty-text">No results for "{query}"</div>
                <div className="si-empty-sub">Try a different search or browse the menu</div>
                <button
                  onClick={handleViewAll}
                  style={{
                    marginTop: '1.25rem', background: '#CBA258', color: 'white', border: 'none',
                    borderRadius: 50, padding: '10px 24px', fontFamily: "'Georgia', serif",
                    fontWeight: 700, fontSize: 13, cursor: 'pointer',
                  }}
                >
                  Browse Full Menu
                </button>
              </div>
            )}
          </div>

          <div className="si-footer">
            <span>Press <kbd style={{ background: 'rgba(255,255,255,0.1)', borderRadius: 3, padding: '1px 5px', fontSize: 10, fontFamily: 'monospace' }}>ESC</kbd> to close</span>
            <span>{PRODUCTS.length} products available</span>
          </div>
        </div>
      </div>
    </>
  );
}

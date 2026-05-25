import { useState } from 'react';
import Navbar      from '../components/Navbar';
import Footer      from '../components/Footer';
import CartDrawer  from '../components/CartDrawer';
import ProductImg  from '../components/ProductImg';
import { useApp }  from '../context/AppContext';
import './Dashboard.css';

const CATEGORIES = ['All','Skincare','Makeup','Fragrance','Haircare','Body Care','Nails'];
const SORTS      = ['Featured','Price: Low to High','Price: High to Low','Top Rated','Most Reviewed'];

const BADGE_STYLE = {
  Bestseller: { bg: '#FFF3CD', color: '#C9A84C' },
  New:        { bg: '#D4F5E8', color: '#2E8B57' },
  Luxury:     { bg: '#F0E8FF', color: '#9040C0' },
  Premium:    { bg: '#FFE8F0', color: '#C44569' },
};

function Stars({ rating }) {
  return (
    <div className="db-stars">
      {[1,2,3,4,5].map(i => (
        <span key={i} className={i <= Math.round(rating) ? 'db-star db-star--on' : 'db-star'}>★</span>
      ))}
      <span className="db-rating-num">{rating}</span>
    </div>
  );
}

export default function Dashboard() {
  const { products: PRODUCTS } = useApp();
  const [activecat, setActivecat] = useState('All');
  const [sort,      setSort]      = useState('Featured');
  const [search,    setSearch]    = useState('');
  const [cartItems, setCartItems] = useState([]);
  const [cartOpen,  setCartOpen]  = useState(false);
  const [wishlist,  setWishlist]  = useState([]);
  const [added,     setAdded]     = useState(null);

  /* ── Cart ── */
  const addToCart = (product) => {
    setCartItems(prev => {
      const hit = prev.find(i => i.product.id === product.id);
      return hit
        ? prev.map(i => i.product.id === product.id ? { ...i, qty: i.qty + 1 } : i)
        : [...prev, { product, qty: 1 }];
    });
    setAdded(product.id);
    setTimeout(() => setAdded(null), 1600);
  };

  const updateQty = (id, delta) =>
    setCartItems(prev =>
      prev.map(i => i.product.id === id ? { ...i, qty: i.qty + delta } : i).filter(i => i.qty > 0)
    );

  const removeFromCart = (id) => setCartItems(prev => prev.filter(i => i.product.id !== id));
  const clearCart      = ()   => setCartItems([]);
  const totalQty       = cartItems.reduce((s, i) => s + i.qty, 0);

  /* ── Wishlist ── */
  const toggleWish = (id) =>
    setWishlist(w => w.includes(id) ? w.filter(x => x !== id) : [...w, id]);

  /* ── Filter + sort ── */
  let products = PRODUCTS.filter(p => {
    const matchCat    = activecat === 'All' || p.category === activecat;
    const matchSearch = [p.name, p.category, p.desc].join(' ').toLowerCase()
                          .includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  if      (sort === 'Price: Low to High') products = [...products].sort((a,b) => a.price - b.price);
  else if (sort === 'Price: High to Low') products = [...products].sort((a,b) => b.price - a.price);
  else if (sort === 'Top Rated')          products = [...products].sort((a,b) => b.rating - a.rating);
  else if (sort === 'Most Reviewed')      products = [...products].sort((a,b) => b.reviews - a.reviews);

  return (
    <div className="dashboard">
      <Navbar isLoggedIn cartCount={totalQty} onCartOpen={() => setCartOpen(true)} />

      {cartOpen && (
        <CartDrawer
          items={cartItems}
          onClose={() => setCartOpen(false)}
          onUpdateQty={updateQty}
          onRemove={removeFromCart}
          onClearCart={clearCart}
        />
      )}

      {/* ── HERO ── */}
      <div className="db-hero">
        <div className="db-hero__inner">
          <span className="section-tag">Our Collection</span>
          <h1 className="db-hero__title">Discover Your <em>Perfect Glow</em></h1>
          <p>{PRODUCTS.length} premium products curated for you</p>
        </div>
      </div>

      {/* ── TOOLBAR ── */}
      <div className="db-toolbar">
        <div className="db-search">
          <span className="db-search__icon">🔍</span>
          <input
            type="text"
            placeholder="Search by name, category or keyword..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="db-sort">
          <label>Sort by:</label>
          <select value={sort} onChange={e => setSort(e.target.value)}>
            {SORTS.map(s => <option key={s}>{s}</option>)}
          </select>
        </div>
      </div>

      {/* ── CATEGORY TABS ── */}
      <div className="db-cats">
        {CATEGORIES.map(cat => (
          <button
            key={cat}
            className={`db-cat-btn ${activecat === cat ? 'db-cat-btn--active' : ''}`}
            onClick={() => setActivecat(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="db-results-info">
        <p>
          Showing <strong>{products.length}</strong> result{products.length !== 1 ? 's' : ''}
          {activecat !== 'All' && <> in <strong>{activecat}</strong></>}
          {search && <> for "<strong>{search}</strong>"</>}
        </p>
      </div>

      {/* ── GRID ── */}
      {products.length === 0 ? (
        <div className="db-empty">
          <span>🌸</span>
          <h3>No products found</h3>
          <p>Try a different category or search term.</p>
          <button className="btn-outline" onClick={() => { setActivecat('All'); setSearch(''); }}>
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="db-grid">
          {products.map(p => {
            const inCart = cartItems.find(i => i.product.id === p.id);
            return (
              <div className="product-card" key={p.id}>
                <div className="product-card__img-wrap">
                  <ProductImg
                    src={p.image}
                    altSrc={p.imageAlt}
                    alt={p.name}
                    grad={p.grad}
                    icon={p.icon}
                    className="product-card__photo"
                  />

                  {/* overlays */}
                  {p.badge && (
                    <span
                      className="product-card__badge"
                      style={{ background: BADGE_STYLE[p.badge]?.bg, color: BADGE_STYLE[p.badge]?.color }}
                    >
                      {p.badge}
                    </span>
                  )}
                  <button
                    className={`product-card__wish ${wishlist.includes(p.id) ? 'product-card__wish--active' : ''}`}
                    onClick={() => toggleWish(p.id)}
                    aria-label={wishlist.includes(p.id) ? 'Remove from wishlist' : 'Add to wishlist'}
                  >
                    {wishlist.includes(p.id) ? '♥' : '♡'}
                  </button>
                </div>

                <div className="product-card__body">
                  <span className="product-card__cat">{p.category}</span>
                  <h3 className="product-card__name">{p.name}</h3>
                  <p className="product-card__desc">{p.desc}</p>
                  <Stars rating={p.rating} />
                  <span className="product-card__reviews">{p.reviews.toLocaleString()} reviews</span>

                  <div className="product-card__footer">
                    <span className="product-card__price">${p.price.toFixed(2)}</span>
                    {p.stock === 0 ? (
                      <span className="product-card__oos">Out of Stock</span>
                    ) : inCart ? (
                      <div className="product-card__in-cart">
                        <button onClick={() => updateQty(p.id, -1)} aria-label="Decrease">−</button>
                        <span>{inCart.qty}</span>
                        <button onClick={() => updateQty(p.id, +1)} aria-label="Increase">+</button>
                      </div>
                    ) : (
                      <button
                        className={`product-card__add ${added === p.id ? 'product-card__add--done' : ''}`}
                        onClick={() => addToCart(p)}
                      >
                        {added === p.id ? '✓ Added!' : '+ Add to Cart'}
                      </button>
                    )}
                  </div>
                  {p.stock > 0 && p.stock <= 5 && (
                    <p className="product-card__low-stock">⚠ Only {p.stock} left!</p>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* ── FLOATING CART TOAST ── */}
      {totalQty > 0 && !cartOpen && (
        <div className="db-cart-toast" onClick={() => setCartOpen(true)} role="button" tabIndex={0}>
          <span>🛒</span>
          <span><strong>{totalQty}</strong> item{totalQty !== 1 ? 's' : ''} in your cart</span>
          <span className="db-cart-toast__action">View Cart →</span>
        </div>
      )}

      <Footer />
    </div>
  );
}

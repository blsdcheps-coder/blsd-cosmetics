import { Link } from 'react-router-dom';
import Navbar      from '../components/Navbar';
import Footer      from '../components/Footer';
import ProductImg  from '../components/ProductImg';
import { useApp }  from '../context/AppContext';
import './Welcome.css';

const categories = [
  { icon: '🌹', name: 'Skincare',   desc: 'Glow serums, moisturizers & more', color: '#FFD6E4' },
  { icon: '💄', name: 'Makeup',     desc: 'Bold lips, flawless base & eyes',  color: '#EDD6F5' },
  { icon: '🌸', name: 'Fragrance',  desc: 'Luxurious & long-lasting scents',  color: '#D6EBF5' },
  { icon: '✨', name: 'Haircare',   desc: 'Masks, oils & styling essentials', color: '#F5EDD6' },
];

const features = [
  { icon: '🌿', title: 'Clean Ingredients', desc: 'Free from harsh chemicals — only nature-backed, skin-safe formulas.' },
  { icon: '💎', title: 'Premium Quality',   desc: 'Dermatologist-tested, luxury-grade beauty that genuinely performs.' },
  { icon: '🚚', title: 'Free Shipping',     desc: 'Complimentary delivery on every order above $50 — always.' },
  { icon: '🌟', title: 'Expert Support',    desc: 'Our beauty consultants are here 24/7 to craft your perfect routine.' },
];

const testimonials = [
  { name: 'Amara B.',  role: 'Skincare Enthusiast', avatar: 'A', text: '"The Rose Glow Serum transformed my skin in just two weeks. I get compliments every single day — it\'s my holy grail."' },
  { name: 'Sofia L.',  role: 'Beauty Blogger',      avatar: 'S', text: '"Blsd Cosmetics is the only brand that genuinely delivers. Clean, effective, and the packaging is absolutely stunning."' },
  { name: 'Priya M.',  role: 'Makeup Artist',       avatar: 'P', text: '"I recommend Blsd to every client. The makeup range lasts all day, the pigmentation is unreal — truly professional-grade."' },
];

function StarRating({ rating }) {
  return (
    <div className="star-rating">
      {[1,2,3,4,5].map(i => (
        <span key={i} className={i <= Math.round(rating) ? 'star star--filled' : 'star'}>★</span>
      ))}
      <span className="rating-num">{rating}</span>
    </div>
  );
}

export default function Welcome() {
  const { products } = useApp();
  const bestsellers = products.filter(p => p.badge === 'Bestseller').slice(0, 3);

  return (
    <div className="welcome">
      <Navbar />

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero__bg-circles">
          <div className="hero__circle hero__circle--1" />
          <div className="hero__circle hero__circle--2" />
          <div className="hero__circle hero__circle--3" />
        </div>
        <div className="hero__content">
          <span className="hero__eyebrow">✿ Welcome to Blsd Cosmetics</span>
          <h1 className="hero__title">Unveil Your <em>Radiance</em>,<br />Own Your Beauty</h1>
          <p className="hero__desc">
            Discover a world where luxury meets nature. Our curated collection of premium cosmetics
            is designed to celebrate every shade of beauty — effortlessly.
          </p>
          <div className="hero__cta">
            <Link to="/signup"    className="btn-primary">Get Started Free</Link>
            <Link to="/dashboard" className="btn-outline">Explore Products</Link>
          </div>
          <div className="hero__trust">
            <span>⭐ 4.9 / 5 Rating</span>
            <span>•</span>
            <span>50K+ Happy Customers</span>
            <span>•</span>
            <span>Free Returns</span>
          </div>
        </div>
        <div className="hero__visual">
          <div className="hero__orb hero__orb--main">
            <div className="hero__orb-inner">
              <span className="hero__orb-emoji">✿</span>
              <p className="hero__orb-brand">Blsd</p>
            </div>
          </div>
          <div className="hero__orb hero__orb--sm hero__orb--a"><span>🌹</span></div>
          <div className="hero__orb hero__orb--sm hero__orb--b"><span>💄</span></div>
          <div className="hero__orb hero__orb--sm hero__orb--c"><span>✨</span></div>
          <div className="hero__badge hero__badge--1">🌿 Clean Beauty</div>
          <div className="hero__badge hero__badge--2">💎 Premium Grade</div>
        </div>
      </section>

      {/* ── STATS ── */}
      <div className="stats">
        {[['500+','Products'],['50K+','Customers'],['30+','Luxury Brands'],['4.9★','Avg Rating']].map(([val,label]) => (
          <div className="stats__item" key={label}>
            <strong>{val}</strong><span>{label}</span>
          </div>
        ))}
      </div>

      {/* ── CATEGORIES ── */}
      <section className="categories" id="about">
        <div className="categories__header">
          <span className="section-tag">Shop by Category</span>
          <h2 className="section-title">Everything You Need<br />for Your Beauty Ritual</h2>
          <p className="section-subtitle">From morning glow to evening glam — we have every step of your routine covered.</p>
        </div>
        <div className="categories__grid">
          {categories.map(cat => (
            <Link to="/dashboard" key={cat.name} className="cat-card" style={{ '--cat-color': cat.color }}>
              <div className="cat-card__icon">{cat.icon}</div>
              <h3>{cat.name}</h3>
              <p>{cat.desc}</p>
              <span className="cat-card__arrow">→</span>
            </Link>
          ))}
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className="features">
        <div className="features__header">
          <span className="section-tag">Why Choose Us</span>
          <h2 className="section-title">Beauty You Can Trust</h2>
        </div>
        <div className="features__grid">
          {features.map(f => (
            <div className="feature-card" key={f.title}>
              <div className="feature-card__icon">{f.icon}</div>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── BESTSELLERS ── */}
      <section className="bestsellers">
        <div className="bestsellers__header">
          <span className="section-tag">Our Bestsellers</span>
          <h2 className="section-title">Loved by Thousands</h2>
          <p className="section-subtitle">Handpicked favourites that never disappoint — your skin will thank you.</p>
        </div>
        <div className="bestsellers__grid">
          {bestsellers.map(p => (
            <div className="product-preview" key={p.id}>
              <div className="product-preview__img-wrap">
                <ProductImg
                  src={p.image}
                  altSrc={p.imageAlt}
                  alt={p.name}
                  grad={p.grad}
                  icon={p.icon}
                  className="product-preview__photo"
                />
              </div>
              <div className="product-preview__body">
                <span className="product-preview__cat">{p.category}</span>
                <h3>{p.name}</h3>
                <p className="product-preview__desc">{p.desc}</p>
                <StarRating rating={p.rating} />
                <span className="product-preview__reviews">{p.reviews.toLocaleString()} reviews</span>
                <div className="product-preview__footer">
                  <strong>${p.price.toFixed(2)}</strong>
                  <Link to="/dashboard" className="btn-primary btn-sm">Shop Now</Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="bestsellers__cta">
          <Link to="/dashboard" className="btn-outline">View All Products →</Link>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="testimonials">
        <div className="testimonials__header">
          <span className="section-tag">Real Stories</span>
          <h2 className="section-title">What Our Community Says</h2>
        </div>
        <div className="testimonials__grid">
          {testimonials.map(t => (
            <div className="testi-card" key={t.name}>
              <div className="testi-card__stars">★★★★★</div>
              <p className="testi-card__text">{t.text}</p>
              <div className="testi-card__author">
                <div className="testi-card__avatar">{t.avatar}</div>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ── NEWSLETTER ── */}
      <section className="newsletter">
        <div className="newsletter__box">
          <span className="newsletter__icon">💌</span>
          <h2>Join the Blsd Family</h2>
          <p>Get exclusive early-access deals, beauty tips, and members-only offers delivered to your inbox.</p>
          <form className="newsletter__form" onSubmit={e => e.preventDefault()}>
            <input type="email" placeholder="Enter your email address" />
            <button type="submit" className="btn-primary">Subscribe</button>
          </form>
          <span className="newsletter__note">No spam, ever. Unsubscribe anytime.</span>
        </div>
      </section>

      <Footer />
    </div>
  );
}

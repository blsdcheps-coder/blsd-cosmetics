import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Navbar.css';

export default function Navbar({ cartCount = 0, isLoggedIn = false, onCartOpen }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  const isDashboard = location.pathname === '/dashboard';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}>
      <div className="navbar__inner">
        <Link to={isLoggedIn ? '/dashboard' : '/'} className="navbar__logo">
          <span className="navbar__logo-icon">✿</span>
          <span className="navbar__logo-text">Blsd <em>Cosmetics</em></span>
        </Link>

        <ul className={`navbar__links ${menuOpen ? 'navbar__links--open' : ''}`}>
          {isLoggedIn ? (
            <>
              <li><Link to="/dashboard" className="active" onClick={() => setMenuOpen(false)}>Shop</Link></li>
              <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
              <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
            </>
          ) : (
            <>
              <li><Link to="/" className={location.pathname === '/' ? 'active' : ''} onClick={() => setMenuOpen(false)}>Home</Link></li>
              <li><Link to="/dashboard" className={isDashboard ? 'active' : ''} onClick={() => setMenuOpen(false)}>Shop</Link></li>
              <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
              <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
            </>
          )}
        </ul>

        <div className="navbar__actions">
          {isLoggedIn ? (
            <>
              <button className="navbar__cart" onClick={onCartOpen} aria-label="Open cart">
                <span className="navbar__cart-icon">🛒</span>
                {cartCount > 0 && <span className="navbar__cart-badge">{cartCount}</span>}
              </button>
              <div className="navbar__user">
                <div className="navbar__user-avatar">S</div>
                <span className="navbar__user-name">Sofia M.</span>
              </div>
              <Link to="/" className="btn-outline navbar__logout">Logout</Link>
            </>
          ) : (
            <>
              <Link to="/login"  className="btn-outline navbar__btn-login">Login</Link>
              <Link to="/signup" className="btn-primary navbar__btn-signup">Sign Up</Link>
            </>
          )}
          <button className="navbar__burger" onClick={() => setMenuOpen(o => !o)} aria-label="Toggle menu">
            <span /><span /><span />
          </button>
        </div>
      </div>
    </nav>
  );
}

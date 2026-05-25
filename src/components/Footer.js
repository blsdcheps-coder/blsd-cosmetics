import { Link } from 'react-router-dom';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="footer__top">
        <div className="footer__brand">
          <div className="footer__logo">✿ Blsd <em>Cosmetics</em></div>
          <p>Crafted for every woman who believes beauty is a form of self-love. Premium formulas, clean ingredients, radiant results.</p>
          <div className="footer__socials">
            <a href="#s" className="footer__social">📘</a>
            <a href="#s" className="footer__social">📸</a>
            <a href="#s" className="footer__social">🐦</a>
            <a href="#s" className="footer__social">▶️</a>
          </div>
        </div>

        <div className="footer__col">
          <h4>Shop</h4>
          <ul>
            <li><Link to="/dashboard">All Products</Link></li>
            <li><a href="#s">Skincare</a></li>
            <li><a href="#s">Makeup</a></li>
            <li><a href="#s">Fragrance</a></li>
            <li><a href="#s">Haircare</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Company</h4>
          <ul>
            <li><a href="#about">About Us</a></li>
            <li><a href="#s">Our Story</a></li>
            <li><a href="#s">Sustainability</a></li>
            <li><a href="#s">Press</a></li>
            <li><a href="#s">Careers</a></li>
          </ul>
        </div>

        <div className="footer__col">
          <h4>Support</h4>
          <ul>
            <li><a href="#s">FAQ</a></li>
            <li><a href="#s">Shipping & Returns</a></li>
            <li><a href="#contact">Contact Us</a></li>
            <li><a href="#s">Track Order</a></li>
            <li><a href="#s">Privacy Policy</a></li>
          </ul>
        </div>
      </div>

      <div className="footer__bottom">
        <p>© 2024 Blsd Cosmetics. All rights reserved. Made with 💕</p>
      </div>
    </footer>
  );
}

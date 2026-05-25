import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import './AuthPages.css';

const ADMIN_EMAIL = 'admin@blsd.com';
const ADMIN_PASS  = 'adminblsd';

export default function Login() {
  const navigate = useNavigate();
  const { setUser } = useApp();
  const [form,  setForm]  = useState({ email: '', password: '' });
  const [show,  setShow]  = useState(false);
  const [error, setError] = useState('');

  const handle = e => { setError(''); setForm(f => ({ ...f, [e.target.name]: e.target.value })); };

  const submit = e => {
    e.preventDefault();
    if (form.email === ADMIN_EMAIL && form.password === ADMIN_PASS) {
      setUser({ name: 'Admin', email: ADMIN_EMAIL, isAdmin: true });
      navigate('/admin');
    } else if (form.email && form.password) {
      setUser({ name: 'Sofia M.', email: form.email, isAdmin: false });
      navigate('/dashboard');
    } else {
      setError('Please enter your email and password.');
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-page__visual">
        <div className="auth-visual__circles">
          <div className="avc avc--1" /><div className="avc avc--2" /><div className="avc avc--3" />
        </div>
        <div className="auth-visual__content">
          <div className="auth-visual__logo">✿ Blsd <em>Cosmetics</em></div>
          <h2>"Beauty begins the moment you decide to be yourself."</h2>
          <p className="auth-visual__attr">— Coco Chanel</p>
          <div className="auth-visual__badges">
            <span>🌿 Clean Beauty</span>
            <span>💎 Premium Quality</span>
            <span>🌸 50K+ Members</span>
          </div>
        </div>
      </div>

      <div className="auth-page__form-side">
        <div className="auth-form-wrapper">
          <Link to="/" className="auth-back">← Back to Home</Link>
          <div className="auth-form__header">
            <span className="section-tag">Welcome back</span>
            <h1 className="auth-form__title">Sign In to<br /><em>Your Account</em></h1>
            <p>Don't have an account? <Link to="/signup">Create one free →</Link></p>
          </div>

          <form className="auth-form" onSubmit={submit}>
            <div className="auth-field">
              <label>Email Address</label>
              <div className="auth-field__input-wrap">
                <span className="auth-field__icon">📧</span>
                <input type="email" name="email" value={form.email} onChange={handle} placeholder="hello@yourname.com" required />
              </div>
            </div>

            <div className="auth-field">
              <label>Password<a href="#fp" className="auth-field__forgot">Forgot password?</a></label>
              <div className="auth-field__input-wrap">
                <span className="auth-field__icon">🔒</span>
                <input type={show ? 'text' : 'password'} name="password" value={form.password} onChange={handle} placeholder="Enter your password" required />
                <button type="button" className="auth-field__toggle" onClick={() => setShow(s => !s)}>{show ? '🙈' : '👁️'}</button>
              </div>
            </div>

            {error && <p className="auth-field__error">{error}</p>}

            <label className="auth-remember">
              <input type="checkbox" /> Remember me for 30 days
            </label>

            <button type="submit" className="btn-primary auth-submit">Sign In to My Account</button>

            <div className="auth-divider"><span>or continue with</span></div>
            <div className="auth-socials">
              <button type="button" className="auth-social-btn"><span>G</span> Google</button>
              <button type="button" className="auth-social-btn"><span>f</span> Facebook</button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

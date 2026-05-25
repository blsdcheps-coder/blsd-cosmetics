import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './AuthPages.css';

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '', terms: false });
  const [show, setShow] = useState({ pw: false, cp: false });

  const handle = e => {
    const val = e.target.type === 'checkbox' ? e.target.checked : e.target.value;
    setForm(f => ({ ...f, [e.target.name]: val }));
  };

  const strength = pw => {
    if (!pw) return 0;
    let s = 0;
    if (pw.length >= 8) s++;
    if (/[A-Z]/.test(pw)) s++;
    if (/[0-9]/.test(pw)) s++;
    if (/[^A-Za-z0-9]/.test(pw)) s++;
    return s;
  };

  const strengthLabel = ['', 'Weak', 'Fair', 'Good', 'Strong'];
  const strengthClass = ['', 'weak', 'fair', 'good', 'strong'];
  const pwStrength = strength(form.password);

  const submit = e => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className="auth-page auth-page--signup">
      <div className="auth-page__visual">
        <div className="auth-visual__circles">
          <div className="avc avc--1" />
          <div className="avc avc--2" />
          <div className="avc avc--3" />
        </div>
        <div className="auth-visual__content">
          <div className="auth-visual__logo">✿ Blsd <em>Cosmetics</em></div>
          <h2>Join thousands of women who glow differently.</h2>
          <p className="auth-visual__attr">Start your beauty journey today</p>
          <ul className="auth-visual__perks">
            <li>✓ Free welcome gift on first order</li>
            <li>✓ Early access to new launches</li>
            <li>✓ Personalized beauty recommendations</li>
            <li>✓ Exclusive member-only discounts</li>
          </ul>
        </div>
      </div>

      <div className="auth-page__form-side">
        <div className="auth-form-wrapper">
          <Link to="/" className="auth-back">← Back to Home</Link>
          <div className="auth-form__header">
            <span className="section-tag">Create your account</span>
            <h1 className="auth-form__title">Join the<br /><em>Blsd Family</em></h1>
            <p>Already a member? <Link to="/login">Sign in →</Link></p>
          </div>

          <form className="auth-form" onSubmit={submit}>
            <div className="auth-form__row">
              <div className="auth-field">
                <label>Full Name</label>
                <div className="auth-field__input-wrap">
                  <span className="auth-field__icon">👤</span>
                  <input type="text" name="name" value={form.name} onChange={handle} placeholder="Your full name" required />
                </div>
              </div>
              <div className="auth-field">
                <label>Email Address</label>
                <div className="auth-field__input-wrap">
                  <span className="auth-field__icon">📧</span>
                  <input type="email" name="email" value={form.email} onChange={handle} placeholder="hello@you.com" required />
                </div>
              </div>
            </div>

            <div className="auth-field">
              <label>Password</label>
              <div className="auth-field__input-wrap">
                <span className="auth-field__icon">🔒</span>
                <input
                  type={show.pw ? 'text' : 'password'}
                  name="password"
                  value={form.password}
                  onChange={handle}
                  placeholder="Create a strong password"
                  required
                />
                <button type="button" className="auth-field__toggle" onClick={() => setShow(s => ({ ...s, pw: !s.pw }))}>
                  {show.pw ? '🙈' : '👁️'}
                </button>
              </div>
              {form.password && (
                <div className="pw-strength">
                  <div className="pw-strength__bars">
                    {[1,2,3,4].map(i => (
                      <div key={i} className={`pw-strength__bar ${i <= pwStrength ? strengthClass[pwStrength] : ''}`} />
                    ))}
                  </div>
                  <span className={`pw-strength__label pw-strength__label--${strengthClass[pwStrength]}`}>
                    {strengthLabel[pwStrength]}
                  </span>
                </div>
              )}
            </div>

            <div className="auth-field">
              <label>Confirm Password</label>
              <div className="auth-field__input-wrap">
                <span className="auth-field__icon">🔑</span>
                <input
                  type={show.cp ? 'text' : 'password'}
                  name="confirm"
                  value={form.confirm}
                  onChange={handle}
                  placeholder="Repeat your password"
                  required
                />
                <button type="button" className="auth-field__toggle" onClick={() => setShow(s => ({ ...s, cp: !s.cp }))}>
                  {show.cp ? '🙈' : '👁️'}
                </button>
              </div>
              {form.confirm && form.password !== form.confirm && (
                <p className="auth-field__error">Passwords do not match</p>
              )}
            </div>

            <label className="auth-remember">
              <input type="checkbox" name="terms" checked={form.terms} onChange={handle} required />
              I agree to the <a href="#t">Terms of Service</a> and <a href="#p">Privacy Policy</a>
            </label>

            <button type="submit" className="btn-primary auth-submit">Create My Free Account</button>

            <div className="auth-divider"><span>or sign up with</span></div>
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

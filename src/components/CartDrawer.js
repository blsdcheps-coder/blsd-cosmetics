import { useState, useEffect, useRef } from 'react';
import ProductImg from './ProductImg';
import { useApp } from '../context/AppContext';
import './CartDrawer.css';

const TAX_RATE   = 0.08;
const FREE_SHIP  = 50;
const SHIP_COST  = 5.99;

function formatDate(offsetDays) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' });
}

function genOrderNum() {
  return 'BLS-' + Math.random().toString(36).slice(2, 8).toUpperCase();
}

export default function CartDrawer({ items, onClose, onUpdateQty, onRemove, onClearCart }) {
  const { placeOrder } = useApp();
  const [confirmed, setConfirmed] = useState(false);
  const [orderNum,  setOrderNum]  = useState(genOrderNum);
  const [orderDate] = useState(() => new Date().toLocaleDateString('en-US', { year:'numeric', month:'long', day:'numeric' }));
  const drawerRef   = useRef(null);

  const subtotal = items.reduce((s, { product, qty }) => s + product.price * qty, 0);
  const shipping  = subtotal >= FREE_SHIP ? 0 : SHIP_COST;
  const tax       = subtotal * TAX_RATE;
  const total     = subtotal + shipping + tax;
  const totalQty  = items.reduce((s, i) => s + i.qty, 0);

  /* trap focus inside drawer */
  useEffect(() => {
    const prev = document.activeElement;
    drawerRef.current?.focus();
    return () => prev?.focus();
  }, []);

  /* close on Escape */
  useEffect(() => {
    const onKey = e => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleOrder = () => {
    const newId = placeOrder(items);
    setOrderNum(newId);
    setConfirmed(true);
  };

  const handleContinue = () => {
    onClearCart();
    onClose();
  };

  return (
    <div className="cart-overlay" role="dialog" aria-modal="true">
      <div className="cart-backdrop" onClick={onClose} />

      <aside className="cart-drawer" ref={drawerRef} tabIndex={-1}>
        {confirmed ? (
          /* ── ORDER RECEIPT ── */
          <div className="receipt">
            <div className="receipt__header">
              <div className="receipt__check">✓</div>
              <h2>Order Confirmed!</h2>
              <p>Thank you for shopping with us</p>
            </div>

            <div className="receipt__paper">
              <div className="receipt__brand">✿ Blsd Cosmetics</div>

              <div className="receipt__meta">
                <div className="receipt__meta-row">
                  <span>Order</span>
                  <strong>{orderNum}</strong>
                </div>
                <div className="receipt__meta-row">
                  <span>Date</span>
                  <strong>{orderDate}</strong>
                </div>
                <div className="receipt__meta-row">
                  <span>Status</span>
                  <strong className="receipt__status">Processing</strong>
                </div>
              </div>

              <div className="receipt__divider receipt__divider--dash" />

              <p className="receipt__section-label">Items Ordered</p>
              <ul className="receipt__items">
                {items.map(({ product, qty }) => (
                  <li key={product.id} className="receipt__item">
                    <ProductImg
                      src={product.image}
                      altSrc={product.imageAlt}
                      alt={product.name}
                      grad={product.grad}
                      icon={product.icon}
                      className="receipt__item-thumb"
                    />
                    <span className="receipt__item-name">
                      {product.name}
                      <small>× {qty}</small>
                    </span>
                    <span className="receipt__item-price">
                      ${(product.price * qty).toFixed(2)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="receipt__divider receipt__divider--dash" />

              <div className="receipt__breakdown">
                <div className="receipt__row">
                  <span>Subtotal ({totalQty} item{totalQty !== 1 ? 's' : ''})</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                <div className="receipt__row">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? 'receipt__free' : ''}>{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                </div>
                <div className="receipt__row">
                  <span>Tax (8%)</span>
                  <span>${tax.toFixed(2)}</span>
                </div>
              </div>

              <div className="receipt__divider receipt__divider--solid" />

              <div className="receipt__total">
                <span>TOTAL</span>
                <strong>${total.toFixed(2)}</strong>
              </div>

              <div className="receipt__divider receipt__divider--dash" />

              <div className="receipt__delivery">
                <div className="receipt__delivery-row">
                  <span>📦</span>
                  <div>
                    <strong>Estimated Delivery</strong>
                    <p>{formatDate(3)} – {formatDate(5)}</p>
                  </div>
                </div>
                <div className="receipt__delivery-row">
                  <span>📧</span>
                  <div>
                    <strong>Confirmation Sent</strong>
                    <p>itskenedy5@gmail.com</p>
                  </div>
                </div>
              </div>

              <div className="receipt__divider receipt__divider--dash" />
              <p className="receipt__thankyou">We appreciate your trust in Blsd Cosmetics 💕</p>
            </div>

            <button className="btn-primary receipt__cta" onClick={handleContinue}>
              Continue Shopping
            </button>
          </div>
        ) : (
          /* ── CART VIEW ── */
          <>
            <div className="cart-drawer__header">
              <div className="cart-drawer__title">
                <span>🛒</span>
                <h2>Your Cart</h2>
                {totalQty > 0 && <span className="cart-drawer__count">{totalQty}</span>}
              </div>
              <button className="cart-drawer__close" onClick={onClose} aria-label="Close cart">✕</button>
            </div>

            {items.length === 0 ? (
              <div className="cart-empty">
                <span>🛍️</span>
                <h3>Your cart is empty</h3>
                <p>Add your favourite products to get started.</p>
                <button className="btn-outline" onClick={onClose}>Browse Products</button>
              </div>
            ) : (
              <>
                <ul className="cart-items">
                  {items.map(({ product, qty }) => (
                    <li key={product.id} className="cart-item">
                      <div className="cart-item__img">
                        <ProductImg
                          src={product.image}
                          altSrc={product.imageAlt}
                          alt={product.name}
                          grad={product.grad}
                          icon={product.icon}
                          className="cart-item__photo"
                        />
                      </div>
                      <div className="cart-item__info">
                        <span className="cart-item__cat">{product.category}</span>
                        <p className="cart-item__name">{product.name}</p>
                        <strong className="cart-item__price">${(product.price * qty).toFixed(2)}</strong>
                        {qty > 1 && <span className="cart-item__unit">(${product.price.toFixed(2)} each)</span>}
                      </div>
                      <div className="cart-item__controls">
                        <div className="cart-item__qty">
                          <button onClick={() => onUpdateQty(product.id, -1)} aria-label="Decrease">−</button>
                          <span>{qty}</span>
                          <button onClick={() => onUpdateQty(product.id, +1)} aria-label="Increase">+</button>
                        </div>
                        <button className="cart-item__remove" onClick={() => onRemove(product.id)} aria-label="Remove">🗑</button>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="cart-drawer__footer">
                  <div className="cart-summary">
                    <div className="cart-summary__row">
                      <span>Subtotal</span>
                      <span>${subtotal.toFixed(2)}</span>
                    </div>
                    <div className="cart-summary__row">
                      <span>Shipping</span>
                      <span className={shipping === 0 ? 'cart-summary__free' : ''}>
                        {shipping === 0 ? '✓ Free' : `$${shipping.toFixed(2)}`}
                      </span>
                    </div>
                    {shipping > 0 && (
                      <p className="cart-summary__ship-note">
                        Add ${(FREE_SHIP - subtotal).toFixed(2)} more for free shipping
                      </p>
                    )}
                    <div className="cart-summary__row">
                      <span>Tax (8%)</span>
                      <span>${tax.toFixed(2)}</span>
                    </div>
                    <div className="cart-summary__divider" />
                    <div className="cart-summary__total">
                      <span>Total</span>
                      <strong>${total.toFixed(2)}</strong>
                    </div>
                  </div>

                  <button className="btn-primary cart-drawer__order" onClick={handleOrder}>
                    Place Order · ${total.toFixed(2)}
                  </button>
                  <button className="cart-drawer__continue" onClick={onClose}>
                    ← Continue Shopping
                  </button>
                </div>
              </>
            )}
          </>
        )}
      </aside>
    </div>
  );
}

import { useState, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import ProductImg from '../components/ProductImg';
import './Admin.css';

/* ── Constants ── */
const CATEGORIES = ['Skincare','Makeup','Fragrance','Haircare','Body Care','Nails'];
const BADGES     = ['','Bestseller','New','Luxury','Premium'];
const STATUSES   = ['Processing','Shipped','Delivered','Cancelled'];
const STATUS_STYLE = {
  Delivered:  { bg:'#D4F5E8', color:'#1F6B45' },
  Shipped:    { bg:'#D6EBF5', color:'#1A4A6B' },
  Processing: { bg:'#FFF3CD', color:'#8B5E0A' },
  Cancelled:  { bg:'#FFE8E8', color:'#B03030' },
};
const CAT_GRAD = {
  Skincare:'linear-gradient(135deg,#FFB7C5,#E85D8A)',
  Makeup:'linear-gradient(135deg,#E8A0BF,#9C4BA0)',
  Fragrance:'linear-gradient(135deg,#B0D4F0,#7EB8D8)',
  Haircare:'linear-gradient(135deg,#FFD4A8,#FFA060)',
  'Body Care':'linear-gradient(135deg,#E8D4F5,#C090E0)',
  Nails:'linear-gradient(135deg,#F0C8E0,#D080A8)',
};
const CAT_ICON = { Skincare:'✨',Makeup:'💄',Fragrance:'🌸',Haircare:'💆',  'Body Care':'🫧',Nails:'💅' };

const EMPTY_FORM = { name:'', category:'Skincare', price:'', stock:'', desc:'', badge:'', icon:'', image:'' };

/* ── Small reusable pieces ── */
function StatusPill({ status }) {
  const s = STATUS_STYLE[status] || {};
  return <span className="adm-pill" style={{ background:s.bg, color:s.color }}>{status}</span>;
}

function StockBadge({ stock }) {
  if (stock === 0) return <span className="adm-stock adm-stock--out">Out of Stock</span>;
  if (stock <= 5)  return <span className="adm-stock adm-stock--low">⚠ {stock} left</span>;
  return <span className="adm-stock adm-stock--ok">{stock}</span>;
}

/* ── Receipt Modal ── */
function ReceiptModal({ order, onClose }) {
  const printRef = useRef();
  const print = () => window.print();
  return (
    <div className="adm-modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="adm-modal adm-receipt-modal">
        <button className="adm-modal__close" onClick={onClose}>✕</button>
        <div className="adm-receipt" ref={printRef} id="printable-receipt">
          <div className="adm-receipt__head">
            <div className="adm-receipt__brand">✿ Blsd Cosmetics</div>
            <div className="adm-receipt__sub">Official Order Receipt</div>
          </div>
          <div className="adm-receipt__divider adm-receipt__divider--dash" />
          <div className="adm-receipt__meta">
            <div><span>Order ID</span><strong>{order.id}</strong></div>
            <div><span>Date</span><strong>{new Date(order.date).toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'})}</strong></div>
            <div><span>Customer</span><strong>{order.customer.name}</strong></div>
            <div><span>Email</span><strong>{order.customer.email}</strong></div>
            <div><span>Status</span><StatusPill status={order.status} /></div>
          </div>
          <div className="adm-receipt__divider adm-receipt__divider--dash" />
          <table className="adm-receipt__table">
            <thead><tr><th>Item</th><th>Qty</th><th>Unit</th><th>Total</th></tr></thead>
            <tbody>
              {order.items.map((it, i) => (
                <tr key={i}>
                  <td>{it.name}</td>
                  <td className="adm-receipt__center">×{it.qty}</td>
                  <td className="adm-receipt__right">${it.price.toFixed(2)}</td>
                  <td className="adm-receipt__right">${(it.price * it.qty).toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="adm-receipt__divider adm-receipt__divider--dash" />
          <div className="adm-receipt__breakdown">
            <div><span>Subtotal</span><span>${order.subtotal.toFixed(2)}</span></div>
            <div><span>Shipping</span><span>{order.shipping === 0 ? 'FREE' : `$${order.shipping.toFixed(2)}`}</span></div>
            <div><span>Tax (8%)</span><span>${order.tax.toFixed(2)}</span></div>
          </div>
          <div className="adm-receipt__divider adm-receipt__divider--solid" />
          <div className="adm-receipt__total"><span>TOTAL</span><strong>${order.total.toFixed(2)}</strong></div>
          <div className="adm-receipt__divider adm-receipt__divider--dash" />
          <p className="adm-receipt__footer">Thank you for choosing Blsd Cosmetics 💕<br /><small>This is an official receipt. Keep it for your records.</small></p>
        </div>
        <div className="adm-modal__actions">
          <button className="adm-btn adm-btn--ghost" onClick={onClose}>Close</button>
          <button className="adm-btn adm-btn--primary" onClick={print}>🖨 Print Receipt</button>
        </div>
      </div>
    </div>
  );
}

/* ── Product Form Modal ── */
function ProductModal({ initial, onSave, onClose }) {
  const [form, setForm] = useState(initial || EMPTY_FORM);
  const [imgPreviewErr, setImgPreviewErr] = useState(false);
  const isEdit = !!initial;

  const set = (k, v) => { setForm(f => ({ ...f, [k]: v })); if (k === 'image') setImgPreviewErr(false); };

  const submit = e => {
    e.preventDefault();
    if (!form.name || !form.price || !form.stock) return;
    onSave({
      ...form,
      price:  parseFloat(form.price),
      stock:  parseInt(form.stock, 10),
      grad:   CAT_GRAD[form.category]  || CAT_GRAD.Skincare,
      icon:   form.icon || CAT_ICON[form.category] || '✨',
      badge:  form.badge || null,
      image:  form.image || null,
    });
  };

  const preview = form.image && !imgPreviewErr ? form.image : null;

  return (
    <div className="adm-modal-overlay" onClick={e => e.target === e.currentTarget && onClose()}>
      <div className="adm-modal adm-product-modal">
        <div className="adm-modal__header">
          <h2>{isEdit ? 'Edit Product' : 'Add New Product'}</h2>
          <button className="adm-modal__close" onClick={onClose}>✕</button>
        </div>
        <form className="adm-product-form" onSubmit={submit}>
          <div className="adm-product-form__preview">
            {preview
              ? <img src={preview} alt="preview" onError={() => setImgPreviewErr(true)} />
              : <div className="adm-product-form__preview-fallback" style={{ background: CAT_GRAD[form.category] }}>
                  {form.icon || CAT_ICON[form.category]}
                </div>
            }
          </div>

          <div className="adm-form-grid">
            <div className="adm-field adm-field--full">
              <label>Product Name *</label>
              <input value={form.name} onChange={e=>set('name',e.target.value)} placeholder="e.g. Rose Glow Serum" required />
            </div>
            <div className="adm-field">
              <label>Category *</label>
              <select value={form.category} onChange={e=>set('category',e.target.value)}>
                {CATEGORIES.map(c=><option key={c}>{c}</option>)}
              </select>
            </div>
            <div className="adm-field">
              <label>Badge</label>
              <select value={form.badge} onChange={e=>set('badge',e.target.value)}>
                {BADGES.map(b=><option key={b} value={b}>{b || 'None'}</option>)}
              </select>
            </div>
            <div className="adm-field">
              <label>Price ($) *</label>
              <input type="number" step="0.01" min="0" value={form.price} onChange={e=>set('price',e.target.value)} placeholder="0.00" required />
            </div>
            <div className="adm-field">
              <label>Stock *</label>
              <input type="number" min="0" value={form.stock} onChange={e=>set('stock',e.target.value)} placeholder="0" required />
            </div>
            <div className="adm-field">
              <label>Emoji / Icon</label>
              <input value={form.icon} onChange={e=>set('icon',e.target.value)} placeholder={CAT_ICON[form.category]} maxLength={4} />
            </div>
            <div className="adm-field adm-field--full">
              <label>Image URL <span className="adm-label-hint">(optional — leave blank for gradient)</span></label>
              <input value={form.image} onChange={e=>set('image',e.target.value)} placeholder="https://images.unsplash.com/..." />
            </div>
            <div className="adm-field adm-field--full">
              <label>Description</label>
              <textarea rows={2} value={form.desc} onChange={e=>set('desc',e.target.value)} placeholder="Short product description..." />
            </div>
          </div>

          <div className="adm-modal__actions">
            <button type="button" className="adm-btn adm-btn--ghost" onClick={onClose}>Cancel</button>
            <button type="submit" className="adm-btn adm-btn--primary">{isEdit ? 'Save Changes' : 'Add Product'}</button>
          </div>
        </form>
      </div>
    </div>
  );
}

/* ── Overview Tab ── */
function OverviewTab({ products, orders }) {
  const revenue    = orders.filter(o=>o.status!=='Cancelled').reduce((s,o)=>s+o.total,0);
  const pending    = orders.filter(o=>['Processing','Shipped'].includes(o.status)).length;
  const lowStock   = products.filter(p=>p.stock>0&&p.stock<=5).length;
  const outOfStock = products.filter(p=>p.stock===0).length;

  const stats = [
    { icon:'📦', label:'Total Products',  value:products.length,        sub:`${outOfStock} out of stock`,  accent:'#E8587A' },
    { icon:'💰', label:'Total Revenue',   value:`$${revenue.toFixed(0)}`, sub:`${orders.length} orders`,   accent:'#C9A84C' },
    { icon:'🚚', label:'Pending Orders',  value:pending,                sub:'Processing + Shipped',        accent:'#70A8D8' },
    { icon:'⚠️', label:'Low Stock Items', value:lowStock,               sub:'Stock ≤ 5 units',             accent:'#E05050' },
  ];

  return (
    <div className="adm-overview">
      <div className="adm-stats-grid">
        {stats.map(s => (
          <div key={s.label} className="adm-stat-card" style={{ borderTopColor: s.accent }}>
            <span className="adm-stat-card__icon">{s.icon}</span>
            <div>
              <div className="adm-stat-card__value">{s.value}</div>
              <div className="adm-stat-card__label">{s.label}</div>
              <div className="adm-stat-card__sub">{s.sub}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="adm-panel">
        <div className="adm-panel__head"><h3>Recent Orders</h3></div>
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead><tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th></tr></thead>
            <tbody>
              {orders.slice(0,6).map(o=>(
                <tr key={o.id}>
                  <td className="adm-mono">{o.id}</td>
                  <td>{o.customer.name}</td>
                  <td>{o.date}</td>
                  <td className="adm-fw">${o.total.toFixed(2)}</td>
                  <td><StatusPill status={o.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="adm-panel">
        <div className="adm-panel__head"><h3>Stock Alerts</h3></div>
        <div className="adm-table-wrap">
          <table className="adm-table">
            <thead><tr><th>Product</th><th>Category</th><th>Stock</th></tr></thead>
            <tbody>
              {products.filter(p=>p.stock<=8).sort((a,b)=>a.stock-b.stock).map(p=>(
                <tr key={p.id}>
                  <td>{p.name}</td>
                  <td>{p.category}</td>
                  <td><StockBadge stock={p.stock} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ── Products Tab ── */
function ProductsTab({ products, onAdd, onEdit, onDelete, onUpdateStock }) {
  const [search,    setSearch]    = useState('');
  const [editStock, setEditStock] = useState(null); // { id, val }
  const [confirmDel, setConfirmDel] = useState(null);

  const filtered = products.filter(p =>
    [p.name,p.category].join(' ').toLowerCase().includes(search.toLowerCase())
  );

  const commitStock = () => {
    if (editStock) { onUpdateStock(editStock.id, parseInt(editStock.val,10)||0); setEditStock(null); }
  };

  return (
    <div className="adm-products-tab">
      <div className="adm-tab-toolbar">
        <div className="adm-search-wrap">
          <span>🔍</span>
          <input placeholder="Search products..." value={search} onChange={e=>setSearch(e.target.value)} />
        </div>
        <button className="adm-btn adm-btn--primary" onClick={onAdd}>+ Add Product</button>
      </div>
      <p className="adm-results-note">{filtered.length} of {products.length} products</p>

      <div className="adm-table-wrap">
        <table className="adm-table adm-table--products">
          <thead>
            <tr><th>Image</th><th>Name</th><th>Category</th><th>Price</th><th>Stock</th><th>Badge</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {filtered.map(p => (
              <tr key={p.id}>
                <td>
                  <div className="adm-product-thumb">
                    <ProductImg src={p.image} altSrc={p.imageAlt} alt={p.name} grad={p.grad} icon={p.icon} className="adm-thumb-img" />
                  </div>
                </td>
                <td>
                  <span className="adm-product-name">{p.name}</span>
                  <small className="adm-product-desc">{p.desc}</small>
                </td>
                <td>{p.category}</td>
                <td className="adm-fw">${p.price.toFixed(2)}</td>
                <td>
                  {editStock?.id === p.id ? (
                    <div className="adm-inline-stock">
                      <input
                        type="number" min="0" autoFocus
                        value={editStock.val}
                        onChange={e=>setEditStock(s=>({...s,val:e.target.value}))}
                        onBlur={commitStock}
                        onKeyDown={e=>{ if(e.key==='Enter') commitStock(); if(e.key==='Escape') setEditStock(null); }}
                      />
                    </div>
                  ) : (
                    <button className="adm-stock-btn" title="Click to edit stock" onClick={()=>setEditStock({id:p.id,val:String(p.stock)})}>
                      <StockBadge stock={p.stock} />
                    </button>
                  )}
                </td>
                <td>{p.badge ? <span className="adm-badge-tag">{p.badge}</span> : <span className="adm-muted">—</span>}</td>
                <td>
                  <div className="adm-row-actions">
                    <button className="adm-btn adm-btn--sm adm-btn--outline" onClick={()=>onEdit(p)}>✏ Edit</button>
                    <button className="adm-btn adm-btn--sm adm-btn--danger"  onClick={()=>setConfirmDel(p.id)}>🗑 Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {confirmDel && (
        <div className="adm-modal-overlay" onClick={()=>setConfirmDel(null)}>
          <div className="adm-confirm-modal">
            <span className="adm-confirm-modal__icon">⚠️</span>
            <h3>Delete Product?</h3>
            <p>This action cannot be undone. The product will be removed from the store.</p>
            <div className="adm-modal__actions">
              <button className="adm-btn adm-btn--ghost" onClick={()=>setConfirmDel(null)}>Cancel</button>
              <button className="adm-btn adm-btn--danger" onClick={()=>{ onDelete(confirmDel); setConfirmDel(null); }}>Yes, Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

/* ── Orders Tab ── */
function OrdersTab({ orders, onUpdateStatus }) {
  const [filter,  setFilter]  = useState('All');
  const [receipt, setReceipt] = useState(null);

  const visible = filter === 'All' ? orders : orders.filter(o=>o.status===filter);

  return (
    <div className="adm-orders-tab">
      <div className="adm-tab-toolbar adm-tab-toolbar--wrap">
        <div className="adm-filter-pills">
          {['All',...STATUSES].map(s=>(
            <button key={s} className={`adm-filter-pill ${filter===s?'adm-filter-pill--active':''}`} onClick={()=>setFilter(s)}>{s}</button>
          ))}
        </div>
        <span className="adm-results-note">{visible.length} order{visible.length!==1?'s':''}</span>
      </div>

      <div className="adm-table-wrap">
        <table className="adm-table adm-table--orders">
          <thead>
            <tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Items</th><th>Total</th><th>Status</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {visible.map(o=>(
              <tr key={o.id}>
                <td className="adm-mono">{o.id}</td>
                <td>
                  <span className="adm-fw">{o.customer.name}</span>
                  <small className="adm-muted">{o.customer.email}</small>
                </td>
                <td className="adm-muted">{o.date}</td>
                <td>
                  <ul className="adm-order-items">
                    {o.items.map((it,i)=><li key={i}>{it.name} ×{it.qty}</li>)}
                  </ul>
                </td>
                <td className="adm-fw">${o.total.toFixed(2)}</td>
                <td>
                  <select
                    className="adm-status-select"
                    value={o.status}
                    onChange={e=>onUpdateStatus(o.id,e.target.value)}
                    style={{ background: STATUS_STYLE[o.status]?.bg, color: STATUS_STYLE[o.status]?.color }}
                  >
                    {STATUSES.map(s=><option key={s}>{s}</option>)}
                  </select>
                </td>
                <td>
                  <button className="adm-btn adm-btn--sm adm-btn--outline" onClick={()=>setReceipt(o)}>🧾 Receipt</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {receipt && <ReceiptModal order={receipt} onClose={()=>setReceipt(null)} />}
    </div>
  );
}

/* ── Main Admin Component ── */
export default function Admin() {
  const { products, addProduct, updateProduct, deleteProduct, orders, updateOrderStatus, setUser } = useApp();
  const navigate = useNavigate();
  const [tab,        setTab]        = useState('overview');
  const [sideOpen,   setSideOpen]   = useState(false);
  const [productModal, setProductModal] = useState(null); // null | 'add' | product-obj

  const logout = () => { setUser(null); navigate('/login'); };

  const handleAddSave = (data)  => { addProduct(data);                  setProductModal(null); };
  const handleEditSave = (data) => { updateProduct(data.id, data);      setProductModal(null); };
  const handleDelete = (id)     => deleteProduct(id);
  const handleStock  = (id, v)  => updateProduct(id, { stock: v });

  const NAV = [
    { key:'overview', icon:'📊', label:'Overview'  },
    { key:'products', icon:'📦', label:'Products'  },
    { key:'orders',   icon:'🧾', label:'Orders'    },
  ];

  return (
    <div className="admin-layout">
      {/* ── Sidebar ── */}
      <aside className={`adm-sidebar ${sideOpen ? 'adm-sidebar--open' : ''}`}>
        <div className="adm-sidebar__brand">
          <span className="adm-sidebar__logo">✿</span>
          <div>
            <div className="adm-sidebar__brand-name">Blsd Cosmetics</div>
            <div className="adm-sidebar__brand-sub">Admin Portal</div>
          </div>
        </div>
        <nav className="adm-sidebar__nav">
          {NAV.map(n => (
            <button
              key={n.key}
              className={`adm-nav-item ${tab===n.key?'adm-nav-item--active':''}`}
              onClick={() => { setTab(n.key); setSideOpen(false); }}
            >
              <span>{n.icon}</span>{n.label}
            </button>
          ))}
        </nav>
        <div className="adm-sidebar__bottom">
          <Link to="/dashboard" className="adm-nav-item adm-nav-item--store">
            <span>🛍</span>View Store
          </Link>
          <button className="adm-nav-item adm-nav-item--logout" onClick={logout}>
            <span>🚪</span>Logout
          </button>
        </div>
      </aside>

      {sideOpen && <div className="adm-backdrop" onClick={()=>setSideOpen(false)} />}

      {/* ── Main ── */}
      <div className="adm-main">
        <header className="adm-header">
          <button className="adm-hamburger" onClick={()=>setSideOpen(o=>!o)} aria-label="Menu">
            <span/><span/><span/>
          </button>
          <div className="adm-header__title">
            <h1>{NAV.find(n=>n.key===tab)?.icon} {NAV.find(n=>n.key===tab)?.label}</h1>
          </div>
          <div className="adm-header__right">
            <div className="adm-user">
              <div className="adm-user__avatar">A</div>
              <div className="adm-user__info">
                <span>Admin</span>
                <small>admin@blsd.com</small>
              </div>
            </div>
          </div>
        </header>

        <main className="adm-content">
          {tab === 'overview' && <OverviewTab products={products} orders={orders} />}
          {tab === 'products' && (
            <ProductsTab
              products={products}
              onAdd={()=>setProductModal('add')}
              onEdit={p=>setProductModal(p)}
              onDelete={handleDelete}
              onUpdateStock={handleStock}
            />
          )}
          {tab === 'orders' && <OrdersTab orders={orders} onUpdateStatus={updateOrderStatus} />}
        </main>
      </div>

      {/* ── Modals ── */}
      {productModal === 'add' && (
        <ProductModal onSave={handleAddSave} onClose={()=>setProductModal(null)} />
      )}
      {productModal && productModal !== 'add' && (
        <ProductModal
          initial={{ ...productModal, price: String(productModal.price), stock: String(productModal.stock) }}
          onSave={handleEditSave}
          onClose={()=>setProductModal(null)}
        />
      )}
    </div>
  );
}

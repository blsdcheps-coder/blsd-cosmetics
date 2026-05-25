import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { PRODUCTS } from '../data/products';

const AppContext = createContext(null);

function load(key, fallback) {
  try {
    const v = localStorage.getItem(key);
    return v ? JSON.parse(v) : fallback;
  } catch {
    return fallback;
  }
}

/* ── Sample customer orders ── */
const SAMPLE_ORDERS = [
  { id:'BLS-K82901', customer:{ name:'Priya Mehta',    email:'priya.m@email.com'   }, date:'2024-05-18', items:[{ productId:1,  name:'Rose Glow Serum',          qty:1, price:45.99 },{ productId:11, name:'Lavender Body Lotion',      qty:1, price:19.99 },{ productId:15, name:'Chamomile Gentle Cleanser', qty:1, price:26.99 }], subtotal:92.97,  tax:7.44,  shipping:0,    total:100.41, status:'Delivered'  },
  { id:'BLS-X71234', customer:{ name:'Sofia Laurent',  email:'sofia.l@email.com'   }, date:'2024-05-21', items:[{ productId:8,  name:'Gold Radiance Moisturizer', qty:1, price:65.99 }],                                                                                                                                                               subtotal:65.99,  tax:5.28,  shipping:5.99, total:77.26,  status:'Shipped'    },
  { id:'BLS-M93421', customer:{ name:'Aisha Thompson', email:'aisha.t@email.com'   }, date:'2024-05-23', items:[{ productId:4,  name:'Jasmine Dream Parfum',      qty:1, price:89.99 },{ productId:2,  name:'Velvet Lip Rouge',         qty:2, price:22.99 }],                                                                                      subtotal:135.97, tax:10.88, shipping:0,    total:146.85, status:'Processing' },
  { id:'BLS-R55671', customer:{ name:'Emma Williams',  email:'emma.w@email.com'    }, date:'2024-05-17', items:[{ productId:6,  name:'Midnight Eye Cream',        qty:1, price:52.99 },{ productId:3,  name:'Pearl Luminous Foundation', qty:1, price:38.99 },{ productId:12, name:'Crystal Highlighter',      qty:1, price:28.99 },{ productId:7, name:'Berry Bliss Blush', qty:1, price:18.99 }], subtotal:139.96, tax:11.20, shipping:0, total:151.16, status:'Delivered' },
  { id:'BLS-D44128', customer:{ name:'Leila Hosseini', email:'leila.h@email.com'   }, date:'2024-05-22', items:[{ productId:4,  name:'Jasmine Dream Parfum',      qty:1, price:89.99 }],                                                                                                                                                               subtotal:89.99,  tax:7.20,  shipping:0,    total:97.19,  status:'Shipped'    },
  { id:'BLS-T22890', customer:{ name:'Naomi Jackson',  email:'naomi.j@email.com'   }, date:'2024-05-24', items:[{ productId:1,  name:'Rose Glow Serum',          qty:1, price:45.99 },{ productId:9,  name:'Rosehip Facial Oil',       qty:1, price:34.99 }],                                                                                      subtotal:80.98,  tax:6.48,  shipping:0,    total:87.46,  status:'Processing' },
  { id:'BLS-H99312', customer:{ name:'Zara Rodriguez', email:'zara.r@email.com'    }, date:'2024-05-15', items:[{ productId:5,  name:'Argan Silk Hair Mask',      qty:2, price:29.99 },{ productId:14, name:'Gel Nail Strengthener',    qty:1, price:15.99 }],                                                                                      subtotal:75.97,  tax:6.08,  shipping:0,    total:82.05,  status:'Cancelled'  },
  { id:'BLS-P10023', customer:{ name:'Yuki Tanaka',    email:'yuki.t@email.com'    }, date:'2024-05-16', items:[{ productId:1,  name:'Rose Glow Serum',          qty:1, price:45.99 }],                                                                                                                                                               subtotal:45.99,  tax:3.68,  shipping:5.99, total:55.66,  status:'Delivered'  },
];

export function AppProvider({ children }) {
  const [products, setProducts] = useState(() => load('blsd_products', PRODUCTS));
  const [orders,   setOrders]   = useState(() => load('blsd_orders',   SAMPLE_ORDERS));
  const [user,     setUser]     = useState(null);

  /* Persist products and orders to localStorage on every change */
  useEffect(() => { localStorage.setItem('blsd_products', JSON.stringify(products)); }, [products]);
  useEffect(() => { localStorage.setItem('blsd_orders',   JSON.stringify(orders));   }, [orders]);

  /* ── Product CRUD ── */
  const addProduct = useCallback((data) => {
    setProducts(prev => [...prev, { ...data, id: Date.now(), rating: 4.5, reviews: 0 }]);
  }, []);

  const updateProduct = useCallback((id, changes) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, ...changes } : p));
  }, []);

  const deleteProduct = useCallback((id) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  }, []);

  /* ── Orders ── */
  const placeOrder = useCallback((cartItems) => {
    const sub      = cartItems.reduce((s, i) => s + i.product.price * i.qty, 0);
    const ship     = sub >= 50 ? 0 : 5.99;
    const tax      = sub * 0.08;
    const newOrder = {
      id:       'BLS-' + Math.random().toString(36).slice(2,8).toUpperCase(),
      customer: { name: user?.name || 'Sofia M.', email: user?.email || 'sofia.m@blsd.com' },
      date:     new Date().toISOString().slice(0, 10),
      items:    cartItems.map(i => ({ productId: i.product.id, name: i.product.name, qty: i.qty, price: i.product.price })),
      subtotal: sub, tax, shipping: ship, total: sub + ship + tax,
      status:   'Processing',
    };
    setOrders(prev => [newOrder, ...prev]);
    cartItems.forEach(({ product, qty }) => {
      setProducts(prev => prev.map(p =>
        p.id === product.id ? { ...p, stock: Math.max(0, p.stock - qty) } : p
      ));
    });
    return newOrder.id;
  }, [user]);

  const updateOrderStatus = useCallback((id, status) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  }, []);

  return (
    <AppContext.Provider value={{
      products, addProduct, updateProduct, deleteProduct,
      orders, placeOrder, updateOrderStatus,
      user, setUser,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export const useApp = () => useContext(AppContext);

const U = (id, w = 500, h = 560) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=82`;

/* Reliable fallback IDs per category */
const ALT = {
  skincare:  U('photo-1556228578-8c89e6adf883'),
  makeup:    U('photo-1522335789203-aabd1fc54bc9'),
  fragrance: U('photo-1541643600914-78b084683702'),
  haircare:  U('photo-1571781926291-c477ebfd024b'),
  bodycare:  U('photo-1571781926291-c477ebfd024b'),
  nails:     U('photo-1604654894610-df63bc536371'),
};

export const PRODUCTS = [
  { id:1,  name:'Rose Glow Serum',           category:'Skincare',  price:45.99, rating:4.8, reviews:312, badge:'Bestseller', stock:45, desc:'Vitamin C & hyaluronic acid blend for radiant, dewy skin',          image:U('photo-1556228578-8c89e6adf883'), imageAlt:U('photo-1570172619644-dfd03ed5d881'), grad:'linear-gradient(135deg,#FFB7C5,#E85D8A)', icon:'🌹' },
  { id:2,  name:'Velvet Lip Rouge',            category:'Makeup',    price:22.99, rating:4.6, reviews:198, badge:null,         stock:23, desc:'Intense colour payoff with 12-hour stay power',                       image:U('photo-1596462502278-27bfdc403348'), imageAlt:ALT.makeup,    grad:'linear-gradient(135deg,#E8A0BF,#9C4BA0)', icon:'💄' },
  { id:3,  name:'Pearl Luminous Foundation',   category:'Makeup',    price:38.99, rating:4.7, reviews:245, badge:'New',         stock:67, desc:'Buildable coverage with a skin-like, luminous finish',                image:U('photo-1631214499634-ccfdd99ad59e'), imageAlt:ALT.makeup,    grad:'linear-gradient(135deg,#F5D0E8,#D46AA0)', icon:'🏆' },
  { id:4,  name:'Jasmine Dream Parfum',        category:'Fragrance', price:89.99, rating:4.9, reviews:420, badge:'Luxury',      stock:12, desc:'A bouquet of jasmine, white musk & warm amber',                       image:U('photo-1541643600914-78b084683702'), imageAlt:U('photo-1590156546349-c95d87dff7a6'), grad:'linear-gradient(135deg,#B0D4F0,#7EB8D8)', icon:'🌸' },
  { id:5,  name:'Argan Silk Hair Mask',         category:'Haircare',  price:29.99, rating:4.5, reviews:167, badge:null,         stock:3,  desc:'Deep repair treatment restoring shine & elasticity',                  image:U('photo-1522311630478-9bb3e43cb99a'), imageAlt:ALT.haircare,  grad:'linear-gradient(135deg,#FFD4A8,#FFA060)', icon:'✨' },
  { id:6,  name:'Midnight Eye Cream',           category:'Skincare',  price:52.99, rating:4.8, reviews:289, badge:'Premium',    stock:8,  desc:'Retinol-enriched night treatment for dark circles & fine lines',      image:U('photo-1620916566398-39f1143ab7be'), imageAlt:ALT.skincare,  grad:'linear-gradient(135deg,#C8B4E8,#8864C0)', icon:'🌙' },
  { id:7,  name:'Berry Bliss Blush',            category:'Makeup',    price:18.99, rating:4.4, reviews:134, badge:null,         stock:51, desc:'Silky-smooth pressed blush in a warm berry flush',                    image:U('photo-1522335789203-aabd1fc54bc9'), imageAlt:U('photo-1596462502278-27bfdc403348'), grad:'linear-gradient(135deg,#DDA0DD,#BA55D3)', icon:'🍇' },
  { id:8,  name:'Gold Radiance Moisturizer',    category:'Skincare',  price:65.99, rating:4.9, reviews:511, badge:'Bestseller', stock:18, desc:'24K gold-infused formula for plump, lit-from-within glow',            image:U('photo-1598440947619-2c35fc9aa908'), imageAlt:ALT.skincare,  grad:'linear-gradient(135deg,#F5E6A0,#E0C040)', icon:'💛' },
  { id:9,  name:'Rosehip Facial Oil',           category:'Skincare',  price:34.99, rating:4.7, reviews:203, badge:null,         stock:34, desc:'Cold-pressed rosehip seed oil to fade scars & even tone',             image:U('photo-1576426863848-c21f53c60b19'), imageAlt:ALT.skincare,  grad:'linear-gradient(135deg,#FFCBA4,#FF8C60)', icon:'🌿' },
  { id:10, name:'Lash Curling Mascara',         category:'Makeup',    price:24.99, rating:4.6, reviews:178, badge:'New',        stock:2,  desc:'Volumising & curling formula for bold, fanned lashes',                image:U('photo-1612817288484-6f916006741a'), imageAlt:ALT.makeup,    grad:'linear-gradient(135deg,#B8D4C8,#70A890)', icon:'👁️' },
  { id:11, name:'Lavender Body Lotion',          category:'Body Care', price:19.99, rating:4.3, reviews:112, badge:null,         stock:89, desc:'Calming lavender & shea butter lotion for silky soft skin',           image:U('photo-1571781926291-c477ebfd024b'), imageAlt:ALT.bodycare,  grad:'linear-gradient(135deg,#E8D4F5,#C090E0)', icon:'🫧' },
  { id:12, name:'Crystal Highlighter',           category:'Makeup',    price:28.99, rating:4.5, reviews:156, badge:null,         stock:15, desc:'Finely milled pearls for a blinding, glass-skin highlight',           image:U('photo-1560707854-19f684fd2d5b'), imageAlt:ALT.makeup,    grad:'linear-gradient(135deg,#F0E8D0,#D4C080)', icon:'💫' },
  { id:13, name:'Hibiscus Glow Toner',           category:'Skincare',  price:31.99, rating:4.6, reviews:189, badge:'New',        stock:28, desc:'AHA-infused hibiscus toner that refines pores & brightens',           image:U('photo-1570172619644-dfd03ed5d881'), imageAlt:ALT.skincare,  grad:'linear-gradient(135deg,#FFB0C8,#E06080)', icon:'🌺' },
  { id:14, name:'Gel Nail Strengthener',         category:'Nails',     price:15.99, rating:4.4, reviews:98,  badge:null,         stock:60, desc:'Biotin & keratin blend that hardens and protects weak nails',         image:U('photo-1604654894610-df63bc536371'), imageAlt:ALT.nails,     grad:'linear-gradient(135deg,#F0C8E0,#D080A8)', icon:'💅' },
  { id:15, name:'Chamomile Gentle Cleanser',     category:'Skincare',  price:26.99, rating:4.7, reviews:231, badge:'Bestseller', stock:44, desc:'pH-balanced, soap-free cleanser that melts makeup gently',            image:U('photo-1556228720-195a672e8a03'), imageAlt:ALT.skincare,  grad:'linear-gradient(135deg,#FFF0A0,#E8D060)', icon:'🌼' },
  { id:16, name:'Hyaluronic Plump Lip Gloss',    category:'Makeup',    price:20.99, rating:4.5, reviews:143, badge:null,         stock:0,  desc:'Plumping gloss with hyaluronic acid for a fuller pout',               image:U('photo-1583241475880-083f84372725'), imageAlt:ALT.makeup,    grad:'linear-gradient(135deg,#C8E8F5,#80C0E0)', icon:'💦' },
];

export const BESTSELLERS = [PRODUCTS[0], PRODUCTS[1], PRODUCTS[3]];

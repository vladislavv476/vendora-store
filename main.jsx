import React, { useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { ShoppingBag, Search, Menu, X, Plus, Minus, ArrowUpRight, SlidersHorizontal, Check } from 'lucide-react';
import './style.css';

const products = [
  {id:1,name:'Nova Wireless 75',category:'Клавіатури',price:2799,tag:'ХІТ',desc:'Компактна механічна клавіатура з бездротовим підключенням, RGB-підсвіткою та приємним акустичним профілем.',color:'violet',emoji:'⌨'},
  {id:2,name:'Phantom RGB Mouse',category:'Миші',price:1599,tag:'НОВИНКА',desc:'Легка ігрова миша з точним сенсором, налаштовуваною підсвіткою та ергономічною формою.',color:'blue',emoji:'◉'},
  {id:3,name:'AeroKey Mini',category:'Клавіатури',price:2199,tag:'ТОП',desc:'Мінімалістична 65% клавіатура для робочого столу без зайвого.',color:'pink',emoji:'⌨'},
  {id:4,name:'Pulse Headset Pro',category:'Аудіо',price:3499,tag:'',desc:'Комфортна гарнітура з чистим звуком для ігор, музики та дзвінків.',color:'green',emoji:'♫'},
  {id:5,name:'Orbit Desk Mat',category:'Аксесуари',price:799,tag:'',desc:'Великий килимок із гладкою поверхнею та нековзною основою.',color:'orange',emoji:'▰'},
  {id:6,name:'Flux USB-C Hub',category:'Аксесуари',price:1299,tag:'',desc:'Компактний USB-C хаб для підключення необхідної периферії.',color:'silver',emoji:'⌁'}
];
const money = n => new Intl.NumberFormat('uk-UA').format(n) + ' ₴';

function App(){
  const [category,setCategory]=useState('Усі');
  const [cart,setCart]=useState([]);
  const [selected,setSelected]=useState(null);
  const [cartOpen,setCartOpen]=useState(false);
  const [search,setSearch]=useState('');
  const [checkout,setCheckout]=useState(false);
  const [order,setOrder]=useState(false);
  const [mobileMenu,setMobileMenu]=useState(false);
  const categories=['Усі','Клавіатури','Миші','Аудіо','Аксесуари'];
  const visible=useMemo(()=>products.filter(p=>(category==='Усі'||p.category===category)&&p.name.toLowerCase().includes(search.toLowerCase())),[category,search]);
  const count=cart.reduce((s,i)=>s+i.qty,0);
  const total=cart.reduce((s,i)=>s+i.price*i.qty,0);
  const add=(p)=>setCart(old=>{const found=old.find(i=>i.id===p.id);return found?old.map(i=>i.id===p.id?{...i,qty:i.qty+1}:i):[...old,{...p,qty:1}]});
  const change=(id,d)=>setCart(old=>old.map(i=>i.id===id?{...i,qty:i.qty+d}:i).filter(i=>i.qty>0));
  const goShop=()=>document.getElementById('catalog')?.scrollIntoView({behavior:'smooth'});
  return <div className="app">
    <header className="header">
      <a className="logo" href="#"><span className="logo-mark">V</span> VENDORA<span className="logo-dot">.</span></a>
      <nav className={mobileMenu?'nav show':'nav'}>{categories.map(c=><button key={c} className={category===c?'nav-link active':'nav-link'} onClick={()=>{setCategory(c);setMobileMenu(false);goShop()}}>{c==='Усі'?'Магазин':c}</button>)}</nav>
      <div className="head-actions"><label className="search"><Search size={16}/><input value={search} onChange={e=>setSearch(e.target.value)} placeholder="Пошук товарів"/></label><button className="icon-btn cart-btn" onClick={()=>setCartOpen(true)} aria-label="Кошик"><ShoppingBag size={19}/><span>Кошик</span>{count>0&&<b>{count}</b>}</button><button className="icon-btn menu-btn" onClick={()=>setMobileMenu(!mobileMenu)}><Menu/></button></div>
    </header>
    <main>
      <section className="hero">
        <div className="hero-copy"><div className="eyebrow"><span></span> ТЕХНОЛОГІЇ ЗІ СТИЛЕМ</div><h1>Твій простір.<br/><em>Твої правила.</em></h1><p>Гаджети та аксесуари, які створюють настрій і прокачують кожен день.</p><button className="primary" onClick={goShop}>Переглянути каталог <ArrowUpRight size={17}/></button><div className="hero-note"><span className="note-line"></span> ВІДБІРНІ РЕЧІ. ЖОДНИХ КОМПРОМІСІВ.</div></div>
        <div className="hero-art"><div className="orb orb-one"></div><div className="orb orb-two"></div><div className="art-ring"></div><div className="art-keyboard"><div className="keyboard-top">VENDORA <span>75%</span></div>{Array.from({length:4},(_,r)=><div className="key-row" key={r}>{Array.from({length:r===3?7:10},(_,i)=><i key={i} style={{'--k':(i+r)%4}}></i>)}</div>)}</div><div className="art-label">NOVA / SERIES 01</div><div className="art-index">01 — 06</div></div>
        <div className="hero-bottom"><span>01 / 03</span><span>SCROLL TO EXPLORE ↓</span><span>EST. 2026</span></div>
      </section>
      <section className="ticker"><div>DESIGNED FOR YOUR SETUP <b>✳</b> BUILT FOR EVERY DAY <b>✳</b> DESIGNED FOR YOUR SETUP <b>✳</b> BUILT FOR EVERY DAY <b>✳</b></div></section>
      <section className="catalog section" id="catalog"><div className="section-head"><div><div className="eyebrow">КОЛЕКЦІЯ / 2026</div><h2>Обери свій <em>вайб.</em></h2></div><p>Речі, які поєднують функціональність,<br/>естетику та характер.</p></div>
        <div className="filters"><div className="filter-list">{categories.map(c=><button key={c} onClick={()=>setCategory(c)} className={category===c?'filter active':'filter'}>{c}</button>)}</div><div className="results"><SlidersHorizontal size={14}/> {visible.length} ТОВАРІВ</div></div>
        <div className="products">{visible.map((p,i)=><article className="product" key={p.id}><button className="product-image" onClick={()=>setSelected(p)}><div className={'product-glow '+p.color}></div><span className="product-emoji">{p.emoji}</span><span className="image-index">0{i+1}</span>{p.tag&&<span className="tag">{p.tag}</span>}<span className="quick-view">ШВИДКИЙ ПЕРЕГЛЯД <ArrowUpRight size={14}/></span></button><div className="product-info"><div><span className="product-category">{p.category}</span><h3>{p.name}</h3></div><div className="product-buy"><strong>{money(p.price)}</strong><button onClick={()=>add(p)} aria-label="Додати в кошик"><Plus size={18}/></button></div></div></article>)}</div>
        {visible.length===0&&<div className="empty">Нічого не знайдено. Спробуй інший запит.</div>}
      </section>
      <section className="manifesto"><div className="manifesto-mark">V.</div><div><div className="eyebrow">МАНІФЕСТ VENDORA</div><h2>Менше шуму.<br/><em>Більше характеру.</em></h2></div><p>Ми віримо, що техніка має бути не просто корисною. Вона має надихати, доповнювати твій стиль і робити кожен дотик особливим.</p></section>
    </main>
    <footer><a className="logo" href="#"><span className="logo-mark">V</span> VENDORA<span className="logo-dot">.</span></a><span>© 2026 VENDORA. УСІ ПРАВА ЗАХИЩЕНО.</span><a href="#catalog">ДО КАТАЛОГУ ↑</a></footer>
    {selected&&<div className="overlay" onClick={()=>setSelected(null)}><div className="modal product-modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setSelected(null)}><X/></button><div className={'modal-art '+selected.color}><span>{selected.emoji}</span></div><div className="modal-copy"><div className="eyebrow">{selected.category}</div><h2>{selected.name}</h2><strong className="modal-price">{money(selected.price)}</strong><p>{selected.desc}</p><button className="primary full" onClick={()=>{add(selected);setSelected(null);setCartOpen(true)}}>Додати в кошик <Plus size={17}/></button></div></div></div>}
    {cartOpen&&<div className="overlay" onClick={()=>setCartOpen(false)}><aside className="drawer" onClick={e=>e.stopPropagation()}><div className="drawer-head"><div><div className="eyebrow">ТВОЇ ПОКУПКИ</div><h2>Кошик <span>({count})</span></h2></div><button className="close" onClick={()=>setCartOpen(false)}><X/></button></div>{cart.length===0?<div className="cart-empty"><ShoppingBag size={34}/><h3>Кошик поки порожній</h3><p>Саме час знайти щось особливе.</p><button className="primary" onClick={()=>{setCartOpen(false);goShop()}}>До каталогу <ArrowUpRight size={16}/></button></div>:<><div className="cart-items">{cart.map(i=><div className="cart-item" key={i.id}><div className={'cart-thumb '+i.color}>{i.emoji}</div><div className="cart-detail"><b>{i.name}</b><span>{money(i.price)}</span><div className="qty"><button onClick={()=>change(i.id,-1)}><Minus size={13}/></button><span>{i.qty}</span><button onClick={()=>change(i.id,1)}><Plus size={13}/></button></div></div><strong>{money(i.price*i.qty)}</strong></div>)}</div><div className="cart-bottom"><div className="total"><span>Разом</span><strong>{money(total)}</strong></div><button className="primary full" onClick={()=>{setCheckout(true);setCartOpen(false)}}>Оформити замовлення <ArrowUpRight size={17}/></button><small>Доставка та оплата узгоджуються під час оформлення.</small></div></>}</aside></div>}
    {checkout&&<div className="overlay" onClick={()=>setCheckout(false)}><div className="modal checkout-modal" onClick={e=>e.stopPropagation()}><button className="close" onClick={()=>setCheckout(false)}><X/></button>{order?<div className="success"><div className="success-icon"><Check/></div><h2>Дякуємо за замовлення!</h2><p>Це демонстраційний магазин. Замовлення не було надіслано продавцю.</p><button className="primary" onClick={()=>{setOrder(false);setCheckout(false);setCart([])}}>Повернутися до магазину</button></div>:<><div className="eyebrow">ОСТАННІЙ КРОК</div><h2>Оформлення <em>замовлення.</em></h2><form onSubmit={e=>{e.preventDefault();setOrder(true)}}><label>Ім’я та прізвище<input required placeholder="Як до вас звертатися"/></label><label>Номер телефону<input required type="tel" placeholder="+380 XX XXX XX XX"/></label><label>Місто та відділення Нової пошти<input required placeholder="Місто, № відділення"/></label><label>Оплата<select><option>Післяплата</option><option>Переказ на картку (демо)</option></select></label><div className="total"><span>До сплати</span><strong>{money(total)}</strong></div><button className="primary full" type="submit">Підтвердити (демо) <ArrowUpRight size={17}/></button></form></>}</div></div>}
  </div>
}
createRoot(document.getElementById('root')).render(<App/>);

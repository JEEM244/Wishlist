import { useEffect, useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowLeft, ArrowRight, ArrowUpRight, Bookmark, Check, ChevronDown, Clock3, Download,
  CircleHelp, Filter, Heart, Layers3, LayoutGrid, ListFilter, Menu, Moon,
  MoreHorizontal, Plus, Search, Share2, ShieldCheck, SlidersHorizontal,
  Sparkles, Sun, Trash2, Upload, X, ZoomIn
} from "lucide-react";

type Status = "pending" | "owned" | "discarded";
type Priority = "low" | "medium" | "high";
type Product = {
  id:string; title:string; category:string; store:string; price:number; originalPrice?:number;
  shipping:string; url:string; description:string; specs:string[]; notes:string;
  priority:Priority; status:Status; added:string; images:string[]; collections:string[];
  featured?:boolean; accent:"silver"|"blue"|"olive"|"rose";
};
type Collection = {id:string;name:string;description:string;category:string;image:string;theme:string};

const seed:Product[] = [
  {id:"camera",title:"Cámara Fujifilm X100VI",category:"Fotografía",store:"Foto Regis",price:38999,originalPrice:42999,shipping:"Envío por confirmar",url:"https://www.fujifilm.com/",description:"Una cámara compacta para salir a explorar y guardar momentos con una estética muy particular. Esta ficha es un ejemplo editable.",specs:["Sensor APS-C de 40.2 MP","Lente fija de 23 mm","Estabilización de imagen","Visor híbrido"],notes:"Me interesa para aprender fotografía y llevarla a todos lados.",priority:"high",status:"pending",added:"2026-12-08",images:["https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1300&q=85","https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=1300&q=85"],collections:["creative"],featured:true,accent:"silver"},
  {id:"headphones",title:"Audífonos inalámbricos",category:"Tecnología",store:"Tienda oficial",price:6499,originalPrice:7999,shipping:"Envío gratis sujeto a tienda",url:"https://www.sony.com/",description:"Audífonos over-ear para escuchar música, estudiar y concentrarse. El precio es ilustrativo y debe actualizarse antes de comprar.",specs:["Cancelación activa de ruido","Bluetooth multipunto","Batería de larga duración"],notes:"Comparar con otras opciones antes de decidir.",priority:"medium",status:"pending",added:"2026-12-05",images:["https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1300&q=85","https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=1300&q=85"],collections:["desk"],accent:"blue"},
  {id:"watch",title:"Reloj de diseño minimalista",category:"Estilo",store:"Tienda por elegir",price:2199,shipping:"Por confirmar",url:"",description:"Una referencia de estilo para una colección personal. Puedes cambiar la imagen, el precio y los datos desde el panel local.",specs:["Diseño minimalista","Correa intercambiable","Resistencia al agua por confirmar"],notes:"",priority:"low",status:"pending",added:"2026-11-28",images:["https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=1300&q=85"],collections:["daily"],accent:"olive"},
  {id:"sneakers",title:"Tenis edición clásica",category:"Estilo",store:"Tienda por elegir",price:1899,originalPrice:2299,shipping:"Por confirmar",url:"",description:"Un ejemplo de producto con precio original y descuento para probar las fichas y los filtros.",specs:["Uso diario","Materiales por confirmar","Guía de tallas pendiente"],notes:"Revisar disponibilidad de tallas.",priority:"medium",status:"pending",added:"2026-11-19",images:["https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1300&q=85"],collections:["daily"],accent:"rose"},
  {id:"maker",title:"Kit de electrónica y prototipado",category:"Maker",store:"Tienda de electrónica",price:899,shipping:"Por confirmar",url:"",description:"Un kit para experimentar con sensores, luces, motores y proyectos de electrónica.",specs:["Placa compatible con Arduino","Sensores básicos","Cables y protoboard"],notes:"Buscar un paquete que permita probar varias áreas de robótica y mecatrónica.",priority:"high",status:"pending",added:"2026-11-12",images:["https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1300&q=85"],collections:["creative"],accent:"olive"}
];
const collections:Collection[] = [
  {id:"creative",name:"Mi laboratorio creativo",description:"Fotografía, electrónica, herramientas e ideas para experimentar.",category:"Proyectos",image:"https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=1000&q=85",theme:"collection-creative"},
  {id:"desk",name:"Setup y tecnología",description:"Cosas para mejorar el espacio de estudio y trabajo.",category:"Tecnología",image:"https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=1000&q=85",theme:"collection-desk"},
  {id:"daily",name:"Detalles para el día a día",description:"Objetos útiles, sencillos y con personalidad.",category:"Personal",image:"https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=85",theme:"collection-daily"}
];
const categories=["Todo","Tecnología","Maker","Fotografía","Estilo"];
const storageKey="wishlist.products.v1";
const price=(value:number)=>new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN",maximumFractionDigits:0}).format(value);
const discount=(p:Product)=>p.originalPrice&&p.originalPrice>p.price?Math.round((1-p.price/p.originalPrice)*100):0;

function isProduct(value:unknown):value is Product {
  if (!value || typeof value !== "object") return false;
  const item = value as Record<string, unknown>;
  return typeof item.id === "string" && typeof item.title === "string" &&
    typeof item.category === "string" && typeof item.store === "string" &&
    typeof item.price === "number" && Number.isFinite(item.price) &&
    typeof item.shipping === "string" && typeof item.url === "string" &&
    typeof item.description === "string" && typeof item.notes === "string" &&
    Array.isArray(item.specs) && item.specs.every((entry) => typeof entry === "string") &&
    Array.isArray(item.images) && item.images.every((entry) => typeof entry === "string") &&
    Array.isArray(item.collections) && item.collections.every((entry) => typeof entry === "string") &&
    ["low","medium","high"].includes(String(item.priority)) &&
    ["pending","owned","discarded"].includes(String(item.status)) &&
    ["silver","blue","olive","rose"].includes(String(item.accent)) &&
    typeof item.added === "string";
}

function readProducts():Product[]{
  try {
    const raw=localStorage.getItem(storageKey);
    if(!raw) return seed;
    const parsed:unknown=JSON.parse(raw);
    return Array.isArray(parsed)&&parsed.every(isProduct)?parsed:seed;
  } catch { return seed; }
}

function encodeSharedProduct(product:Product):string {
  const publicProduct={...product,notes:"",collections:[],status:"pending" as Status,priority:"medium" as Priority,featured:false,images:product.images.slice(0,4),description:product.description.slice(0,1500),specs:product.specs.slice(0,20)};
  const bytes=new TextEncoder().encode(JSON.stringify(publicProduct));
  let binary="";
  bytes.forEach((byte)=>{binary+=String.fromCharCode(byte);});
  return btoa(binary).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
}
function ProductVisual({product,className=""}:{product:Product;className?:string}){
  return <div className={`product-image product-image--${product.accent} ${className}`}>{product.images[0]?<img src={product.images[0]} alt={product.title} loading="lazy" onError={e=>{e.currentTarget.style.display="none";}}/>:<Sparkles size={30}/>}<span className="image-index">{String(product.images.length).padStart(2,"0")} IMG</span></div>;
}

export default function App(){
  const [products,setProducts]=useState<Product[]>(readProducts);
  const [query,setQuery]=useState(""); const [category,setCategory]=useState("Todo");
  const [collection,setCollection]=useState<string|null>(null); const [view,setView]=useState<"catalog"|"collections">("catalog");
  const [sort,setSort]=useState("featured"); const [status,setStatus]=useState<Status|"all">("all");
  const [priority,setPriority]=useState<Priority|"all">("all"); const [filters,setFilters]=useState(false);
  const [selectedId,setSelectedId]=useState<string|null>(null); const [imageIndex,setImageIndex]=useState(0);
  const [zoom,setZoom]=useState(false); const [adding,setAdding]=useState(false); const [managing,setManaging]=useState(false);
  const [dark,setDark]=useState(true); const [mobileMenu,setMobileMenu]=useState(false); const [toast,setToast]=useState("");
  useEffect(()=>{localStorage.setItem(storageKey,JSON.stringify(products));},[products]);
  useEffect(()=>{
    document.documentElement.dataset.theme=dark?"dark":"light";
  },[dark]);
  useEffect(()=>{
    const prefix="#producto=";
    if(!location.hash.startsWith(prefix)) return;
    try {
      const encoded=location.hash.slice(prefix.length).replace(/-/g,"+").replace(/_/g,"/");
      const padded=encoded+"=".repeat((4-encoded.length%4)%4);
      const binary=atob(padded);
      const bytes=Uint8Array.from(binary,(character)=>character.charCodeAt(0));
      const parsed:unknown=JSON.parse(new TextDecoder().decode(bytes));
      if(!isProduct(parsed)) throw new Error("Producto no válido");
      const shared={...parsed,notes:"",collections:[],status:"pending" as Status,priority:"medium" as Priority};
      setProducts((current)=>[shared,...current.filter((product)=>product.id!==shared.id)]);
      setSelectedId(shared.id);
      history.replaceState(null,"",location.pathname+location.search);
    } catch {
      setToast("El enlace de producto no es válido");
      history.replaceState(null,"",location.pathname+location.search);
    }
  },[]);
  useEffect(()=>{if(!toast)return;const t=window.setTimeout(()=>setToast(""),2600);return()=>window.clearTimeout(t);},[toast]);
  const selected=products.find(p=>p.id===selectedId)??null;
  const featured=products.find(p=>p.featured)??products[0];
  const filtered=useMemo(()=>{
    const q=query.trim().toLocaleLowerCase("es-MX");
    return products.filter(p=>(category==="Todo"||p.category===category)&&(!collection||p.collections.includes(collection))&&
      (!q||[p.title,p.category,p.store,p.description,...p.specs].join(" ").toLocaleLowerCase("es-MX").includes(q))&&
      (status==="all"||p.status===status)&&(priority==="all"||p.priority===priority))
      .sort((a,b)=>sort==="newest"?b.added.localeCompare(a.added):sort==="low"?a.price-b.price:sort==="high"?b.price-a.price:Number(!!b.featured)-Number(!!a.featured));
  },[products,query,category,collection,status,priority,sort]);
  const pending=products.filter(p=>p.status==="pending").length;
  const total=products.reduce((sum,p)=>sum+(p.status==="pending"?p.price:0),0);
  const update=(id:string,changes:Partial<Product>)=>setProducts(old=>old.map(p=>p.id===id?{...p,...changes}:p));
  const open=(id:string)=>{setSelectedId(id);setImageIndex(0);setZoom(false);};
  const close=()=>{setSelectedId(null);setZoom(false);};
  async function share(p:Product){
    const encoded=encodeSharedProduct(p);
    const url=`${location.origin}${location.pathname}#producto=${encoded}`;
    if(url.length>7500){setToast("La ficha es demasiado grande para compartir como enlace");return;}
    try {
      if(navigator.share) await navigator.share({title:p.title,text:"Mira este producto de mi Wishlist.",url});
      else if(navigator.clipboard){await navigator.clipboard.writeText(url);setToast("Enlace de producto copiado");}
      else setToast("Este navegador no permite copiar el enlace automáticamente");
    } catch { /* Se cerró el diálogo de compartir. */ }
  }
  function addProduct(event:FormEvent<HTMLFormElement>){
    event.preventDefault();const f=new FormData(event.currentTarget);const image=String(f.get("image")??"").trim();
    const p:Product={id:crypto.randomUUID?.()??String(Date.now()),title:String(f.get("title")??"").trim(),category:String(f.get("category")),store:String(f.get("store")??"").trim()||"Tienda por confirmar",price:Number(f.get("price")??0),originalPrice:Number(f.get("originalPrice")??0)||undefined,shipping:String(f.get("shipping")??"").trim()||"Por confirmar",url:String(f.get("url")??"").trim(),description:String(f.get("description")??"").trim(),specs:[],notes:"",priority:f.get("priority") as Priority,status:"pending",added:new Date().toISOString(),images:image?[image]:[],collections:[],accent:"silver"};
    setProducts(old=>[p,...old]);setCategory("Todo");setCollection(null);setView("catalog");setAdding(false);setToast("Producto agregado");open(p.id);
  }
  function exportBackup(){
    const backup={app:"Wishlist",version:1,exportedAt:new Date().toISOString(),products};
    const blob=new Blob([JSON.stringify(backup,null,2)],{type:"application/json"});
    const href=URL.createObjectURL(blob);
    const anchor=document.createElement("a");
    anchor.href=href;
    anchor.download=`wishlist-respaldo-${new Date().toISOString().slice(0,10)}.json`;
    document.body.append(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(href);
    setToast("Respaldo JSON descargado");
  }

  async function importBackup(file:File|undefined){
    if(!file) return;
    if(file.size>10*1024*1024){setToast("El archivo supera el límite de 10 MB");return;}
    try {
      const parsed:unknown=JSON.parse(await file.text());
      const entries=Array.isArray(parsed)
        ? parsed
        : parsed&&typeof parsed==="object"&&"products" in parsed
          ? parsed.products
          : null;
      if(!Array.isArray(entries)||!entries.every(isProduct)) throw new Error("Formato no válido");
      setProducts(entries);
      setSelectedId(null);
      setManaging(false);
      setToast(`Respaldo restaurado: ${entries.length} productos`);
    } catch {
      setToast("No se pudo leer el respaldo. Usa un JSON exportado desde Wishlist.");
    }
  }

  function reset(){localStorage.removeItem(storageKey);setProducts(seed);setManaging(false);setToast("Se restauraron los ejemplos");}

  return <div className="app-shell">
    <header className="topbar">
      <button className="brand" onClick={()=>{setView("catalog");setCategory("Todo");setCollection(null);}}><span className="brand-mark"><Heart size={17}/></span><span>wishlist<span className="brand-period">.</span></span></button>
      <nav className="top-links"><button className={view==="catalog"?"top-link active":"top-link"} onClick={()=>{setView("catalog");setCollection(null);}}>Explorar</button><button className={view==="collections"?"top-link active":"top-link"} onClick={()=>setView("collections")}>Colecciones</button></nav>
      <div className="top-actions"><label className="global-search"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Buscar en Wishlist..." aria-label="Buscar productos"/><kbd>⌘ K</kbd></label><button className="icon-button theme-switch" onClick={()=>setDark(v=>!v)} aria-label="Cambiar tema">{dark?<Sun size={17}/>:<Moon size={17}/>}</button><button className="manage-button" onClick={()=>setManaging(true)}><SlidersHorizontal size={15}/><span>Administrar</span></button><button className="icon-button mobile-menu-button" onClick={()=>setMobileMenu(v=>!v)} aria-label="Menú"><Menu size={19}/></button></div>
    </header>
    {mobileMenu&&<div className="mobile-nav"><button onClick={()=>{setView("catalog");setMobileMenu(false);}}>Explorar catálogo</button><button onClick={()=>{setView("collections");setMobileMenu(false);}}>Colecciones</button><button onClick={()=>{setManaging(true);setMobileMenu(false);}}>Administrar</button></div>}
    <div className="demo-strip"><span className="demo-dot"/><b>Modo local</b><span className="demo-divider">/</span>Sin cuenta ni servidor · Guardado en este navegador<button onClick={()=>setManaging(true)}>Respaldos <ArrowUpRight size={12}/></button></div>

    <div className="page-layout">
      <aside className="sidebar">
        <div className="sidebar-section"><p className="sidebar-label">ESPACIO PERSONAL</p>
          <button className="side-link selected" onClick={()=>{setView("catalog");setCategory("Todo");setCollection(null);}}><LayoutGrid size={16}/><span>Mi Wishlist</span><span className="side-count">{products.length}</span></button>
          <button className="side-link" onClick={()=>setView("collections")}><Layers3 size={16}/><span>Colecciones</span><span className="side-count">{collections.length}</span></button>
        </div>
        <div className="sidebar-section"><div className="sidebar-heading"><p className="sidebar-label">CATEGORÍAS</p><button onClick={()=>setAdding(true)} aria-label="Agregar"><Plus size={14}/></button></div>
          {categories.map(c=><button key={c} className={category===c&&view==="catalog"?"side-link category-link chosen":"side-link category-link"} onClick={()=>{setCategory(c);setCollection(null);setView("catalog");}}><span className="category-dot"/><span>{c}</span>{c==="Todo"&&<span className="side-count">{products.length}</span>}</button>)}
        </div>
        <div className="sidebar-section"><p className="sidebar-label">TUS COLECCIONES</p>{collections.map(c=><button key={c.id} className={collection===c.id?"side-link collection-link chosen":"side-link collection-link"} onClick={()=>{setCollection(c.id);setCategory("Todo");setView("catalog");}}><span className={`collection-mini ${c.theme}`}/><span>{c.name}</span></button>)}<button className="new-collection-link" onClick={()=>setToast("El editor de colecciones será el siguiente módulo")}><Plus size={14}/> Nueva colección</button></div>
        <div className="sidebar-bottom"><div className="sidebar-note"><Sparkles size={15}/><p>Guarda ideas, encuentra inspiración y arma tu próxima colección.</p></div><div className="profile-row"><div className="avatar">W</div><div><strong>Mi espacio</strong><span>Wishlist personal</span></div><MoreHorizontal size={17}/></div></div>
      </aside>

      <main className="main-content">
        {view==="catalog"?<>
          {featured&&!query&&!collection&&category==="Todo"&&<section className="hero">
            <div className="hero-copy"><div className="eyebrow"><span className="eyebrow-line"/>TU PRÓXIMO OBJETO FAVORITO</div><h1>Una lista de cosas<br/><em>que te mueven.</em></h1><p>Ideas, proyectos y pequeños antojos reunidos en un solo lugar. Tu colección crece contigo.</p>
              <div className="hero-actions"><button className="primary-button" onClick={()=>open(featured.id)}>Explorar destacado <ArrowUpRight size={16}/></button><button className="text-button" onClick={()=>setView("collections")}>Ver colecciones <ArrowRight size={15}/></button></div>
              <div className="hero-meta"><span><Bookmark size={14}/>{products.length} objetos guardados</span><span className="meta-divider"/><span><Clock3 size={14}/>Actualizado recientemente</span></div>
            </div>
            <div className="hero-art"><div className="hero-orbit orbit-one"/><div className="hero-orbit orbit-two"/><div className="hero-art-caption"><span>DESTACADO / 001</span><span>01 — {String(products.length).padStart(2,"0")}</span></div>
              <button className="hero-product" onClick={()=>open(featured.id)}><ProductVisual product={featured}/><span className="hero-product-info"><span>{featured.category}</span><strong>{featured.title}</strong><b>{price(featured.price)}</b></span><span className="hero-open"><ArrowUpRight size={18}/></span></button><div className="hero-side-label">CURATED FOR YOU</div>
            </div><div className="hero-footnote"><span>W / 01</span><span>HECHO PARA GUARDAR LO QUE TE INSPIRA</span><span>DESDE 2026</span></div>
          </section>}

          <section className="catalog-section">
            <div className="section-heading"><div><div className="eyebrow"><span className="eyebrow-line"/>TU CATÁLOGO</div><h2>{collection?collections.find(c=>c.id===collection)?.name:category==="Todo"?"Todo lo que guardaste":category}</h2><p className="section-subtitle">{filtered.length} {filtered.length===1?"objeto":"objetos"} en tu lista</p></div><button className="outline-button" onClick={()=>setAdding(true)}><Plus size={16}/> Agregar producto</button></div>
            <div className="catalog-toolbar"><div className="filter-chips">
              {(["all","pending","owned"] as const).map(s=><button key={s} className={status===s?"filter-chip active":"filter-chip"} onClick={()=>setStatus(s)}>{s==="all"?"Todos":s==="pending"?"Pendientes":"Conseguidos"}</button>)}
              <button className="filter-chip advanced-chip" onClick={()=>setFilters(v=>!v)}><Filter size={13}/> Filtros <ChevronDown size={13}/></button>
            </div><label className="sort-select"><ListFilter size={14}/><select value={sort} onChange={e=>setSort(e.target.value)} aria-label="Ordenar"><option value="featured">Orden recomendado</option><option value="newest">Más recientes</option><option value="low">Precio: menor a mayor</option><option value="high">Precio: mayor a menor</option></select></label></div>
            <AnimatePresence>{filters&&<motion.div className="advanced-filters" initial={{opacity:0,height:0}} animate={{opacity:1,height:"auto"}} exit={{opacity:0,height:0}}><label>Prioridad<select value={priority} onChange={e=>setPriority(e.target.value as Priority|"all")}><option value="all">Todas</option><option value="high">Alta</option><option value="medium">Media</option><option value="low">Baja</option></select></label><label>Estado<select value={status} onChange={e=>setStatus(e.target.value as Status|"all")}><option value="all">Todos</option><option value="pending">Pendiente</option><option value="owned">Conseguido</option><option value="discarded">Descartado</option></select></label><button className="clear-filters" onClick={()=>{setPriority("all");setStatus("all");}}>Limpiar filtros</button></motion.div>}</AnimatePresence>
            {filtered.length?<div className="product-grid">{filtered.map((p,i)=><motion.article className={`product-card product-card--${p.accent}`} key={p.id} layout initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.25,delay:i*.03}}>
              <button className="card-open" onClick={()=>open(p.id)}><ProductVisual product={p} className="card-image"/><span className="card-topline"><span>{p.category}</span>{discount(p)>0&&<b>-{discount(p)}%</b>}</span><span className="card-copy"><strong>{p.title}</strong><span className="card-store">{p.store}</span></span><span className="card-bottom"><span className="card-price">{price(p.price)}{p.originalPrice&&<del>{price(p.originalPrice)}</del>}</span><span className="card-arrow"><ArrowUpRight size={16}/></span></span></button>
              <button className="card-share" onClick={()=>void share(p)} aria-label="Compartir producto"><Share2 size={14}/></button>
            </motion.article>)}</div>:<div className="empty-state"><Search size={24}/><h3>No encontramos resultados</h3><p>Prueba otra palabra o limpia los filtros.</p><button className="text-button" onClick={()=>{setQuery("");setCategory("Todo");setCollection(null);setStatus("all");setPriority("all");}}>Limpiar búsqueda <ArrowRight size={15}/></button></div>}
          </section>
          <section className="collections-preview"><div className="section-heading compact-heading"><div><div className="eyebrow"><span className="eyebrow-line"/>ORDEN CON INTENCIÓN</div><h2>Colecciones para cada idea</h2></div><button className="text-button" onClick={()=>setView("collections")}>Ver todas <ArrowRight size={15}/></button></div><div className="collection-grid">{collections.map((c,i)=><motion.button className={`collection-card ${c.theme}`} key={c.id} onClick={()=>{setCollection(c.id);setCategory("Todo");setView("catalog");}} whileHover={{y:-4}}><img src={c.image} alt="" loading="lazy"/><span className="collection-number">0{i+1} / COLECCIÓN</span><span className="collection-gradient"/><span className="collection-content"><span>{c.category}</span><strong>{c.name}</strong><small>{c.description}</small></span><span className="collection-arrow"><ArrowUpRight size={17}/></span></motion.button>)}</div></section>
        </>:<section className="collections-page"><div className="collections-page-heading"><div className="eyebrow"><span className="eyebrow-line"/>TUS UNIVERSOS</div><h1>Una idea lleva<br/><em>a otra.</em></h1><p>Reúne tus productos por proyectos, momentos o cualquier tema que te guste.</p></div><div className="collection-grid collection-grid--large">{collections.map((c,i)=><motion.button className={`collection-card ${c.theme}`} key={c.id} onClick={()=>{setCollection(c.id);setCategory("Todo");setView("catalog");}} whileHover={{y:-5}}><img src={c.image} alt="" loading="lazy"/><span className="collection-number">0{i+1} / COLECCIÓN</span><span className="collection-gradient"/><span className="collection-content"><span>{c.category} · {products.filter(p=>p.collections.includes(c.id)).length} objetos</span><strong>{c.name}</strong><small>{c.description}</small></span><span className="collection-arrow"><ArrowUpRight size={17}/></span></motion.button>)}<button className="collection-create" onClick={()=>setToast("El editor de colecciones será el siguiente módulo")}><span><Plus size={22}/></span><strong>Crear una colección</strong><small>Organiza tus ideas a tu manera.</small></button></div></section>}
        <footer className="footer"><span className="footer-brand">wishlist<span>.</span></span><span>Un lugar para las cosas que te inspiran.</span><span>HECHO CON INTENCIÓN · 2026</span></footer>
      </main>
    </div>

    <AnimatePresence>{selected&&<motion.div className="detail-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={close}><motion.section className="detail-panel" initial={{x:"4%",opacity:.7}} animate={{x:0,opacity:1}} exit={{x:"4%",opacity:.7}} transition={{type:"spring",stiffness:270,damping:28}} onClick={e=>e.stopPropagation()}>
      <div className="detail-topbar"><button className="back-button" onClick={close}><ArrowLeft size={16}/> Volver al catálogo</button><div><span>WISHLIST / FICHA DE PRODUCTO</span><button className="icon-button" onClick={()=>void share(selected)} aria-label="Compartir"><Share2 size={16}/></button><button className="icon-button" onClick={close} aria-label="Cerrar"><X size={18}/></button></div></div>
      <div className="detail-content"><div className="detail-gallery"><div className="detail-main-image">{selected.images[imageIndex]?<img src={selected.images[imageIndex]} alt={selected.title}/>:<Sparkles size={34}/>}<button className="zoom-button" onClick={()=>setZoom(true)}><ZoomIn size={15}/> Ampliar</button><span className="gallery-counter">{String(imageIndex+1).padStart(2,"0")} / {String(selected.images.length).padStart(2,"0")}</span></div>
        {selected.images.length>1&&<div className="gallery-thumbnails">{selected.images.map((src,i)=><button className={i===imageIndex?"thumbnail active":"thumbnail"} key={src} onClick={()=>setImageIndex(i)}><img src={src} alt={`Vista ${i+1}`}/></button>)}</div>}
        <div className="gallery-note"><CircleHelp size={14}/> La vista 360° se habilitará cuando la ficha tenga una secuencia de imágenes preparada.</div>
      </div><div className="detail-info"><div className="eyebrow"><span className="eyebrow-line"/>{selected.category.toUpperCase()}</div><h1>{selected.title}</h1><div className="detail-store">{selected.store} · Agregado el {new Date(selected.added).toLocaleDateString("es-MX",{day:"numeric",month:"long",year:"numeric"})}</div>
        <div className="detail-price"><strong>{price(selected.price)}</strong>{selected.originalPrice&&<del>{price(selected.originalPrice)}</del>}{discount(selected)>0&&<span>-{discount(selected)}%</span>}</div>
        <p className="detail-description">{selected.description||"Todavía no hay una descripción para este producto."}</p>
        <div className="detail-controls"><label>Estado<select value={selected.status} onChange={e=>update(selected.id,{status:e.target.value as Status})}><option value="pending">Pendiente</option><option value="owned">Conseguido</option><option value="discarded">Descartado</option></select></label><label>Prioridad<select value={selected.priority} onChange={e=>update(selected.id,{priority:e.target.value as Priority})}><option value="high">Alta</option><option value="medium">Media</option><option value="low">Baja</option></select></label></div>
        <div className="detail-data"><div><span>ENVÍO</span><strong>{selected.shipping||"Por confirmar"}</strong></div><div><span>TIENDA</span><strong>{selected.store||"Por confirmar"}</strong></div></div>
        {selected.specs.length>0&&<div className="specifications"><h3>Detalles y especificaciones</h3>{selected.specs.map(s=><div key={s}><Check size={14}/>{s}</div>)}</div>}
        <label className="notes-field"><span>NOTAS PERSONALES</span><textarea value={selected.notes} onChange={e=>update(selected.id,{notes:e.target.value})} placeholder="¿Por qué te interesa? ¿Qué debes comparar?" rows={3}/></label>
        <div className="detail-actions"><button className="primary-button" onClick={()=>selected.url?window.open(selected.url,"_blank","noopener,noreferrer"):setToast("Agrega el enlace de compra desde el panel de administración")}>Ver tienda <ArrowUpRight size={16}/></button><button className="outline-button" onClick={()=>void share(selected)}><Share2 size={15}/> Compartir</button></div>
        <div className="privacy-note"><ShieldCheck size={15}/><span>Enlace compartible: los datos del producto viajan en el enlace. Tus notas personales no se incluyen.</span></div>
      </div></div>
    </motion.section></motion.div>}</AnimatePresence>

    <AnimatePresence>{zoom&&selected&&<motion.div className="zoom-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setZoom(false)}><button className="zoom-close" onClick={()=>setZoom(false)} aria-label="Cerrar imagen"><X size={22}/></button><motion.img src={selected.images[imageIndex]} alt={selected.title} initial={{scale:.92}} animate={{scale:1}} onClick={e=>e.stopPropagation()}/>{selected.images.length>1&&<div className="zoom-controls"><button onClick={e=>{e.stopPropagation();setImageIndex((imageIndex-1+selected.images.length)%selected.images.length);}}><ArrowLeft size={17}/></button><span>{imageIndex+1} / {selected.images.length}</span><button onClick={e=>{e.stopPropagation();setImageIndex((imageIndex+1)%selected.images.length);}}><ArrowRight size={17}/></button></div>}</motion.div>}</AnimatePresence>

    <AnimatePresence>{adding&&<motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setAdding(false)}><motion.div className="form-modal" initial={{y:16,opacity:0}} animate={{y:0,opacity:1}} exit={{y:12,opacity:0}} onClick={e=>e.stopPropagation()}><div className="modal-heading"><div><div className="eyebrow"><span className="eyebrow-line"/>NUEVA FICHA</div><h2>Guarda algo nuevo.</h2></div><button className="icon-button" onClick={()=>setAdding(false)} aria-label="Cerrar"><X size={18}/></button></div><p className="modal-intro">Agrega los datos que tengas. Puedes completar el resto después.</p>
      <form className="product-form" onSubmit={addProduct}><label className="form-wide">Nombre del producto<input name="title" placeholder="Ej. Audífonos inalámbricos" required maxLength={100}/></label><label>Categoría<select name="category" defaultValue="Tecnología">{categories.filter(c=>c!=="Todo").map(c=><option key={c}>{c}</option>)}</select></label><label>Tienda<input name="store" placeholder="Nombre de la tienda"/></label><label>Precio actual (MXN)<input name="price" type="number" min="0" step=".01" required placeholder="0"/></label><label>Precio original<input name="originalPrice" type="number" min="0" step=".01" placeholder="Opcional"/></label><label className="form-wide">Imagen (URL)<input name="image" type="url" placeholder="https://..."/></label><label className="form-wide">Enlace de compra<input name="url" type="url" placeholder="https://..."/></label><label className="form-wide">Descripción<textarea name="description" rows={3} placeholder="¿Qué te interesa de este producto?"/></label><label>Envío<input name="shipping" placeholder="Gratis, por confirmar..."/></label><label>Prioridad<select name="priority" defaultValue="medium"><option value="high">Alta</option><option value="medium">Media</option><option value="low">Baja</option></select></label><div className="form-note form-wide"><CircleHelp size={14}/> El enlace se guarda como referencia. La extracción automática se agregará al conectar la API.</div><div className="form-actions form-wide"><button type="button" className="text-button" onClick={()=>setAdding(false)}>Cancelar</button><button className="primary-button" type="submit">Guardar producto <ArrowUpRight size={15}/></button></div></form>
    </motion.div></motion.div>}</AnimatePresence>

    <AnimatePresence>{managing&&<motion.div className="modal-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={()=>setManaging(false)}><motion.div className="manage-modal" initial={{y:16,opacity:0}} animate={{y:0,opacity:1}} exit={{y:12,opacity:0}} onClick={e=>e.stopPropagation()}><div className="modal-heading"><div><div className="eyebrow"><span className="eyebrow-line"/>CENTRO DE GESTIÓN · LOCAL</div><h2>Tu espacio, en orden.</h2></div><button className="icon-button" onClick={()=>setManaging(false)} aria-label="Cerrar"><X size={18}/></button></div>
      <div className="stats-row"><div><span>PRODUCTOS</span><strong>{products.length}</strong></div><div><span>PENDIENTES</span><strong>{pending}</strong></div><div><span>VALOR EN LISTA</span><strong>{price(total)}</strong></div></div>
      <div className="manage-list-heading"><h3>Productos guardados</h3><button className="outline-button" onClick={()=>{setManaging(false);setAdding(true);}}><Plus size={15}/> Agregar</button></div>
      <div className="manage-list">{products.map(p=><div className="manage-row" key={p.id}><div className="manage-thumb">{p.images[0]&&<img src={p.images[0]} alt=""/>}</div><div className="manage-product"><strong>{p.title}</strong><span>{p.category} · {price(p.price)}</span></div><select aria-label={`Estado de ${p.title}`} value={p.status} onChange={e=>update(p.id,{status:e.target.value as Status})}><option value="pending">Pendiente</option><option value="owned">Conseguido</option><option value="discarded">Descartado</option></select><button className="icon-button danger-button" onClick={()=>{setProducts(old=>old.filter(x=>x.id!==p.id));if(selectedId===p.id)close();}} aria-label={`Eliminar ${p.title}`}><Trash2 size={15}/></button></div>)}</div>
      <div className="manage-footer">
        <p>No hay cuentas ni base de datos. Todo queda en este navegador. Descarga un respaldo JSON para mover tus productos a otro dispositivo o recuperarlos después.</p>
        <div className="backup-actions">
          <button className="outline-button" onClick={exportBackup}><Download size={14}/> Exportar respaldo</button>
          <label className="outline-button backup-upload"><Upload size={14}/> Restaurar JSON<input type="file" accept=".json,application/json" onChange={(event)=>{void importBackup(event.currentTarget.files?.[0]);event.currentTarget.value="";}} /></label>
          <button className="text-button reset-button" onClick={reset}>Restaurar ejemplos</button>
        </div>
      </div>
    </motion.div></motion.div>}</AnimatePresence>
    <AnimatePresence>{toast&&<motion.div className="toast-message" initial={{y:18,opacity:0}} animate={{y:0,opacity:1}} exit={{y:12,opacity:0}}><Check size={16}/>{toast}</motion.div>}</AnimatePresence>
  </div>;
}

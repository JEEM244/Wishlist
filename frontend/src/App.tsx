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
  {id:"fan-laptop",title:"Ventilador y soporte para laptop gamer con luz LED",category:"Tecnología",store:"Redlemon",price:519,originalPrice:905,shipping:"Envío gratis · FULL",url:"https://www.mercadolibre.com.mx/ventilador-y-soporte-para-laptop-gamer-con-luz-led-base-ajustable-para-laptop-de-9-a-17-5-niveles-de-inclinacion-enfriador-antideslizante-con-6-ventiladores-y-6-velocidades-2-puertos-usb/p/MLM27975244",description:"Base enfriadora para laptop con iluminación LED azul. Precio y descuento guardados de tu captura de Mercado Libre; pueden cambiar.",specs:["6 ventiladores","Iluminación LED","Soporte ajustable"],notes:"",priority:"medium",status:"pending",added:"2026-12-14",images:["https://cdn-gx.gameplanet.com/img-renditions/erp_product_image/7256/8b370345-v1-page.webp"],collections:["setup"],accent:"blue"},
  {id:"cable-usb-zcgo",title:"Cable USB 3.0 Zcgoingtech macho a macho · 1 m",category:"Tecnología",store:"Zcgoingtech · Mercado Libre",price:118,originalPrice:170,shipping:"FULL",url:"https://articulo.mercadolibre.com.mx/MLM-2070528548-cable-usb-30-tipo-a-a-tipo-a-cable-macho-a-macho-1metros-_JM",description:"Cable USB 3.0 tipo A macho a macho. Precio y descuento guardados de tu captura; pueden cambiar.",specs:["USB 3.0","Conectores tipo A macho","Longitud mostrada: 1 m"],notes:"",priority:"medium",status:"pending",added:"2026-12-14",images:["https://http2.mlstatic.com/D_NQ_NP_635315-MLM69624717471_052023-O.webp"],collections:["setup"],accent:"silver"},
  {id:"kit-rfid-r3",title:"Kit Super RFID compatible con R3 · versión avanzada",category:"Maker",store:"Mercado Libre",price:676.26,originalPrice:845.33,shipping:"Envío gratis · FULL",url:"",description:"Kit de componentes para placa compatible con Arduino R3. La imagen de referencia muestra una variedad de módulos y accesorios. Precio guardado de tu captura; puede cambiar.",specs:["Kit de electrónica compatible con R3","Módulo RFID","Sensores y componentes variados"],notes:"",priority:"high",status:"pending",added:"2026-12-14",images:["https://img.kwcdn.com/product/Fancyalgo/VirtualModelMatting/2a4628c59d430bd3fff39dfe8b9ca20b.jpg"],collections:["maker"],accent:"olive"},
  {id:"desk-l",title:"Escritorio gamer en L de MDF y metal · acabado mármol",category:"Escritorios",store:"Mercado Libre",price:799.99,shipping:"Envío gratis · FULL",url:"https://www.mercadolibre.com.mx/escritorio-para-computadora-en-l-blanco-con-acabado-marmol-mesa-de-estudio-multifuncional-moderna-simple-reversible-instalacion-izquierda-o-derecha-oficina-hogar-dormitorio-resistente-facil-montar/p/MLM80060772",description:"Escritorio en L con acabado tipo mármol y estructura metálica. Precio guardado de tu captura; puede cambiar.",specs:["Forma en L","Superficie MDF","Estructura metálica"],notes:"",priority:"medium",status:"pending",added:"2026-12-14",images:["https://m.media-amazon.com/images/I/71PW0OEH5RL.jpg"],collections:["setup"],accent:"silver"},
  {id:"desk-manhattan",title:"Escritorio compacto Manhattan 207690",category:"Escritorios",store:"Mercado Libre",price:790,shipping:"No indicado en la captura",url:"https://www.bodegaaurrera.com.mx/ip/escritorios-y-muebles-de-oficina/escritorio-compacto-manhattan-repisa-para-computadora-con-bandeja-deslizable-soporta-hasta-30-kg-207690-negro-manhattan-207690/00076662320769",description:"Escritorio compacto negro con bandeja deslizable. Precio guardado de tu captura; puede cambiar.",specs:["Modelo 207690","Diseño compacto","Bandeja deslizable"],notes:"",priority:"medium",status:"pending",added:"2026-12-14",images:["https://i5.walmartimages.com/asr/205d4249-6b22-4ec1-9e2e-8bb0959b604d.9486f5e295cfece3a46e467146340e44.jpeg?odnBg=FFFFFF&odnHeight=612&odnWidth=612"],collections:["setup"],accent:"silver"},
  {id:"jurassic-park",title:"Jurassic Park · Michael Crichton",category:"Lectura",store:"Penguin Random House",price:287.98,originalPrice:459,shipping:"FULL",url:"https://www.mercadolibre.com.mx/jurassic-park-de-crichton-michael-serie-bestseller-vol-00-editorial-debolsillo-tapa-blanda-edicion-10-en-espanol-2018/p/MLM21125212",description:"Edición de bolsillo en español de Jurassic Park, de Michael Crichton. Precio y descuento guardados de tu captura; pueden cambiar.",specs:["Autor: Michael Crichton","Editorial: Debolsillo","Formato: tapa blanda"],notes:"",priority:"medium",status:"pending",added:"2026-12-14",images:["https://http2.mlstatic.com/D_Q_NP_649203-MLA113308723895_062026-O.webp"],collections:["books"],accent:"rose"},
  {id:"macario",title:"Macario · B. Traven",category:"Lectura",store:"Debolsillo",price:199,shipping:"Envío gratis",url:"https://www.sanborns.com.mx/producto/847127/macario",description:"Novela Macario, de B. Traven. Precio guardado de tu captura; puede cambiar.",specs:["Autor: B. Traven","Editorial: Debolsillo","Formato: tapa blanda"],notes:"",priority:"medium",status:"pending",added:"2026-12-14",images:["https://resources.sanborns.com.mx/imagenes-sanborns-ii/1200/9786073869102.jpg"],collections:["books"],accent:"olive"},
  {id:"dinosaurios",title:"Dinosaurios y vida prehistórica · La guía visual",category:"Lectura",store:"Librerías Gandhi",price:990,shipping:"Envío gratis · FULL",url:"https://www.papeleriadelpaseo.com/products/9780241470282",description:"Guía visual sobre animales prehistóricos. Precio guardado de tu captura; puede cambiar.",specs:["Título: Dinosaurios y vida prehistórica","Guía visual ilustrada"],notes:"",priority:"medium",status:"pending",added:"2026-12-14",images:["https://www.papeleriadelpaseo.com/cdn/shop/files/DK7028A.jpg?v=1777571317&width=3840"],collections:["books"],accent:"olive"},
  {id:"luz-lectura-timer",title:"Luz LED para leer libros con cronómetro y brillo regulable",category:"Iluminación",store:"Mercado Libre",price:194.92,originalPrice:397.80,shipping:"FULL",url:"",description:"Luz LED de lectura con temporizador y ajuste de brillo. Precio y descuento guardados de tu captura; pueden cambiar.",specs:["Iluminación LED","Temporizador","Brillo regulable"],notes:"",priority:"medium",status:"pending",added:"2026-12-14",images:["https://media.s-bol.com/g43D6V6vnGKr/GZY49My/550x550.jpg"],collections:["setup"],accent:"silver"},
  {id:"luz-clip-360",title:"Luz LED con clip de 360° para leer libros · recargable",category:"Iluminación",store:"Mercado Libre",price:128,originalPrice:298,shipping:"FULL",url:"https://www.claroshop.com/producto/801693/lampara-recargable-de-lectura-portatil-flexible-360-redlemon",description:"Lámpara LED de lectura con clip y brazo flexible. Precio y descuento guardados de tu captura; pueden cambiar.",specs:["Clip de sujeción","Brazo flexible de 360°","Recargable"],notes:"",priority:"medium",status:"pending",added:"2026-12-14",images:["https://resources.claroshop.com/medios-plazavip/mkt/6062602977e81_02jpg.jpg?qlty=75&scale=500"],collections:["setup"],accent:"silver"},
  {id:"moby-dick",title:"Moby Dick · Herman Melville · versión abreviada",category:"Lectura",store:"AMS Libros",price:42.14,originalPrice:49,shipping:"FULL",url:"https://pocketbook.es/moby-dick-9788499920238",description:"Edición de Moby Dick, de Herman Melville. La captura indica versión abreviada. Precio y descuento guardados; pueden cambiar.",specs:["Autor: Herman Melville","Versión abreviada según la ficha guardada"],notes:"",priority:"medium",status:"pending",added:"2026-12-14",images:["https://pocketbook.es/media/catalog/product/4/7/47c70a5c2f4868b4.jpg"],collections:["books"],accent:"blue"},
  {id:"barra-gym",title:"Barra gym multifuncional uso rudo 8 en 1",category:"Entrenamiento",store:"SIGNA",price:764,originalPrice:1499,shipping:"Envío gratis · FULL",url:"https://www.mercadolibre.com.mx/barras-ejercicios-8-en-1-dominadas-pared-gym-multifuncional/up/MLMU3793167526",description:"Estación multifuncional para ejercicios en casa. Precio y descuento guardados de tu captura; pueden cambiar.",specs:["Estructura multifuncional","Agarres acolchados","Requiere instalación segura"],notes:"",priority:"medium",status:"pending",added:"2026-12-14",images:["https://http2.mlstatic.com/D_NQ_NP_991895-MLM106479177758_022026-O.webp"],collections:["fitness"],accent:"rose"},
  {id:"sobre-felicidad",title:"Sobre la felicidad · Séneca",category:"Lectura",store:"Penguin Clásicos",price:299,shipping:"Envío gratis",url:"",description:"Libro de Séneca de la colección Penguin Clásicos. Precio guardado de tu captura; puede cambiar.",specs:["Autor: Séneca","Colección: Penguin Clásicos"],notes:"",priority:"medium",status:"pending",added:"2026-12-14",images:["https://colombia.tiendateatral.com/41305-large_default/libro-sobre-la-felicidad.jpg"],collections:["books"],accent:"rose"},
  {id:"arte-razon",title:"El arte de tener razón · Arthur Schopenhauer",category:"Lectura",store:"Penguin Random House",price:99,shipping:"FULL",url:"https://happybooks.com.co/products/libro-el-arte-de-tener-razon-arthur-schopenhauer-9789585573512",description:"Libro de Arthur Schopenhauer de la colección Penguin Clásicos. Precio guardado de tu captura; puede cambiar.",specs:["Autor: Arthur Schopenhauer","Colección: Penguin Clásicos"],notes:"",priority:"medium",status:"pending",added:"2026-12-14",images:["https://happybooks.com.co/cdn/shop/files/7_a526bb46-9331-42d5-8af0-0164baf56214.jpg?v=1751116955"],collections:["books"],accent:"rose"},
  {id:"fin-ansiedad",title:"El fin de la ansiedad · Gio Zararri",category:"Lectura",store:"Mercado Libre",price:299,shipping:"Envío gratis",url:"https://www.panamericana.com.co/el-fin-de-la-ansiedad-590678/p",description:"Libro de Gio Zararri. Precio guardado de tu captura; puede cambiar.",specs:["Autor: Gio Zararri"],notes:"",priority:"medium",status:"pending",added:"2026-12-14",images:["https://panamericana.vtexassets.com/arquivos/ids/339929/el-fin-de-la-ansiedad-9789585232150.jpg?v=637088271151230000"],collections:["books"],accent:"blue"}
];
const collections:Collection[] = [
  {id:"setup",name:"Setup y tecnología",description:"Accesorios y muebles para mejorar tu espacio de estudio y computadora.",category:"Tecnología",image:"https://http2.mlstatic.com/D_NQ_NP_635315-MLM69624717471_052023-O.webp",theme:"collection-desk"},
  {id:"maker",name:"Mi laboratorio maker",description:"Electrónica y componentes para experimentar con Arduino.",category:"Proyectos",image:"https://img.kwcdn.com/product/Fancyalgo/VirtualModelMatting/2a4628c59d430bd3fff39dfe8b9ca20b.jpg",theme:"collection-creative"},
  {id:"books",name:"Biblioteca personal",description:"Novelas, clásicos, filosofía y libros por leer.",category:"Lectura",image:"https://http2.mlstatic.com/D_Q_NP_649203-MLA113308723895_062026-O.webp",theme:"collection-daily"},
  {id:"fitness",name:"Entrenamiento",description:"Equipo para actividad física en casa.",category:"Entrenamiento",image:"https://http2.mlstatic.com/D_NQ_NP_991895-MLM106479177758_022026-O.webp",theme:"collection-creative"}
];
const categories=["Todo","Tecnología","Maker","Escritorios","Lectura","Iluminación","Entrenamiento"];
const storageKey="wishlist.products.v2";
const price=(value:number)=>new Intl.NumberFormat("es-MX",{style:"currency",currency:"MXN",maximumFractionDigits:2}).format(value);
const discount=(p:Product)=>p.originalPrice&&p.originalPrice>p.price?Math.round((1-p.price/p.originalPrice)*100):0;

function productTheme(p:Product):string {
  const themes:Record<string,string>={
    "fan-laptop":"gaming-fan",
    "cable-usb-zcgo":"usb-cable",
    "kit-rfid-r3":"maker-lab",
    "desk-l":"desk-marble",
    "desk-manhattan":"desk-compact",
    "jurassic-park":"dinosaur-park",
    "macario":"forest-book",
    "dinosaurios":"prehistoric",
    "luz-lectura-timer":"reading-light",
    "luz-clip-360":"clip-light",
    "moby-dick":"whale",
    "barra-gym":"strength",
    "sobre-felicidad":"stoic",
    "arte-razon":"philosophy",
    "fin-ansiedad":"calm"
  };
  return themes[p.id]??"studio";
}

function ProductScene({product}:{product:Product}){
  const theme=productTheme(product);
  return <span className={`product-scene product-scene--${theme}`} aria-hidden="true">
    {theme==="whale"&&<>
      <span className="scene-stars"/><span className="scene-water scene-water--one"/><span className="scene-water scene-water--two"/>
      <svg className="scene-art scene-whale" viewBox="0 0 220 130">
        <path className="whale-tail" d="M43 72 C25 61 18 45 8 39 C13 57 20 69 35 77 C19 83 11 96 7 109 C25 98 40 91 53 89"/>
        <path className="whale-body" d="M37 73 C56 48 100 39 146 48 C165 52 179 48 193 37 C190 50 181 60 171 67 C183 70 197 71 212 67 C198 80 181 86 161 83 C135 103 82 105 52 91 C43 87 38 81 37 73Z"/>
        <path className="whale-fin" d="M105 87 C113 95 126 104 141 106 C133 94 126 86 117 81Z"/>
        <path className="whale-eye" d="M174 61a2.5 2.5 0 1 0 .1 0"/>
        <path className="whale-water" d="M76 48 Q86 31 98 25 M90 47 Q101 35 109 31"/>
      </svg>
      <i className="scene-bubble bubble-one"/><i className="scene-bubble bubble-two"/><i className="scene-bubble bubble-three"/>
      <span className="scene-caption">NORTH ATLANTIC · 1851</span>
    </>}
    {theme==="gaming-fan"&&<>
      <span className="scene-grid"/><svg className="scene-art scene-fans" viewBox="0 0 240 130">
        {[55,120,185].map((x)=><g key={x} transform={`translate(${x} 65)`}><circle r="31" className="fan-ring"/><g className="fan-rotor"><path d="M0 -5 C-7 -20 -4 -28 3 -26 C12 -20 9 -9 4 -2Z M5 0 C20 -7 28 -4 26 3 C20 12 9 9 2 4Z M0 5 C7 20 4 28 -3 26 C-12 20 -9 9 -4 2Z M-5 0 C-20 7 -28 4 -26 -3 C-20 -12 -9 -9 -2 -4Z" className="fan-blades"/></g><circle r="5" className="fan-hub"/></g>)}
      </svg><span className="scene-caption">COOLING SYSTEM · 6 FANS</span>
    </>}
    {theme==="usb-cable"&&<>
      <svg className="scene-art scene-cable" viewBox="0 0 300 130"><path className="cable-path" d="M-10 104 C35 104 25 24 90 24 S145 112 200 88 S250 19 310 29"/><path className="cable-highlight" d="M-10 104 C35 104 25 24 90 24 S145 112 200 88 S250 19 310 29"/><circle className="electric-pulse" r="5"><animateMotion dur="3.5s" repeatCount="indefinite" path="M-10 104 C35 104 25 24 90 24 S145 112 200 88 S250 19 310 29"/></circle></svg>
      <span className="scene-spark spark-one">＋</span><span className="scene-spark spark-two">＋</span><span className="scene-caption">USB 3.0 · DATA LINK</span>
    </>}
    {theme==="maker-lab"&&<>
      <svg className="scene-art scene-circuit" viewBox="0 0 300 150"><path d="M5 30H65V65H120V20H190 M22 130H88V100H145V130H270 M150 65H225V92H295 M70 5V30 M225 92V145 M190 20V5 M120 65V90" className="circuit-trace"/>{[[65,30],[120,65],[190,20],[88,100],[145,130],[225,92],[270,130]].map(([x,y],i)=><circle key={i} cx={x} cy={y} r="4" className="circuit-node" style={{animationDelay:`${i*.25}s`}}/>)}</svg><span className="scene-caption">MAKER LAB · PROTOTYPE 01</span>
    </>}
    {(theme==="desk-marble"||theme==="desk-compact")&&<>
      <svg className="scene-art scene-desk" viewBox="0 0 280 140"><path d="M20 58H258L245 73H33Z M45 73V125 M230 73V125 M78 73V112 M202 73V112" className="desk-lines"/><path d="M177 58V22L195 10L212 22V58 M194 10V3" className="desk-lamp-line"/><path d="M180 28L208 28L232 58H168Z" className="desk-light"/></svg><span className="scene-caption">{theme==="desk-marble"?"STUDIO · MARBLE FINISH":"WORKSPACE · COMPACT SERIES"}</span>
    </>}
    {theme==="dinosaur-park"&&<>
      <svg className="scene-art scene-dino" viewBox="0 0 260 150"><path className="dino-silhouette" d="M87 112L97 90L91 65L104 43L127 37L138 24L150 31L157 48L179 55L194 72L187 81L170 75L160 90L166 122L153 122L145 92L125 92L119 124L105 124L109 89L96 104Z"/><path className="dino-tail" d="M96 69L53 48L20 55L56 64L91 86Z"/><path className="jungle-leaf" d="M0 120Q35 75 72 118Q33 106 0 120 M205 15Q238 32 255 4Q248 39 205 15"/></svg><span className="scene-mist"/><span className="scene-caption">ISLA NUBLAR · RESTRICTED AREA</span>
    </>}
    {theme==="forest-book"&&<>
      <svg className="scene-art scene-forest" viewBox="0 0 260 145"><path d="M15 145V45L36 13L58 45V145 M55 145V66L77 35L98 66V145 M178 145V55L200 18L222 55V145 M215 145V78L236 48L258 78V145" className="forest-tree"/><path d="M0 126Q45 105 88 125T175 124T260 120" className="forest-ground"/></svg><i className="firefly firefly-one"/><i className="firefly firefly-two"/><i className="firefly firefly-three"/><span className="scene-caption">UN CUENTO ENTRE SOMBRAS</span>
    </>}
    {theme==="prehistoric"&&<>
      <svg className="scene-art scene-prehistoric" viewBox="0 0 280 145"><path d="M0 125L45 68L81 100L127 30L176 94L211 59L280 125Z" className="prehistoric-mountains"/><path d="M102 30L127 13L151 30" className="volcano-smoke"/><path d="M126 32L118 59L132 55L126 78L148 47L136 50L143 33Z" className="volcano-lava"/><g className="footprints"><ellipse cx="196" cy="112" rx="6" ry="10"/><ellipse cx="215" cy="126" rx="6" ry="10"/><ellipse cx="238" cy="113" rx="6" ry="10"/></g></svg><span className="scene-caption">MESOZOIC ERA · FIELD GUIDE</span>
    </>}
    {(theme==="reading-light"||theme==="clip-light")&&<>
      <span className="lamp-halo"/><svg className="scene-art scene-lamp" viewBox="0 0 250 145"><path d={theme==="reading-light"?"M120 130L144 87L118 49L145 18":"M55 130L92 102L103 55L155 30"} className="lamp-arm"/><path d={theme==="reading-light"?"M132 12L166 20L151 47L119 39Z":"M141 16L179 24L164 46L132 38Z"} className="lamp-shade"/><path d="M110 130H166" className="lamp-base"/><path d="M116 45L180 66L203 116L88 116Z" className="lamp-beam"/></svg><span className="scene-caption">{theme==="reading-light"?"READING MODE · TIMER ON":"FLEX ARM · 360° LIGHT"}</span>
    </>}
    {theme==="whale"&&null}
    {theme==="strength"&&<>
      <svg className="scene-art scene-strength" viewBox="0 0 280 130"><path d="M25 47V83 M42 35V95 M57 25V105 M223 25V105 M238 35V95 M255 47V83 M57 65H223" className="barbell"/><circle cx="140" cy="65" r="37" className="strength-ring"/><path d="M140 43V87 M118 65H162" className="strength-cross"/></svg><span className="scene-caption">TRAINING · 8 IN 1</span>
    </>}
    {theme==="stoic"&&<>
      <svg className="scene-art scene-stoic" viewBox="0 0 240 145"><path d="M120 123C64 102 43 60 55 22C92 30 114 66 120 123 M120 123C176 102 197 60 185 22C148 30 126 66 120 123" className="laurel"/><path d="M120 123V24" className="laurel-stem"/></svg><span className="scene-caption">STOIC PHILOSOPHY · SENECA</span>
    </>}
    {theme==="philosophy"&&<>
      <svg className="scene-art scene-quill" viewBox="0 0 240 145"><path d="M76 126Q100 85 157 18Q179 5 199 16Q185 63 115 103L76 126Z" className="quill-feather"/><path d="M76 126L162 42 M90 108L87 76 M110 88L119 54 M130 68L151 35" className="quill-lines"/><path d="M48 132H192" className="quill-ink"/></svg><span className="scene-caption">THINK · QUESTION · REASON</span>
    </>}
    {theme==="calm"&&<>
      <span className="calm-orbit calm-orbit--one"/><span className="calm-orbit calm-orbit--two"/><span className="calm-orbit calm-orbit--three"/><span className="scene-caption">PAUSA · RESPIRA · CONTINÚA</span>
    </>}
  </span>;
}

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
  const featured=products.find(p=>p.id==="kit-rfid-r3")??products[0];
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
            {filtered.length?<div className="product-grid">{filtered.map((p,i)=><motion.article className={`product-card product-card--${p.accent} product-card--theme-${productTheme(p)}`} key={p.id} layout initial={{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.25,delay:i*.03}}>
              <button className="card-open" onClick={()=>open(p.id)}><ProductVisual product={p} className="card-image"/><ProductScene product={p}/><span className="card-content"><span className="card-topline"><span>{p.category}</span><span className="card-badges">{discount(p)>0&&<b>-{discount(p)}%</b>}<i>{p.status==="owned"?"Conseguido":p.status==="discarded"?"Descartado":"Pendiente"}</i></span></span><span className="card-copy"><strong>{p.title}</strong><span className="card-store">{p.store}</span><span className="card-description">{p.description}</span></span><span className="card-bottom"><span className="card-price">{price(p.price)}{p.originalPrice&&<del>{price(p.originalPrice)}</del>}</span><span className="card-shipping">{p.shipping||"Envío por confirmar"}</span><span className="card-arrow"><ArrowUpRight size={16}/></span></span></span></button>
              <button className="card-share" onClick={()=>void share(p)} aria-label="Compartir producto"><Share2 size={14}/></button>
            </motion.article>)}</div>:<div className="empty-state"><Search size={24}/><h3>No encontramos resultados</h3><p>Prueba otra palabra o limpia los filtros.</p><button className="text-button" onClick={()=>{setQuery("");setCategory("Todo");setCollection(null);setStatus("all");setPriority("all");}}>Limpiar búsqueda <ArrowRight size={15}/></button></div>}
          </section>
          <section className="collections-preview"><div className="section-heading compact-heading"><div><div className="eyebrow"><span className="eyebrow-line"/>ORDEN CON INTENCIÓN</div><h2>Colecciones para cada idea</h2></div><button className="text-button" onClick={()=>setView("collections")}>Ver todas <ArrowRight size={15}/></button></div><div className="collection-grid">{collections.map((c,i)=><motion.button className={`collection-card ${c.theme}`} key={c.id} onClick={()=>{setCollection(c.id);setCategory("Todo");setView("catalog");}} whileHover={{y:-4}}><img src={c.image} alt="" loading="lazy"/><span className="collection-number">0{i+1} / COLECCIÓN</span><span className="collection-gradient"/><span className="collection-content"><span>{c.category}</span><strong>{c.name}</strong><small>{c.description}</small></span><span className="collection-arrow"><ArrowUpRight size={17}/></span></motion.button>)}</div></section>
        </>:<section className="collections-page"><div className="collections-page-heading"><div className="eyebrow"><span className="eyebrow-line"/>TUS UNIVERSOS</div><h1>Una idea lleva<br/><em>a otra.</em></h1><p>Reúne tus productos por proyectos, momentos o cualquier tema que te guste.</p></div><div className="collection-grid collection-grid--large">{collections.map((c,i)=><motion.button className={`collection-card ${c.theme}`} key={c.id} onClick={()=>{setCollection(c.id);setCategory("Todo");setView("catalog");}} whileHover={{y:-5}}><img src={c.image} alt="" loading="lazy"/><span className="collection-number">0{i+1} / COLECCIÓN</span><span className="collection-gradient"/><span className="collection-content"><span>{c.category} · {products.filter(p=>p.collections.includes(c.id)).length} objetos</span><strong>{c.name}</strong><small>{c.description}</small></span><span className="collection-arrow"><ArrowUpRight size={17}/></span></motion.button>)}<button className="collection-create" onClick={()=>setToast("El editor de colecciones será el siguiente módulo")}><span><Plus size={22}/></span><strong>Crear una colección</strong><small>Organiza tus ideas a tu manera.</small></button></div></section>}
        <footer className="footer"><span className="footer-brand">wishlist<span>.</span></span><span>Un lugar para las cosas que te inspiran.</span><span>HECHO CON INTENCIÓN · 2026</span></footer>
      </main>
    </div>

    <AnimatePresence>{selected&&<motion.div className="detail-backdrop" initial={{opacity:0}} animate={{opacity:1}} exit={{opacity:0}} onClick={close}><motion.section className={`detail-panel detail-theme--${selected.accent}`} initial={{x:"4%",opacity:.7}} animate={{x:0,opacity:1}} exit={{x:"4%",opacity:.7}} transition={{type:"spring",stiffness:270,damping:28}} onClick={e=>e.stopPropagation()}>
      <div className="detail-topbar"><button className="back-button" onClick={close}><ArrowLeft size={16}/> Volver al catálogo</button><div><span>WISHLIST / FICHA DE PRODUCTO</span><button className="icon-button" onClick={()=>void share(selected)} aria-label="Compartir"><Share2 size={16}/></button><button className="icon-button" onClick={close} aria-label="Cerrar"><X size={18}/></button></div></div>
      <div className="detail-content"><div className="detail-gallery"><div className="detail-main-image">{selected.images[imageIndex]?<img src={selected.images[imageIndex]} alt={selected.title}/>:<Sparkles size={34}/>}<button className="zoom-button" onClick={()=>setZoom(true)}><ZoomIn size={15}/> Ampliar</button><span className="gallery-counter">{String(imageIndex+1).padStart(2,"0")} / {String(selected.images.length).padStart(2,"0")}</span></div>
        {selected.images.length>1&&<div className="gallery-thumbnails">{selected.images.map((src,i)=><button className={i===imageIndex?"thumbnail active":"thumbnail"} key={src} onClick={()=>setImageIndex(i)}><img src={src} alt={`Vista ${i+1}`}/></button>)}</div>}
        <div className="gallery-note"><CircleHelp size={14}/> La vista 360° se habilitará cuando la ficha tenga una secuencia de imágenes preparada.</div>
      </div><div className="detail-info"><div className="eyebrow"><span className="eyebrow-line"/>{selected.category.toUpperCase()}</div><h1>{selected.title}</h1><div className="detail-store">{selected.store} · Agregado el {new Date(selected.added).toLocaleDateString("es-MX",{day:"numeric",month:"long",year:"numeric"})}</div>
        <div className="detail-price"><strong>{price(selected.price)}</strong>{selected.originalPrice&&<del>{price(selected.originalPrice)}</del>}{discount(selected)>0&&<span>-{discount(selected)}%</span>}</div>
        <p className="detail-description">{selected.description||"Todavía no hay una descripción para este producto."}</p>
        <div className="detail-controls"><label>Estado<select value={selected.status} onChange={e=>update(selected.id,{status:e.target.value as Status})}><option value="pending">Pendiente</option><option value="owned">Conseguido</option><option value="discarded">Descartado</option></select></label><label>Prioridad<select value={selected.priority} onChange={e=>update(selected.id,{priority:e.target.value as Priority})}><option value="high">Alta</option><option value="medium">Media</option><option value="low">Baja</option></select></label></div>
        <div className="detail-data"><div><span>INFORMACIÓN DE ENVÍO</span><strong>{selected.shipping||"Por confirmar"}</strong></div><div><span>TIENDA</span><strong>{selected.store||"Por confirmar"}</strong></div><div><span>PRECIO ACTUAL</span><strong>{price(selected.price)}</strong></div><div><span>PRIORIDAD</span><strong>{selected.priority==="high"?"Alta":selected.priority==="medium"?"Media":"Baja"}</strong></div></div>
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

/* ============================================
   AURA ESTUDIO — App Logic v4
   Full rebuild: new prices, direct nav,
   no floating bar, letterhead PDF
   ============================================ */

// ========== STATE ==========
const App = {
  screen: 'welcome',
  flow: null,
  cart: [],
  uploadedFile: null,
  delivery: 'standard',
  client: { name:'', email:'', phone:'', notes:'' },
  order: null,
  premiumService: null,
  prices: null
};

// ========== SERVICE NAMES ==========
const SVC = {
  'impresion-digital':'Impresión Digital',
  'stickers':'Stickers / Vinilo',
  'tarjetas':'Tarjetas Personales',
  'flyers':'Folletos / Flyers',
  'vinilos':'Vinilo Vehicular / Vidrieras',
  'lonas':'Lonas & Banners',
  'espacios-fachadas':'Espacios & Fachadas',
  'carteleria-luminica':'Cartelería Lumínica'
};

// ========== PREMIUM SERVICES ==========
const PREMIUM_SVC = {
  'identidad-marca':{
    name:'Identidad de Marca', icon:'fa-palette',
    desc:'Creamos tu logo, paleta de colores, tipografías y sistema visual completo. Incluye manual de marca, versiones del logo, y aplicaciones básicas. Es la base para que tu marca comunique profesionalismo y coherencia en cada punto de contacto.',
    items:['Logo principal + versiones','Paleta de colores definida','Tipografías primaria y secundaria','Manual de uso de marca','Papelería básica (tarjeta, membrete)']
  },
  'diseno-grafico':{
    name:'Diseño Gráfico Comercial', icon:'fa-pen-ruler',
    desc:'Diseñamos flyers, posts para redes sociales, presentaciones corporativas y todo el material promocional que necesitás para comunicar tu negocio con claridad y atractivo visual.',
    items:['Diseño de flyers y folletos','Posts para redes sociales','Presentaciones corporativas','Catálogos digitales','Adaptaciones multi-formato']
  },
  'carteleria-senaletica':{
    name:'Cartelería & Señalética', icon:'fa-signs-post',
    desc:'Diseñamos carteles, señalización interior y exterior, y sistemas de wayfinding que guían a tu público mientras refuerzan tu identidad de marca en cada espacio.',
    items:['Cartelería exterior e interior','Señalética y wayfinding','Diseño de ploteos','Adaptación a normativas','Producción e instalación']
  },
  'espacios-fachadas-premium':{
    name:'Espacios & Fachadas', icon:'fa-building',
    desc:'Transformamos tu local en una experiencia de marca. Diseñamos fachadas, vidrieras y ambientaciones interiores que comunican tu identidad desde el primer contacto visual.',
    items:['Diseño integral de fachadas','Interiorismo y ambientación visual','Propuestas de ploteo y vinilado','Renders y visualizaciones 3D','Coordinación con proveedores']
  },
  'automatismos-ia':{
    name:'Automatismos & Herramientas IA', icon:'fa-robot',
    desc:'Creamos plantillas automatizadas y herramientas con inteligencia artificial que agilizan tu producción de contenido, manteniendo la coherencia visual de tu marca.',
    items:['Plantillas editables de marca','Automatización de contenido','Herramientas IA personalizadas','Templates para redes sociales','Guías de uso y capacitación']
  }
};

// ========== STATUS ==========
const STATUS = {
  'received':{ label:'Pedido recibido', emoji:'🟢', cls:'status-received' },
  'production':{ label:'En producción', emoji:'🟡', cls:'status-production' },
  'review':{ label:'Revisión interna', emoji:'🔵', cls:'status-review' },
  'ready':{ label:'Listo para entrega', emoji:'🟠', cls:'status-ready' },
  'completed':{ label:'Finalizado', emoji:'✅', cls:'status-completed' }
};
const STATUS_ORDER = ['received','production','review','ready','completed'];

// ========== THEME ==========
function setTheme(t) {
  document.body.className = 'theme-' + t;
  document.querySelectorAll('.theme-toggle button').forEach(b => b.classList.remove('active'));
  const btn = document.querySelector(`.theme-toggle button[onclick="setTheme('${t}')"]`);
  if (btn) btn.classList.add('active');
  localStorage.setItem('aura-theme', t);
}
(function initTheme() {
  const saved = localStorage.getItem('aura-theme');
  if (saved) setTheme(saved);
})();

// ========== NAVIGATION ==========
function navigateTo(id) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const el = document.getElementById('screen-' + id);
  if (el) { el.classList.add('active'); App.screen = id; window.scrollTo({top:0,behavior:'smooth'}); }
  if (id === 'delivery') updateDeliveryPrices();
  if (id === 'admin') { loadAdminOrders(); loadAdminPrices(); }
  if (id === 'express') updateTotalBlock();
}

function resetApp() {
  App.cart = []; App.uploadedFile = null; App.delivery = 'standard';
  App.client = {name:'',email:'',phone:'',notes:''};
  App.order = null;
  navigateTo('welcome');
}

// ========== DIRECT NAVIGATION: click card → go to configurator ==========
function selectExpressAndGo(el) {
  // Highlight card briefly
  document.querySelectorAll('.service-card').forEach(c => c.classList.remove('selected'));
  el.classList.add('selected');
  App.flow = 'express';
  // Go directly to configurator
  showConfigurator(el.dataset.service);
}

function selectPremiumAndGo(key) {
  // Go directly to premium detail
  showPremiumDetail(key);
}

// ========== PREMIUM DETAIL ==========
function showPremiumDetail(key) {
  const svc = PREMIUM_SVC[key];
  if (!svc) return;
  App.premiumService = key;
  const cont = document.getElementById('premium-detail-content');
  cont.innerHTML = `
    <div style="text-align:center;margin-bottom:32px;">
      <div style="width:64px;height:64px;border-radius:50%;background:var(--gold-light);display:flex;align-items:center;justify-content:center;margin:0 auto 16px;">
        <i class="fas ${svc.icon}" style="font-size:28px;color:var(--gold);"></i>
      </div>
      <h2 style="font-size:clamp(22px,3.5vw,30px);font-weight:800;margin-bottom:8px;">${svc.name}</h2>
      <div class="aura-divider"></div>
    </div>
    <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:16px;padding:28px;margin-bottom:24px;">
      <p style="font-size:15px;color:var(--text-secondary);line-height:1.7;margin-bottom:20px;">${svc.desc}</p>
      <h4 class="section-title" style="margin-bottom:12px;">Incluye:</h4>
      <ul style="list-style:none;padding:0;">
        ${svc.items.map(i => `<li style="padding:8px 0;border-bottom:1px solid var(--border-light);font-size:14px;color:var(--text-secondary);display:flex;align-items:center;gap:10px;"><i class="fas fa-check-circle" style="color:var(--gold);font-size:14px;"></i>${i}</li>`).join('')}
      </ul>
    </div>
    <div style="display:flex;gap:14px;justify-content:center;flex-wrap:wrap;">
      <button class="btn btn-outline" onclick="navigateTo('premium')"><i class="fas fa-arrow-left"></i> Volver</button>
      <button class="btn btn-gold btn-lg" onclick="openPremiumConsultModal('${key}')">Consulta de Estrategia <i class="fab fa-whatsapp"></i></button>
    </div>
  `;
  navigateTo('premium-detail');
}

function openPremiumConsultModal(key) {
  App.premiumService = key;
  const svc = PREMIUM_SVC[key];
  document.getElementById('premium-modal-service-name').textContent = svc ? svc.name : key;
  document.getElementById('modal-premium-consult').classList.add('active');
}

function closePremiumModal() { document.getElementById('modal-premium-consult').classList.remove('active'); }

function submitPremiumConsultation() {
  const n=document.getElementById('premium-name').value.trim();
  const e=document.getElementById('premium-email').value.trim();
  const p=document.getElementById('premium-phone').value.trim();
  const m=document.getElementById('premium-message').value.trim();
  if(!n||!e||!p){showToast('Completá todos los campos obligatorios','error');return;}
  const svc=PREMIUM_SVC[App.premiumService]||{name:App.premiumService};
  const msg=encodeURIComponent(`🔺 *AURA ESTUDIO — Consulta Premium*\n\n👤 *Cliente:* ${n}\n📧 *Email:* ${e}\n📱 *Teléfono:* ${p}\n\n🎯 *Servicio:* ${svc.name}\n\n💬 *Mensaje:*\n${m}\n\n_Enviado desde AURA ESTUDIO_`);
  window.open(`https://wa.me/5492923691061?text=${msg}`,'_blank');
  closePremiumModal();
  showToast('¡Consulta enviada!','success');
}

// ========== FILE UPLOAD ==========
function handleFileUpload(e) {
  const f=e.target.files[0]; if(!f)return;
  if(f.size>50*1024*1024){showToast('Archivo supera 50MB','error');return;}
  App.uploadedFile=f;
  document.getElementById('upload-status').textContent=f.name;
  document.getElementById('upload-status').style.color='var(--success)';
  const z=document.getElementById('upload-zone');
  z.innerHTML=`<div style="display:flex;align-items:center;gap:14px;justify-content:center;"><i class="fas fa-file-circle-check" style="font-size:28px;color:var(--success);"></i><div style="text-align:left;"><p style="font-weight:600;">${f.name}</p><p style="font-size:12px;color:var(--text-muted);">${fmtSize(f.size)}</p></div><button class="btn btn-sm btn-outline" onclick="event.stopPropagation();removeFile();"><i class="fas fa-trash-alt"></i></button></div>`;
  showToast('Archivo cargado','success');
}

function removeFile(){
  App.uploadedFile=null;
  document.getElementById('file-input').value='';
  document.getElementById('upload-status').textContent='Pendiente';
  document.getElementById('upload-status').style.color='var(--gold)';
  const z=document.getElementById('upload-zone');
  z.innerHTML=`<input type="file" id="file-input" accept=".pdf,.ai,.dxf,.svg,.eps,.png,.jpg" style="display:none;" onchange="handleFileUpload(event)"><i class="fas fa-file-arrow-up" style="font-size:42px;color:var(--gold-muted);margin-bottom:12px;"></i><p style="font-size:15px;color:var(--text-secondary);">Arrastra y suelta tu archivo aquí</p><button class="btn btn-outline btn-sm" style="margin-top:14px;" onclick="event.stopPropagation();document.getElementById('file-input').click();">Examinar</button>`;
}

// ========== INIT ==========
document.addEventListener('DOMContentLoaded', () => {
  const z=document.getElementById('upload-zone');
  if(z){
    z.addEventListener('dragover',e=>{e.preventDefault();z.classList.add('dragover');});
    z.addEventListener('dragleave',()=>z.classList.remove('dragover'));
    z.addEventListener('drop',e=>{e.preventDefault();z.classList.remove('dragover');if(e.dataTransfer.files.length){document.getElementById('file-input').files=e.dataTransfer.files;handleFileUpload({target:{files:e.dataTransfer.files}});}});
  }
  handleHashRouting();
  window.addEventListener('hashchange', handleHashRouting);
  loadPricesFromAPI();
});

function handleHashRouting(){
  const h=location.hash.replace('#','');
  if(h.startsWith('tracking/')){
    const t=h.split('/')[1];
    if(t){
      // Support both tracking_token and order_number (AURA-XXXX) in URL
      navigateTo('tracking');
      loadTrackingByToken(t.replace('#',''));
    }
  } else if(h==='admin'){
    navigateTo('admin');
  } else if(h&&document.getElementById('screen-'+h)){
    navigateTo(h);
  }
}

// ========== LOGO PRELOAD FOR PDF ==========
let LOGO_BASE64 = null;
(function preloadLogo() {
  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = function() {
    try {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(img, 0, 0);
      LOGO_BASE64 = canvas.toDataURL('image/png');
    } catch(e) { console.warn('Logo preload failed for PDF'); }
  };
  img.src = 'images/logo-icon.png';
})();

// ========== PRICES FROM API ==========
async function loadPricesFromAPI() {
  try {
    const r = await fetch('tables/prices?limit=50');
    const d = await r.json();
    App.prices = {};
    (d.data||[]).forEach(p => { App.prices[p.service_key] = JSON.parse(p.config_json); });
  } catch(e) { console.warn('Prices API unavailable, using defaults'); App.prices = null; }
}

function getPrice(key) {
  if (App.prices && App.prices[key]) return App.prices[key];
  // ── UPDATED DEFAULT PRICES (v4) ──
  const defaults = {
    'impresion-digital': {
      // A4/A3 prices per unit
      precios: {
        'A4-simple':900, 'A4-doble':1400, 'A4-ilustracion-sf':1400, 'A4-ilustracion-df':2200,
        'A3-simple':2600, 'A3-doble':2900, 'A3-ilustracion-sf':4000, 'A3-ilustracion-df':4500
      },
      descuentoCada10: 0.15 // -15% cada 10 unidades
    },
    'stickers': {
      vinilo: {'5x5':250, '10x10':450, '15x15':700},
      domo: {'5x5':600, '10x10':1000, '15x15':1600},
      descuentos: {50:0.10, 100:0.20} // +50 uds -10%, +100 uds -20%
    },
    'tarjetas': {
      simple: {50:38000, 100:55000, 250:110000, 500:180000},
      premium: {50:55000, 100:75000, 250:140000, 500:220000}
    },
    'flyers': {
      '10x15': {
        '100-sf':35000, '100-df':48000, '250-sf':70000, '250-df':95000,
        '500-sf':120000, '500-df':165000, '1000-sf':210000, '1000-df':290000
      },
      '20x30': {
        '100-sf':75000, '100-df':95000, '250-sf':150000, '250-df':190000,
        '500-sf':260000, '500-df':330000, '1000-sf':460000, '1000-df':580000
      },
      recargos: {diptico:0.15, triptico:0.25}
    },
    'vinilos': {precioM2Corte:27000, precioM2Impreso:27000, instalacion:25000},
    'lonas': {precioM2:27000, portabanner:89000},
    'espacios-fachadas': {precioMetroLineal:270000},
    'carteleria-luminica': {precioMetroLineal:270000}
  };
  return defaults[key] || {};
}

// ========== CONFIGURATOR ==========
function showConfigurator(id) {
  const c = document.getElementById('config-form-container');
  const t = document.getElementById('config-title');
  const s = document.getElementById('config-subtitle');
  t.textContent = SVC[id]||id;
  let html = '';

  switch(id) {
    case 'impresion-digital':
      s.textContent = 'Tirajes cortos con calidad profesional. A mayor cantidad, menor precio unitario.';
      html=`
        <p style="font-size:12px;color:var(--gold);margin-bottom:16px;"><i class="fas fa-info-circle"></i> Precio por unidad. Cada 10 unidades, se reduce un 15% el precio final.</p>
        <div class="form-group"><label class="form-label">Tamaño y tipo</label>
          <select class="form-select" id="cfg-tipo-imp" onchange="updatePrice('${id}')">
            <option value="A4-simple">A4 — Simple Faz ($900)</option>
            <option value="A4-doble">A4 — Doble Faz ($1.400)</option>
            <option value="A4-ilustracion-sf">A4 — Ilustración Simple Faz ($1.400)</option>
            <option value="A4-ilustracion-df">A4 — Ilustración Doble Faz ($2.200)</option>
            <option value="A3-simple">A3 — Simple Faz ($2.600)</option>
            <option value="A3-doble">A3 — Doble Faz ($2.900)</option>
            <option value="A3-ilustracion-sf">A3 — Ilustración Simple Faz ($4.000)</option>
            <option value="A3-ilustracion-df">A3 — Ilustración Doble Faz ($4.500)</option>
          </select>
        </div>
        <div class="form-group"><label class="form-label">Cantidad de unidades</label><input type="number" class="form-input" id="cfg-cantidad" value="10" min="1" onchange="updatePrice('${id}')"></div>`;
      break;

    case 'stickers':
      s.textContent = 'Vinilo impreso y domo (resinado). Descuentos por volumen.';
      html=`
        <div class="form-group"><label class="form-label">Material</label>
          <select class="form-select" id="cfg-material" onchange="updatePrice('${id}')">
            <option value="vinilo">Vinilo impreso (sin domo)</option>
            <option value="domo">Domo (resinado)</option>
          </select>
        </div>
        <div class="form-group"><label class="form-label">Tamaño</label>
          <select class="form-select" id="cfg-tamano-st" onchange="updatePrice('${id}')">
            <option value="5x5">5×5 cm</option>
            <option value="10x10">10×10 cm</option>
            <option value="15x15">15×15 cm</option>
          </select>
        </div>
        <div class="form-group"><label class="form-label">Cantidad de unidades</label><input type="number" class="form-input" id="cfg-cantidad" value="50" min="1" onchange="updatePrice('${id}')"></div>
        <p style="font-size:12px;color:var(--gold);margin-top:8px;"><i class="fas fa-tag"></i> +50 unidades: -10% | +100 unidades: -20%</p>`;
      break;

    case 'tarjetas':
      s.textContent = 'La primera impresión tangible que dejás en cada encuentro profesional.';
      html=`<label class="form-label">Tipo de tarjeta</label>
      <div style="display:flex;flex-direction:column;gap:14px;margin-bottom:20px;">
        <div class="delivery-option selected" data-tipo="premium" onclick="selectTarjetaTipo('premium')">
          <h4 style="font-size:16px;font-weight:700;color:var(--gold);margin-bottom:4px;">PREMIUM</h4>
          <p style="font-size:12px;color:var(--text-muted);margin-bottom:8px;">Mejor papel + terminación superior. Presentación de alto impacto.</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;font-size:13px;">
            <span>50 uds → <strong>$55.000</strong></span>
            <span>100 uds → <strong>$75.000</strong></span>
            <span>250 uds → <strong>$140.000</strong></span>
            <span>500 uds → <strong>$220.000</strong></span>
          </div>
        </div>
        <div class="delivery-option" data-tipo="simple" onclick="selectTarjetaTipo('simple')">
          <h4 style="font-size:16px;font-weight:700;color:var(--gold);margin-bottom:4px;">SIMPLE</h4>
          <p style="font-size:12px;color:var(--text-muted);margin-bottom:8px;">Opción práctica, accesible y profesional.</p>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:4px;font-size:13px;">
            <span>50 uds → <strong>$38.000</strong></span>
            <span>100 uds → <strong>$55.000</strong></span>
            <span>250 uds → <strong>$110.000</strong></span>
            <span>500 uds → <strong>$180.000</strong></span>
          </div>
        </div>
      </div>
      <div class="form-group"><label class="form-label">Cantidad</label>
        <select class="form-select" id="cfg-cantidad" onchange="updatePrice('${id}')">
          <option value="50">50 unidades</option>
          <option value="100">100 unidades</option>
          <option value="250">250 unidades</option>
          <option value="500">500 unidades</option>
        </select>
      </div>
      <input type="hidden" id="cfg-tipo" value="premium">`;
      break;

    case 'flyers':
      s.textContent = 'Comunicación tangible de servicios y productos.';
      html=`<div class="form-group"><label class="form-label">Tamaño</label>
        <select class="form-select" id="cfg-tamano-fly" onchange="updatePrice('${id}')">
          <option value="10x15">10 × 15 cm</option>
          <option value="20x30">20 × 30 cm</option>
        </select>
      </div>
      <div class="form-group"><label class="form-label">Impresión</label>
        <select class="form-select" id="cfg-faz" onchange="updatePrice('${id}')">
          <option value="sf">Simple Faz</option>
          <option value="df">Doble Faz</option>
        </select>
      </div>
      <div class="form-group"><label class="form-label">Cantidad</label>
        <select class="form-select" id="cfg-cantidad" onchange="updatePrice('${id}')">
          <option value="100">100 unidades</option>
          <option value="250">250 unidades</option>
          <option value="500">500 unidades</option>
          <option value="1000">1.000 unidades</option>
        </select>
      </div>
      <div class="form-group"><label class="form-label">Plegado (solo 20×30)</label>
        <select class="form-select" id="cfg-plegado" onchange="updatePrice('${id}')">
          <option value="ninguno">Sin plegado</option>
          <option value="diptico">Díptico (+15%)</option>
          <option value="triptico">Tríptico (+25%)</option>
        </select>
      </div>`;
      break;

    case 'vinilos':
      s.textContent = 'Vinilo vehicular, vidrieras, corte e impreso.';
      html=`<div class="form-group"><label class="form-label">Tipo de vinilo</label>
        <select class="form-select" id="cfg-tipo-vin" onchange="updatePrice('${id}')">
          <option value="corte">Vinilo corte — $27.000/m²</option>
          <option value="impreso">Vinilo impreso — $27.000/m²</option>
        </select>
      </div>
      <div class="form-group"><label class="form-label">Metros cuadrados estimados</label><input type="number" class="form-input" id="cfg-m2" value="1" min="0.5" step="0.5" onchange="updatePrice('${id}')"></div>
      <div class="form-group"><label class="form-label">¿Incluir instalación?</label>
        <select class="form-select" id="cfg-instalacion" onchange="updatePrice('${id}')">
          <option value="no">No</option>
          <option value="si">Sí — desde $25.000</option>
        </select>
      </div>
      <p style="font-size:12px;color:var(--text-muted);margin-top:4px;"><i class="fas fa-info-circle" style="color:var(--gold);"></i> Precio final según complejidad de diseño. Este es un estimado base.</p>`;
      break;

    case 'lonas':
      s.textContent = 'Gran formato para eventos, ferias y exteriores.';
      html=`<div class="form-group"><label class="form-label">Metros cuadrados (m²)</label><input type="number" class="form-input" id="cfg-m2" value="1" min="0.5" step="0.5" onchange="updatePrice('${id}')"></div>
      <div class="form-group"><label class="form-label">¿Incluir Portabanner Metálico?</label>
        <select class="form-select" id="cfg-portabanner" onchange="updatePrice('${id}')">
          <option value="no">No</option>
          <option value="si">Sí — $89.000</option>
        </select>
      </div>
      <p style="font-size:12px;color:var(--gold);margin-top:8px;"><i class="fas fa-info-circle"></i> $27.000 por m² (material + impresión)</p>
      <p style="font-size:12px;color:var(--text-muted);margin-top:4px;">Consulte por estructuras metálicas adicionales.</p>`;
      break;

    case 'espacios-fachadas':
      s.textContent = 'Diseño integral de fachadas, interiorismo, ploteo y renders.';
      html=`<div style="background:var(--gold-light);border:1px solid var(--gold-border);border-radius:12px;padding:20px;margin-bottom:20px;">
        <h4 style="font-size:14px;font-weight:700;color:var(--gold);margin-bottom:10px;">Alcance del servicio</h4>
        <ul style="list-style:none;padding:0;font-size:13px;color:var(--text-secondary);">
          <li style="padding:4px 0;"><i class="fas fa-check" style="color:var(--gold);margin-right:8px;font-size:11px;"></i>Diseño integral de fachadas comerciales</li>
          <li style="padding:4px 0;"><i class="fas fa-check" style="color:var(--gold);margin-right:8px;font-size:11px;"></i>Interiorismo y ambientación visual</li>
          <li style="padding:4px 0;"><i class="fas fa-check" style="color:var(--gold);margin-right:8px;font-size:11px;"></i>Propuestas de ploteo y vinilado</li>
          <li style="padding:4px 0;"><i class="fas fa-check" style="color:var(--gold);margin-right:8px;font-size:11px;"></i>Renders y visualizaciones 3D</li>
          <li style="padding:4px 0;"><i class="fas fa-check" style="color:var(--gold);margin-right:8px;font-size:11px;"></i>Coordinación con proveedores</li>
        </ul>
      </div>
      <div class="form-group"><label class="form-label">Metros lineales de fachada</label><input type="number" class="form-input" id="cfg-ml" value="1" min="1" step="1" onchange="updatePrice('${id}')"></div>
      <p style="font-size:12px;color:var(--gold);margin-top:8px;"><i class="fas fa-info-circle"></i> Inversión inicial desde $270.000 por metro lineal de fachada</p>
      <p style="font-size:12px;color:var(--text-muted);margin-top:4px;">Realizarlo correctamente ahorra tiempo, dinero y errores futuros.</p>`;
      break;

    case 'carteleria-luminica':
      s.textContent = 'Rótulos luminosos de alto impacto visual Día y Noche.';
      html=`<div style="background:var(--gold-light);border:1px solid var(--gold-border);border-radius:12px;padding:20px;margin-bottom:20px;">
        <h4 style="font-size:14px;font-weight:700;color:var(--gold);margin-bottom:10px;">Incluye</h4>
        <ul style="list-style:none;padding:0;font-size:13px;color:var(--text-secondary);">
          <li style="padding:4px 0;"><i class="fas fa-check" style="color:var(--gold);margin-right:8px;font-size:11px;"></i>Diseño integral de cartelería</li>
          <li style="padding:4px 0;"><i class="fas fa-check" style="color:var(--gold);margin-right:8px;font-size:11px;"></i>Letras corpóreas de diseño</li>
          <li style="padding:4px 0;"><i class="fas fa-check" style="color:var(--gold);margin-right:8px;font-size:11px;"></i>Producción e instalación completa</li>
          <li style="padding:4px 0;"><i class="fas fa-check" style="color:var(--gold);margin-right:8px;font-size:11px;"></i>Iluminación LED</li>
        </ul>
      </div>
      <div class="form-group"><label class="form-label">Metros lineales de cartelera</label><input type="number" class="form-input" id="cfg-ml" value="1" min="1" step="1" onchange="updatePrice('${id}')"></div>
      <p style="font-size:12px;color:var(--gold);margin-top:8px;"><i class="fas fa-info-circle"></i> Inversión inicial desde $270.000 por metro lineal de cartelera</p>`;
      break;
  }

  c.innerHTML = html;
  c.dataset.service = id;
  navigateTo('configurator');
  setTimeout(() => updatePrice(id), 100);
}

// ========== TARJETA TIPO ==========
function selectTarjetaTipo(tipo) {
  document.getElementById('cfg-tipo').value = tipo;
  document.querySelectorAll('#config-form-container .delivery-option').forEach(o => {
    o.classList.toggle('selected', o.dataset.tipo === tipo);
  });
  updatePrice('tarjetas');
}

// ========== PRICE CALCULATION ==========
function updatePrice(id) {
  let price = 0, config = {};
  const P = getPrice(id);

  switch(id) {
    case 'impresion-digital': {
      const tipo = document.getElementById('cfg-tipo-imp')?.value || 'A4-simple';
      const cant = parseInt(document.getElementById('cfg-cantidad')?.value || 10);
      config = {tipo:tipo, cantidad:cant};
      const base = P.precios?.[tipo] || 900;
      const descPct = P.descuentoCada10 || 0.15;
      // Each 10 units: -15% on total
      const bloques10 = Math.floor(cant / 10);
      const desc = Math.min(bloques10 * descPct, 0.60); // max 60%
      price = Math.round(base * cant * (1 - desc));
    } break;

    case 'stickers': {
      const mat = document.getElementById('cfg-material')?.value || 'vinilo';
      const tam = document.getElementById('cfg-tamano-st')?.value || '5x5';
      const cant = parseInt(document.getElementById('cfg-cantidad')?.value || 50);
      config = {material:mat, tamano:tam, cantidad:cant};
      const tabla = mat === 'domo' ? (P.domo||{}) : (P.vinilo||{});
      const unitPrice = tabla[tam] || 250;
      let total = unitPrice * cant;
      // Discounts
      const descs = P.descuentos || {50:0.10, 100:0.20};
      if (cant >= 100) total = Math.round(total * (1 - descs[100]));
      else if (cant >= 50) total = Math.round(total * (1 - descs[50]));
      price = total;
    } break;

    case 'tarjetas': {
      const tipo = document.getElementById('cfg-tipo')?.value || 'premium';
      const cant = parseInt(document.getElementById('cfg-cantidad')?.value || 50);
      config = {tipo:tipo, cantidad:cant};
      price = (P[tipo]||{})[cant] || 0;
    } break;

    case 'flyers': {
      const tam = document.getElementById('cfg-tamano-fly')?.value || '10x15';
      const faz = document.getElementById('cfg-faz')?.value || 'sf';
      const cant = document.getElementById('cfg-cantidad')?.value || '100';
      const plegado = document.getElementById('cfg-plegado')?.value || 'ninguno';
      config = {tamano:tam, impresion:faz, cantidad:cant, plegado:plegado};
      const key = cant + '-' + faz;
      const tabla = P[tam] || {};
      price = tabla[key] || 35000;
      // Plegado only for 20x30
      if (tam === '20x30' && plegado !== 'ninguno') {
        const rec = P.recargos || {diptico:0.15, triptico:0.25};
        price = Math.round(price * (1 + (rec[plegado] || 0)));
      }
    } break;

    case 'vinilos': {
      const tipo = document.getElementById('cfg-tipo-vin')?.value || 'corte';
      const m2 = parseFloat(document.getElementById('cfg-m2')?.value || 1);
      const inst = document.getElementById('cfg-instalacion')?.value || 'no';
      config = {tipo:tipo, m2:m2, instalacion:inst};
      const pm2 = tipo === 'impreso' ? (P.precioM2Impreso||27000) : (P.precioM2Corte||27000);
      price = Math.round(pm2 * m2);
      if (inst === 'si') price += (P.instalacion || 25000);
    } break;

    case 'lonas': {
      const m2 = parseFloat(document.getElementById('cfg-m2')?.value || 1);
      const pb = document.getElementById('cfg-portabanner')?.value || 'no';
      config = {m2:m2, portabanner:pb};
      price = Math.round((P.precioM2||27000)*m2);
      if (pb === 'si') price += (P.portabanner||89000);
    } break;

    case 'espacios-fachadas': {
      const ml = parseInt(document.getElementById('cfg-ml')?.value||1);
      config = {metrosLineales:ml};
      price = Math.round((P.precioMetroLineal||270000)*ml);
    } break;

    case 'carteleria-luminica': {
      const ml = parseInt(document.getElementById('cfg-ml')?.value||1);
      config = {metrosLineales:ml};
      price = Math.round((P.precioMetroLineal||270000)*ml);
    } break;
  }
  document.getElementById('config-price').textContent = fmtPrice(price);
  document.getElementById('config-form-container').dataset.config = JSON.stringify(config);
  document.getElementById('config-form-container').dataset.price = price;
}

// ========== CART ==========
function addServiceToCart() {
  const c=document.getElementById('config-form-container');
  const id=c.dataset.service;
  const config=JSON.parse(c.dataset.config||'{}');
  const price=parseInt(c.dataset.price||0);
  if(price<=0){showToast('Configurá las opciones','error');return;}
  const idx=App.cart.findIndex(i=>i.service===id);
  if(idx>=0) App.cart[idx]={service:id,config,price,label:SVC[id]};
  else App.cart.push({service:id,config,price,label:SVC[id]});
  showToast('Servicio agregado','success');
  navigateTo('express');
  updateTotalBlock();
}

function goBackFromConfig() { navigateTo(App.flow==='express'?'express':'premium'); }

// ========== TOTAL BLOCK (inline, NOT floating) ==========
function updateTotalBlock() {
  const block = document.getElementById('total-block');
  if (!block) return;
  if (!App.cart.length) { block.style.display = 'none'; return; }
  const sub = App.cart.reduce((s,i)=>s+i.price,0);
  document.getElementById('cart-count').textContent = App.cart.length + ' servicio' + (App.cart.length>1?'s':'');
  document.getElementById('cart-total-display').textContent = fmtPrice(sub);
  block.style.display = 'flex';
}

// ========== DELIVERY ==========
function selectDelivery(t) {
  App.delivery=t;
  document.querySelectorAll('.delivery-option[data-delivery]').forEach(o=>o.classList.toggle('selected',o.dataset.delivery===t));
  updateDeliveryPrices();
}

function updateDeliveryPrices() {
  const sub=App.cart.reduce((s,i)=>s+i.price,0);
  const rates={standard:0,priority:0.15,urgent:0.25};
  const r=rates[App.delivery]||0;
  const sur=Math.round(sub*r);
  document.getElementById('delivery-subtotal').textContent=fmtPrice(sub);
  document.getElementById('delivery-surcharge').textContent=r>0?`+${fmtPrice(sur)}`:'$0';
  document.getElementById('delivery-total').textContent=fmtPrice(sub+sur);
}

// ========== CHECKOUT ==========
function goToCheckout() {
  const n=document.getElementById('client-name').value.trim();
  const e=document.getElementById('client-email').value.trim();
  const p=document.getElementById('client-phone').value.trim();
  if(!n||!e||!p){showToast('Completá todos los campos','error');return;}
  App.client={name:n,email:e,phone:p,notes:document.getElementById('client-notes').value.trim()};
  renderCheckout(); navigateTo('checkout');
}

function renderCheckout() {
  const sub=App.cart.reduce((s,i)=>s+i.price,0);
  const rates={standard:0,priority:0.15,urgent:0.25};
  const r=rates[App.delivery]||0;
  const sur=Math.round(sub*r); const total=sub+sur;
  const dLabels={standard:'Estándar (10-15 días)',priority:'Prioritaria +15%',urgent:'Urgente +25%'};
  document.getElementById('checkout-client-info').innerHTML=`
    <div class="summary-row"><span style="color:var(--text-muted);">Nombre</span><span>${App.client.name}</span></div>
    <div class="summary-row"><span style="color:var(--text-muted);">Email</span><span>${App.client.email}</span></div>
    <div class="summary-row"><span style="color:var(--text-muted);">Teléfono</span><span>${App.client.phone}</span></div>
    <div class="summary-row"><span style="color:var(--text-muted);">Entrega</span><span style="color:var(--gold);">${dLabels[App.delivery]}</span></div>`;
  document.getElementById('checkout-services').innerHTML=App.cart.map(i=>{
    const cs=Object.entries(i.config).map(([k,v])=>`${k}: ${v}`).join(', ');
    return `<div class="summary-row"><div><span style="font-weight:600;">${i.label}</span><span style="font-size:11px;color:var(--text-muted);display:block;">${cs}</span></div><span style="font-weight:600;">${fmtPrice(i.price)}</span></div>`;
  }).join('');
  document.getElementById('checkout-totals').innerHTML=`
    <div class="summary-row"><span style="color:var(--text-muted);">Subtotal</span><span>${fmtPrice(sub)}</span></div>
    <div class="summary-row"><span style="color:var(--text-muted);">Recargo${r>0?` (+${r*100}%)`:''}</span><span style="color:var(--gold);">${fmtPrice(sur)}</span></div>
    <div class="summary-row total"><span>Total estimado</span><span class="price">${fmtPrice(total)}</span></div>`;
}

// ========== ORDER CONFIRM ==========
async function confirmOrder() {
  const btn=document.getElementById('btn-confirm-order');
  btn.disabled=true; btn.innerHTML='<i class="fas fa-spinner fa-spin"></i> Procesando...';
  try {
    const sub=App.cart.reduce((s,i)=>s+i.price,0);
    const rates={standard:0,priority:0.15,urgent:0.25};
    const r=rates[App.delivery]||0; const sur=Math.round(sub*r); const total=sub+sur;
    const tok=genToken(); const num='AURA-'+String(Date.now()).slice(-4);
    const data={order_number:num,client_name:App.client.name,client_email:App.client.email,client_phone:App.client.phone,flow_type:App.flow||'express',services:JSON.stringify(App.cart),delivery_type:App.delivery,subtotal:sub,delivery_surcharge:sur,total:total,status:'received',notes:App.client.notes||'',tracking_token:tok,file_name:App.uploadedFile?App.uploadedFile.name:'',premium_service:App.premiumService||''};
    const resp=await fetch('tables/orders',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(data)});
    const saved=await resp.json();
    App.order={...data,id:saved.id};
    document.getElementById('confirmation-order-number').textContent='#'+num;
    const base=location.origin;
    document.getElementById('tracking-url-display').textContent=base+'/#tracking/'+tok;
    navigateTo('confirmation');
    showToast('¡Pedido confirmado!','success');
  } catch(e) { console.error(e); showToast('Error al confirmar','error'); }
  finally { btn.disabled=false; btn.innerHTML='<i class="fas fa-check-circle"></i> Confirmar pedido'; }
}

// ========== VIEW MY ORDER (from confirmation) ==========
function viewMyOrder() {
  if (App.order && App.order.tracking_token) {
    navigateTo('tracking');
    loadTrackingByToken(App.order.tracking_token);
  }
}

// ========== PDF — LETTERHEAD DESIGN ==========
function generatePDF() {
  const {jsPDF}=window.jspdf;
  const doc=new jsPDF();
  const o=App.order; if(!o)return;
  const pw=doc.internal.pageSize.getWidth();
  const ph=doc.internal.pageSize.getHeight();
  const m=20; let y=0;

  // ── TOP ACCENT (black) ──
  doc.setFillColor(0,0,0); doc.rect(0,0,pw,3,'F');

  // ── WHITE HEADER AREA ──
  doc.setFillColor(255,255,255); doc.rect(0,3,pw,54,'F');

  // Logo (PNG embedded)
  if (LOGO_BASE64) {
    try { doc.addImage(LOGO_BASE64, 'PNG', m, 8, 20, 20); } catch(e) {}
  }

  // Brand: AURA (bold) ESTUDIO (normal)
  const txX = LOGO_BASE64 ? m+25 : m;
  doc.setTextColor(0,0,0); doc.setFontSize(22); doc.setFont('helvetica','bold');
  doc.text('AURA', txX, 20);
  const aw = doc.getTextWidth('AURA');
  doc.setFont('helvetica','normal');
  doc.text(' ESTUDIO', txX+aw, 20);

  // Subtitle
  doc.setTextColor(199,164,95); doc.setFontSize(7.5); doc.setFont('helvetica','normal');
  doc.text('DISEÑO & MARKETING ESTRATÉGICO', txX, 26);

  // Contact (right)
  doc.setTextColor(100,100,100); doc.setFontSize(7.5);
  doc.text('www.auraestudio.pro', pw-m, 14, {align:'right'});
  doc.text('info@auraestudio.pro', pw-m, 19, {align:'right'});
  doc.text('+54 9 2923 69-1061', pw-m, 24, {align:'right'});

  // Header divider (black)
  doc.setDrawColor(0,0,0); doc.setLineWidth(1.2); doc.line(0,55,pw,55);
  doc.setDrawColor(0,0,0); doc.setLineWidth(0.3); doc.line(0,56.5,pw,56.5);
  y=66;

  // ── ORDER NUMBER ──
  doc.setTextColor(199,164,95); doc.setFontSize(16); doc.setFont('helvetica','bold');
  doc.text(`PEDIDO #${o.order_number}`, m, y); y+=7;
  doc.setTextColor(120,120,120); doc.setFontSize(9); doc.setFont('helvetica','normal');
  doc.text(`Fecha: ${new Date().toLocaleDateString('es-AR')}`, m, y);
  doc.setTextColor(76,175,80); doc.setFont('helvetica','bold');
  doc.text('Estado: Pedido recibido', pw-m, y, {align:'right'}); y+=10;

  // Separator line (black)
  doc.setDrawColor(0,0,0); doc.setLineWidth(0.4); doc.line(m,y,pw-m,y); y+=10;

  // ── CLIENT DATA ──
  doc.setTextColor(199,164,95); doc.setFontSize(10); doc.setFont('helvetica','bold');
  doc.text('DATOS DEL CLIENTE', m, y); y+=7;
  doc.setTextColor(50,50,50); doc.setFontSize(10); doc.setFont('helvetica','normal');
  doc.text(`Nombre: ${o.client_name}`, m, y); y+=5;
  doc.text(`Email: ${o.client_email}`, m, y); y+=5;
  doc.text(`Teléfono: ${o.client_phone}`, m, y); y+=10;

  // ── SERVICES ──
  doc.setTextColor(199,164,95); doc.setFontSize(10); doc.setFont('helvetica','bold');
  doc.text('DETALLE DEL PEDIDO', m, y); y+=8;
  const svcs=JSON.parse(o.services||'[]');
  svcs.forEach(s=>{
    if (y > ph - 80) { doc.addPage(); y = 20; }
    doc.setTextColor(30,30,30); doc.setFontSize(10); doc.setFont('helvetica','bold');
    doc.text(s.label, m, y);
    doc.setFont('helvetica','normal'); doc.text(fmtPrice(s.price), pw-m, y, {align:'right'}); y+=5;
    const cs=Object.entries(s.config).map(([k,v])=>`${k}: ${v}`).join(' | ');
    doc.setFontSize(8); doc.setTextColor(120,120,120); doc.text(cs, m+4, y); y+=7;
  });

  // Delivery
  const dLabels={standard:'Estándar',priority:'Prioritaria (+15%)',urgent:'Urgente (+25%)'};
  doc.setTextColor(80,80,80); doc.setFontSize(9); doc.setFont('helvetica','normal');
  doc.text(`Entrega: ${dLabels[o.delivery_type]||o.delivery_type}`, m, y); y+=8;

  // ── TOTALS ──
  doc.setDrawColor(199,164,95); doc.setLineWidth(0.3); doc.line(m,y,pw-m,y); y+=7;
  doc.setTextColor(80,80,80); doc.setFontSize(10); doc.setFont('helvetica','normal');
  doc.text('Subtotal:', m, y); doc.text(fmtPrice(o.subtotal), pw-m, y, {align:'right'}); y+=6;
  doc.text('Recargo entrega:', m, y);
  doc.setTextColor(199,164,95); doc.text(fmtPrice(o.delivery_surcharge), pw-m, y, {align:'right'}); y+=8;

  // Total highlight
  doc.setDrawColor(199,164,95); doc.setLineWidth(1); doc.line(m,y,pw-m,y); y+=8;
  doc.setTextColor(199,164,95); doc.setFontSize(16); doc.setFont('helvetica','bold');
  doc.text('TOTAL', m, y); doc.text(fmtPrice(o.total), pw-m, y, {align:'right'}); y+=14;

  // ── PAYMENT BOX ──
  if (y > ph - 75) { doc.addPage(); y = 20; }
  doc.setFillColor(248,246,242); doc.roundedRect(m,y,pw-m*2,52,3,3,'F');
  doc.setDrawColor(199,164,95); doc.setLineWidth(0.3); doc.roundedRect(m,y,pw-m*2,52,3,3,'S');
  y+=9;
  doc.setTextColor(199,164,95); doc.setFontSize(10); doc.setFont('helvetica','bold');
  doc.text('DATOS PARA EL PAGO', m+8, y); y+=6;
  doc.setTextColor(80,80,80); doc.setFont('helvetica','normal'); doc.setFontSize(9);
  doc.text('Podés abonar tu pedido ahora para que entre en producción.', m+8, y); y+=7;
  doc.setTextColor(50,50,50); doc.setFont('helvetica','bold');
  doc.text('Banco Nación', m+8, y);
  doc.setFont('helvetica','normal');
  doc.text(' — Titular: Gabriel Girard', m+8+doc.getTextWidth('Banco Nación'), y); y+=5;
  doc.text('CBU: 0110411430041111739679', m+8, y); y+=5;
  doc.text('Alias: nacar.cordon.boda', m+8, y); y+=18;

  // ── FOOTER ──
  doc.setFillColor(199,164,95); doc.rect(m, y, pw-m*2, 1.5, 'F'); y+=8;
  doc.setTextColor(30,30,30); doc.setFontSize(9); doc.setFont('helvetica','bold');
  const brandText = 'AURA ESTUDIO';
  doc.text(brandText, pw/2, y, {align:'center'}); y+=5;
  doc.setFontSize(7); doc.setTextColor(120,120,120); doc.setFont('helvetica','normal');
  doc.text('www.auraestudio.pro  |  info@auraestudio.pro  |  +54 9 2923 69-1061', pw/2, y, {align:'center'}); y+=5;
  doc.setTextColor(199,164,95); doc.setFont('helvetica','italic');
  doc.text('Gracias por confiar en AURA ESTUDIO', pw/2, y, {align:'center'});

  // Bottom gold accent
  doc.setFillColor(199,164,95); doc.rect(0, ph-3, pw, 3, 'F');

  doc.save(`Pedido_${o.order_number}.pdf`);
  showToast('PDF descargado','success');
}

// ========== WHATSAPP ==========
function sendWhatsApp() {
  const o=App.order; if(!o)return;
  const base=location.origin;
  const url=base+'/#tracking/'+o.tracking_token;
  const svcs=JSON.parse(o.services||'[]');
  const st=svcs.map(s=>`  • ${s.label}: ${fmtPrice(s.price)}`).join('\n');
  const msg=encodeURIComponent(`🔺 *AURA ESTUDIO — Pedido Confirmado*\n\n📋 *Pedido:* #${o.order_number}\n\n👤 *Cliente:* ${o.client_name}\n\n📦 *Servicios:*\n${st}\n\n💰 *Total:* ${fmtPrice(o.total)}\n\n🔗 *Ver estado de tu pedido:*\n👉 ${url}\n\n👉 También podés buscar tu pedido usando el número (#${o.order_number}) en la app\n\n💳 *Pago:*\nBanco Nación — Gabriel Girard\nCBU: 0110411430041111739679\nAlias: nacar.cordon.boda\n\n_AURA ESTUDIO | www.auraestudio.pro_`);
  window.open(`https://wa.me/5492923691061?text=${msg}`, '_blank');
}

function copyTrackingUrl() {
  navigator.clipboard.writeText(document.getElementById('tracking-url-display').textContent)
    .then(()=>showToast('URL copiada','success'));
}

// ========== TRACKING ==========
async function loadTrackingByToken(tok) {
  const c=document.getElementById('tracking-detail-content');
  c.innerHTML='<div style="text-align:center;padding:60px;"><i class="fas fa-spinner fa-spin" style="font-size:32px;color:var(--gold);"></i></div>';
  try {
    const r=await fetch(`tables/orders?search=${tok}&limit=1`);
    const d=await r.json();
    if(d.data&&d.data.length) renderTrackingDetail(d.data[0]);
    else c.innerHTML='<div style="text-align:center;padding:60px;"><i class="fas fa-exclamation-triangle" style="font-size:44px;color:var(--warning);margin-bottom:14px;"></i><h3>Pedido no encontrado</h3></div>';
  } catch(e) { c.innerHTML='<p style="text-align:center;color:var(--danger);">Error al cargar.</p>'; }
}

async function lookupOrder() {
  const raw=document.getElementById('tracking-search-input').value.trim();
  if(!raw)return;
  // Normalize: remove # prefix so users can search by #AURA-XXXX or AURA-XXXX or token
  const v=raw.replace(/^#/,'');
  const rd=document.getElementById('tracking-result');
  rd.style.display='block';
  rd.innerHTML='<i class="fas fa-spinner fa-spin" style="color:var(--gold);"></i>';
  try {
    const r=await fetch(`tables/orders?search=${encodeURIComponent(v)}&limit=5`);
    const d=await r.json();
    if(d.data&&d.data.length){navigateTo('tracking');renderTrackingDetail(d.data[0]);}
    else rd.innerHTML='<div style="background:var(--bg-card);border:1px solid var(--border);border-radius:12px;padding:20px;"><p>No se encontró ningún pedido. Probá con tu número de pedido (#AURA-XXXX) o link de seguimiento.</p></div>';
  } catch(e) { rd.innerHTML='<p style="color:var(--danger);">Error al buscar.</p>'; }
}

function renderTrackingDetail(o) {
  const c=document.getElementById('tracking-detail-content');
  const si=STATUS[o.status]||STATUS.received;
  const svcs=JSON.parse(o.services||'[]');
  const steps=STATUS_ORDER.map((s,i)=>{
    const info=STATUS[s]; const ci=STATUS_ORDER.indexOf(o.status);
    let cl=''; if(i<ci)cl='completed'; else if(i===ci)cl='active';
    return `<div class="tracking-step ${cl}"><div class="tracking-dot">${info.emoji}</div><div><div class="tracking-label">${info.label}</div></div></div>`;
  }).join('');
  c.innerHTML=`
    <div style="text-align:center;margin-bottom:36px;">
      <h2 style="font-size:clamp(22px,3.5vw,30px);font-weight:800;margin-bottom:8px;">Pedido #${o.order_number}</h2>
      <div class="aura-divider"></div>
      <span class="status-badge ${si.cls}" style="font-size:14px;padding:6px 16px;">${si.emoji} ${si.label}</span>
    </div>
    <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:16px;padding:28px;margin-bottom:20px;">
      <div class="tracking-bar">${steps}</div>
    </div>
    <div style="background:var(--bg-card);border:1px solid var(--border);border-radius:16px;padding:20px;margin-bottom:20px;">
      <h4 class="section-title"><i class="fas fa-list"></i> Servicios</h4>
      ${svcs.map(s=>`<div class="summary-row"><span>${s.label}</span><span style="font-weight:600;">${fmtPrice(s.price)}</span></div>`).join('')}
      <div class="summary-row total"><span>Total</span><span class="price">${fmtPrice(o.total)}</span></div>
    </div>
    <div style="text-align:center;"><a href="#" onclick="navigateTo('welcome');return false;" style="color:var(--gold);font-size:14px;"><i class="fas fa-home"></i> Ir a AURA ESTUDIO</a></div>`;
}

// ========== ADMIN ==========
function switchAdminTab(tab) {
  document.querySelectorAll('.admin-tab').forEach(t=>t.classList.remove('active'));
  const el = document.querySelector(`.admin-tab[onclick="switchAdminTab('${tab}')"]`);
  if (el) el.classList.add('active');
  document.getElementById('admin-tab-orders').style.display = tab==='orders'?'block':'none';
  document.getElementById('admin-tab-prices').style.display = tab==='prices'?'block':'none';
  if(tab==='prices') loadAdminPrices();
}

async function loadAdminOrders() {
  try {
    const r=await fetch('tables/orders?limit=100&sort=-created_at');
    const d=await r.json(); const orders=d.data||[];
    document.getElementById('stat-total').textContent=orders.length;
    document.getElementById('stat-received').textContent=orders.filter(o=>o.status==='received').length;
    document.getElementById('stat-production').textContent=orders.filter(o=>o.status==='production').length;
    document.getElementById('stat-completed').textContent=orders.filter(o=>o.status==='completed').length;
    const tb=document.getElementById('admin-orders-body');
    if(!orders.length){tb.innerHTML='<tr><td colspan="6" style="text-align:center;color:var(--text-muted);padding:40px;">No hay pedidos</td></tr>';return;}
    tb.innerHTML=orders.map(o=>{
      const si=STATUS[o.status]||STATUS.received;
      return `<tr>
        <td style="font-weight:700;color:var(--gold);">#${o.order_number}</td>
        <td><div style="font-weight:600;">${o.client_name}</div><div style="font-size:11px;color:var(--text-muted);">${o.client_email}</div></td>
        <td style="text-transform:uppercase;font-size:11px;font-weight:600;">${o.flow_type}</td>
        <td style="font-weight:600;">${fmtPrice(o.total)}</td>
        <td><span class="status-badge ${si.cls}">${si.emoji} ${si.label}</span></td>
        <td><div style="display:flex;gap:6px;flex-wrap:wrap;">
          <select class="form-select" style="padding:5px 8px;font-size:11px;width:auto;min-width:120px;" onchange="updateOrderStatus('${o.id}','${o.order_number}',this.value)">
            ${STATUS_ORDER.map(s=>`<option value="${s}"${o.status===s?' selected':''}>${STATUS[s].emoji} ${STATUS[s].label}</option>`).join('')}
          </select>
          <button class="btn btn-sm btn-outline-gold" onclick="viewOrderDetail('${o.id}')" title="Ver"><i class="fas fa-eye"></i></button>
        </div></td></tr>`;
    }).join('');
  } catch(e) { document.getElementById('admin-orders-body').innerHTML='<tr><td colspan="6" style="text-align:center;color:var(--danger);">Error</td></tr>'; }
}

async function updateOrderStatus(id,num,st) {
  try {
    await fetch(`tables/orders/${id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({status:st})});
    showToast(`#${num} → ${STATUS[st].label}`,'success');
    loadAdminOrders();
  } catch(e) { showToast('Error','error'); }
}

async function viewOrderDetail(id) {
  try {
    const r=await fetch(`tables/orders/${id}`);
    const o=await r.json();
    const svcs=JSON.parse(o.services||'[]');
    const si=STATUS[o.status]||STATUS.received;
    const dL={standard:'Estándar',priority:'Prioritaria',urgent:'Urgente'};
    document.getElementById('modal-order-title').innerHTML=`Pedido #${o.order_number}`;
    document.getElementById('modal-order-body').innerHTML=`
      <div style="margin-bottom:16px;"><span class="status-badge ${si.cls}" style="font-size:14px;padding:6px 16px;">${si.emoji} ${si.label}</span></div>
      <h4 class="section-title">Datos del cliente</h4>
      <div class="summary-row"><span style="color:var(--text-muted);">Nombre</span><span>${o.client_name}</span></div>
      <div class="summary-row"><span style="color:var(--text-muted);">Email</span><span>${o.client_email}</span></div>
      <div class="summary-row"><span style="color:var(--text-muted);">Teléfono</span><span>${o.client_phone}</span></div>
      <div class="summary-row"><span style="color:var(--text-muted);">Entrega</span><span>${dL[o.delivery_type]||o.delivery_type}</span></div>
      ${o.notes?`<div class="summary-row"><span style="color:var(--text-muted);">Notas</span><span>${o.notes}</span></div>`:''}
      <h4 class="section-title" style="margin-top:16px;">Servicios</h4>
      ${svcs.map(s=>`<div class="summary-row"><span>${s.label}</span><span style="font-weight:600;">${fmtPrice(s.price)}</span></div>`).join('')}
      <div class="summary-row total"><span>Total</span><span class="price">${fmtPrice(o.total)}</span></div>
      <div style="margin-top:16px;">
        <button class="btn btn-sm btn-outline-gold" onclick="window.open('https://wa.me/${o.client_phone.replace(/[^0-9]/g,'')}?text='+encodeURIComponent('Hola ${o.client_name}! Te escribimos desde AURA ESTUDIO respecto a tu pedido #${o.order_number}.'),'_blank')"><i class="fab fa-whatsapp"></i> WhatsApp</button>
      </div>`;
    document.getElementById('modal-order-detail').classList.add('active');
  } catch(e) { showToast('Error al cargar detalles','error'); }
}

function closeModal() { document.getElementById('modal-order-detail').classList.remove('active'); }

// ========== ADMIN PRICES ==========
async function loadAdminPrices() {
  const ed=document.getElementById('prices-editor');
  try {
    const r=await fetch('tables/prices?limit=50');
    const d=await r.json(); const prices=d.data||[];
    if(!prices.length){ed.innerHTML='<p style="color:var(--text-muted);">No hay precios configurados. Los precios default se usan automáticamente.</p>';return;}
    ed.innerHTML=prices.map(p=>{
      const cfg=JSON.parse(p.config_json||'{}');
      const cfgStr=JSON.stringify(cfg,null,2);
      return `<div style="border:1px solid var(--border);border-radius:12px;padding:18px;margin-bottom:14px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
          <h4 style="font-size:14px;font-weight:700;">${p.label} <span style="font-size:11px;color:var(--text-muted);">(${p.service_key})</span></h4>
          <button class="btn btn-sm btn-gold" onclick="savePriceRow('${p.id}','${p.service_key}')"><i class="fas fa-save"></i> Guardar</button>
        </div>
        <textarea class="form-input" id="price-edit-${p.id}" rows="6" style="font-family:monospace;font-size:12px;">${cfgStr}</textarea>
      </div>`;
    }).join('');
  } catch(e) { ed.innerHTML='<p style="color:var(--danger);">Error al cargar precios.</p>'; }
}

async function savePriceRow(id, key) {
  const txt=document.getElementById('price-edit-'+id).value;
  try {
    JSON.parse(txt);
    await fetch(`tables/prices/${id}`,{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify({config_json:txt})});
    showToast(`Precios de "${key}" actualizados`,'success');
    await loadPricesFromAPI();
  } catch(e) { showToast('JSON inválido o error al guardar','error'); }
}

// ========== UTILS ==========
function fmtPrice(n) { return '$' + Number(n).toLocaleString('es-AR'); }
function fmtSize(b) { if(b<1024)return b+' B'; if(b<1048576)return(b/1024).toFixed(1)+' KB'; return(b/1048576).toFixed(1)+' MB'; }
function genToken() { const c='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789'; let t=''; for(let i=0;i<16;i++)t+=c[Math.floor(Math.random()*c.length)]; return t; }

function showToast(msg, type='info') {
  const ex=document.querySelector('.toast-notification'); if(ex)ex.remove();
  const colors={success:'#4CAF50',error:'#f44336',warning:'#FF9800',info:'#C7A45F'};
  const icons={success:'fa-check-circle',error:'fa-exclamation-circle',warning:'fa-exclamation-triangle',info:'fa-info-circle'};
  const t=document.createElement('div'); t.className='toast-notification';
  t.style.cssText=`position:fixed;top:24px;left:50%;transform:translateX(-50%);z-index:9999;background:var(--bg-card);border:1px solid ${colors[type]};border-left:4px solid ${colors[type]};color:var(--text);padding:14px 22px;border-radius:12px;display:flex;align-items:center;gap:10px;font-family:'Inter',sans-serif;font-size:14px;box-shadow:0 8px 28px rgba(0,0,0,0.2);animation:fadeInDown .4s ease;max-width:400px;`;
  t.innerHTML=`<i class="fas ${icons[type]}" style="color:${colors[type]};font-size:16px;"></i><span>${msg}</span>`;
  document.body.appendChild(t);
  setTimeout(()=>{t.style.opacity='0';t.style.transform='translateX(-50%) translateY(-20px)';t.style.transition='all .3s ease';setTimeout(()=>t.remove(),300);},3000);
}

// ========== KEYBOARD SHORTCUTS ==========
document.addEventListener('keydown', e => {
  if(e.ctrlKey&&e.shiftKey&&e.key==='A'){e.preventDefault();navigateTo('admin');}
  if(e.key==='Escape'){closeModal();closePremiumModal();}
});
document.querySelectorAll('.modal-overlay').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)m.classList.remove('active');}));

console.log('%c🔺 AURA ESTUDIO v4.1','color:#C7A45F;font-size:16px;font-weight:bold;');
console.log('%cAdmin: Ctrl+Shift+A o #admin','color:#888;font-size:12px;');
console.log('%cDominio: ' + location.hostname + ' | Origin: ' + location.origin, 'color:#666;font-size:11px;');

# AURA ESTUDIO — Sistema de Pedidos v4.2

**Diseño & Marketing Estratégico**

Aplicación web SPA para gestión de pedidos de servicios de diseño, impresión y marketing.

---

## 🎯 Características Implementadas (v4)

### Identidad Visual
- ✅ Logo `logo-icon.png` (lettermark "A") en todos los headers de pantallas internas
- ✅ Logo `logo-full.png` (logo completo + nombre) en Home
- ✅ Fallback automático si logo-full falla: carga logo-icon
- ✅ `filter: var(--logo-filter)` para inversión automática en modo noche
- ✅ Favicon con logo-icon.png
- ✅ Logo embebido como base64 para PDF (preload en init)

### Tipografía
- ✅ Font principal: **Inter** (weights 300-900) via Google Fonts
- ✅ Alternativas: Helvetica Neue, Montserrat, system font
- ✅ Consistente en app y PDF (helvetica en jsPDF)

### Paleta de Colores
- ✅ Negro: `#000000`
- ✅ Blanco: `#FFFFFF`
- ✅ Gris neutro: `#F5F5F5` / `#EAEAEA`
- ✅ Dorado acento: `#C7A45F` (variante: `#D4AF37`)

### Home
- ✅ Sin barra de progreso
- ✅ Logo completo centrado
- ✅ Marca "AURA" (bold 800) + "ESTUDIO" (light 400) — peso visual sutil diferenciado
- ✅ Subtítulo 1: "DISEÑO & MARKETING ESTRATÉGICO" (negro, & en dorado)
- ✅ Subtítulo 2: "Impresión Gráfica, Diseño y Desarrollo Web."
- ✅ Eslogan: "Todo lo que necesitás para potenciar tu marca."
- ✅ Conmutador Día/Noche persistente (localStorage)
- ✅ Botón "Comenzar" → Triaje
- ✅ Link "¿Ya sos cliente?"

### Paso 1 — Triaje
- ✅ "Paso 1 de 4" (sin nombres de pasos)
- ✅ Dos tarjetas con imágenes de fondo (triage-express.jpg, triage-premium.jpg)
- ✅ Click directo lleva a Express o Premium (sin botón Continuar)

### Express — Servicios (8 tarjetas)
1. **Impresión Digital** — A4/A3, simple/doble faz, ilustración. -15% cada 10 uds.
2. **Stickers / Vinilo** — Vinilo impreso y domo. Descuentos +50 uds -10%, +100 uds -20%.
3. **Tarjetas Personales** — Simple y Premium. 50/100/250/500 unidades.
4. **Folletos / Flyers** — 10×15 y 20×30 cm. SF/DF. Díptico +15%, Tríptico +25%.
5. **Vinilo Vehicular / Vidrieras** — Corte e impreso $27.000/m². Instalación desde $25.000.
6. **Lonas & Banners** — $27.000/m². Portabanner Metálico $89.000.
7. **Espacios & Fachadas** — Desde $270.000/metro lineal.
8. **Cartelería Lumínica** — Desde $270.000/metro lineal.

### Precios Actualizados (v4)

#### Tarjetas Personales
| Cantidad | Simple | Premium |
|----------|--------|---------|
| 50 | $38.000 | $55.000 |
| 100 | $55.000 | $75.000 |
| 250 | $110.000 | $140.000 |
| 500 | $180.000 | $220.000 |

#### Folletos / Flyers 10×15 cm
| Cantidad | Simple Faz | Doble Faz |
|----------|-----------|-----------|
| 100 | $35.000 | $48.000 |
| 250 | $70.000 | $95.000 |
| 500 | $120.000 | $165.000 |
| 1000 | $210.000 | $290.000 |

#### Folletos / Flyers 20×30 cm
| Cantidad | Simple Faz | Doble Faz |
|----------|-----------|-----------|
| 100 | $75.000 | $95.000 |
| 250 | $150.000 | $190.000 |
| 500 | $260.000 | $330.000 |
| 1000 | $460.000 | $580.000 |

Plegados 20×30: Díptico +15% | Tríptico +25%

#### Impresiones A4/A3
| Tipo | Precio/ud |
|------|----------|
| A4 Simple Faz | $900 |
| A4 Doble Faz | $1.400 |
| A4 Ilustración SF | $1.400 |
| A4 Ilustración DF | $2.200 |
| A3 Simple Faz | $2.600 |
| A3 Doble Faz | $2.900 |
| A3 Ilustración SF | $4.000 |
| A3 Ilustración DF | $4.500 |

Cada 10 unidades: -15% al precio final.

#### Stickers / Vinilo
| Tamaño | Vinilo impreso | Domo (resinado) |
|--------|---------------|----------------|
| 5×5 cm | $250 | $600 |
| 10×10 cm | $450 | $1.000 |
| 15×15 cm | $700 | $1.600 |

+50 uds: -10% | +100 uds: -20%

### Premium — Servicios (5 + link Express)
1. Identidad de Marca
2. Diseño Gráfico Comercial
3. Cartelería & Señalética
4. Espacios & Fachadas
5. Automatismos & Herramientas IA
6. IMPRESIONES (Producción Gráfica) → link a Express

### UI / UX
- ✅ Navegación directa: click en tarjeta → configurador (sin botón "Continuar")
- ✅ Sin barra flotante de importe — Total en bloque inferior integrado (sticky suave)
- ✅ Botón "Volver" siempre visible en cada pantalla
- ✅ Logo (top-left) clickeable → regresa a Home
- ✅ "Ver estado de mi pedido" junto al botón copiar URL en confirmación
- ✅ Animación en botón de pedido confirmado (pulse verde)
- ✅ Icono lápiz+hoja (fa-file-pen) en resumen del pedido

### PDF de Resumen (Membrete)
- ✅ Franja dorada superior
- ✅ Logo embebido PNG
- ✅ "AURA ESTUDIO" (AURA bold, ESTUDIO normal)
- ✅ Subtítulo "DISEÑO & MARKETING ESTRATÉGICO"
- ✅ Contacto alineado a la derecha
- ✅ Línea divisoria dorada
- ✅ Secciones: Pedido #, datos cliente, detalle del pedido, totales
- ✅ Caja de datos bancarios (Banco Nación, CBU, Alias)
- ✅ Footer: "Gracias por confiar en AURA ESTUDIO"
- ✅ Franja dorada inferior
- ✅ Sin enlace de seguimiento en PDF

### Admin (AURA CORE)
- ✅ Ctrl+Shift+A o #admin
- ✅ Dashboard con stats (Total, Recibidos, Producción, Completados)
- ✅ Pestaña Pedidos: tabla con cambio de estado inline
- ✅ Pestaña Precios: editor JSON para modificar precios dinámicamente
- ✅ Modal de detalle de pedido con botón WhatsApp

---

## 📁 Estructura de Archivos

```
index.html              → SPA principal
css/style.css           → Design System v4
js/app.js               → Lógica completa v4
images/
  ├── logo-full.png     → Logo completo (Home)
  ├── logo-icon.png     → Lettermark "A" (headers)
  ├── triage-express.jpg → Imagen tarjeta Express
  └── triage-premium.jpg → Imagen tarjeta Premium
README.md               → Este archivo
```

## 🔗 URIs / Pantallas

| Pantalla | Hash |
|----------|------|
| Home | `/ ` o `#welcome` |
| Triaje | `#triage` |
| Express | `#express` |
| Premium | `#premium` |
| Detalle Premium | `#premium-detail` |
| Configurador | `#configurator` |
| Entrega | `#delivery` |
| Datos Cliente | `#client-form` |
| Checkout | `#checkout` |
| Confirmación | `#confirmation` |
| Tracking Lookup | `#tracking-lookup` |
| Tracking Detail | `#tracking/{token}` o `#tracking/{order_number}` |
| Admin | `#admin` |

## 🌐 Dominio de producción

- **URL principal:** `https://auraestudio.app`
- **Tracking URL format:** `https://auraestudio.app/#tracking/{token}`

## 🗄️ Tablas (API REST)

### `orders`
| Campo | Tipo |
|-------|------|
| order_number | text |
| client_name | text |
| client_email | text |
| client_phone | text |
| flow_type | text |
| services | text (JSON) |
| delivery_type | text |
| subtotal | number |
| delivery_surcharge | number |
| total | number |
| status | text |
| notes | text |
| tracking_token | text |
| file_name | text |
| premium_service | text |

### `prices`
| Campo | Tipo |
|-------|------|
| service_key | text |
| label | text |
| config_json | text (JSON) |

---

## 🔄 Pendientes / Próximos pasos
### Cambios v4.1
- ✅ "ESTUDIO" con peso visual más fino (font-weight 400) que "AURA" (800)
- ✅ Nuevos eslóganes debajo del subtítulo principal en Home
- ✅ Texto triaje: "Seleccioná tu punto de partida, te acompañamos en cada paso."
- ✅ Imágenes de referencia en tarjetas de triaje (router CNC / símbolo abstracto)
- ✅ Cartelería Lumínica: "Día y Noche", letras corpóreas, instalación completa
- ✅ Opciones de entrega con descripciones (tiempo óptimo, fechas cercanas, prioridad máxima)
- ✅ Placeholder de notas: "Indicaciones especiales, detalles, medidas, materiales..."
- ✅ PDF: 3 primeras líneas horizontales en negro (acento superior, divisor header, línea fina)
- ✅ WhatsApp: icono 🔺 (triángulo violeta) en lugar de 🔮

### Cambios v4.2 — Tracking & Dominio
- ✅ URLs de tracking ahora usan `location.origin` (sin `pathname`)
- ✅ Formato correcto: `https://auraestudio.app/#tracking/{token}`
- ✅ WhatsApp: mensaje mejorado con número de pedido visible, link de tracking, e instrucciones de búsqueda
- ✅ Búsqueda de pedidos normalizada: acepta `#AURA-XXXX`, `AURA-XXXX` y `tracking_token`
- ✅ Hash routing soporta tanto `tracking_token` como `order_number` en URL
- ✅ Console.log de debugging con dominio actual
- ✅ Placeholder de búsqueda actualizado: "Ej: AURA-001 o #AURA-001"
- ✅ Versión bumped a v4.1 en console

## 🔄 Pendientes / Próximos pasos
- Integración con sistema de pagos (Mercado Pago)
- Notificaciones push de cambio de estado
- Galería de trabajos realizados
- Sistema de cupones/descuentos
- Exportar datos a Excel desde Admin
- Tests automatizados E2E

---

*AURA ESTUDIO — 2026*

'use strict';

const icons = {
  pin: '<path d="M20 10c0 5-8 10-8 10S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.4"/><path d="m15.6 15.6 4.5 4.5"/>',
  bag: '<path d="M5 8h14l1.4 12H3.6L5 8Z"/><path d="M9 9V6a3 3 0 1 1 6 0v3"/>',
  menu: '<path d="M4 6h16M4 12h16M4 18h16"/>',
  bulb: '<path d="M9 18h6m-5 3h4M9 15c0-1.6-.8-2.7-1.6-3.6a6 6 0 1 1 9.2 0c-.8.9-1.6 2-1.6 3.6H9Z"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5 9-5Zm-9 9 9 5 9-5M3 16l9 5 9-5"/>',
  chat: '<path d="M20.5 11.6a8.6 8.6 0 0 1-12.9 7.5l-4.1 1 1-4A8.6 8.6 0 1 1 20.5 11.6Z"/><path d="M8.5 11.8h7"/>',
  phone: '<path d="m7.8 3 2.3 5-2 1.8a13.5 13.5 0 0 0 6.1 6.1l1.8-2 5 2.3-.2 3.2a1.4 1.4 0 0 1-1.5 1.2C11 20.3 3.7 13 3.4 4.7a1.4 1.4 0 0 1 1.2-1.5L7.8 3Z"/>',
  close: '<path d="m6 6 12 12M18 6 6 18"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  minus: '<path d="M5 12h14"/>',
  chevron: '<path d="m7 9 5 5 5-5"/>',
};

function icon(name) {
  return `<svg class="ui-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${icons[name]}</svg>`;
}

document.querySelectorAll('[data-icon]').forEach(node => { node.innerHTML = icon(node.dataset.icon); });

const categories = ['Todo', 'Lámparas', 'Apliques', 'Paneles y spots', 'Focos', 'Exterior', 'Solar', 'Emergencia', 'Decoración LED', 'Perfiles para cintas LED', 'Árboles decorativos', 'Comercial e industrial', 'Accesorios'];
const collectionFilters = {
  'Perfiles para cintas LED': [['Montaje', 'Todos los montajes'], ['Longitud', 'Todas las longitudes']],
  'Árboles decorativos': [['Color', 'Todos los colores'], ['Altura', 'Todas las alturas'], ['Ambiente', 'Todos los ambientes'], ['Forma', 'Todas las formas']],
};
const featuredProducts = new Set(['VL-101', 'VL-102', 'VL-103', 'VL-111', 'VL-120', 'VL-163', 'VL-178', 'VL-184', 'VL-189', 'VL-206', 'VL-210', 'VL-211', 'VL-215', 'VL-216', 'VL-217', 'VL-222', 'VL-224', 'VL-225']);
const pageSize = 16;
const compactQuoteUrlLimit = 3500;
const productsById = new Map(catalogo.map(product => [product.id, product]));
const formatPrice = new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' });
const phone = '593997528375';
const cartKey = 'valuz-cotizacion-v1';
const maxQuantity = 99;
const filters = document.querySelector('#filters');
const products = document.querySelector('#products');
const resultCount = document.querySelector('#result-count');
const search = document.querySelector('#product-search');
const sort = document.querySelector('#sort');
const lightTone = document.querySelector('#light-tone');
const extraFilters = document.querySelector('#collection-filters');
const pagination = document.querySelector('#catalog-pages');
const cartButton = document.querySelector('[data-quote-open]');
const cartCount = document.querySelector('#cart-count');
const productDialog = document.querySelector('#product-dialog');
const detail = document.querySelector('#detail-content');
const quoteDialog = document.querySelector('#quote-dialog');
const quoteItems = document.querySelector('#quote-items');
const quoteSummary = document.querySelector('#quote-summary');
const quoteTotal = document.querySelector('#quote-total');
const quoteWhatsApp = document.querySelector('#quote-whatsapp');
const quoteWhatsAppLabel = document.querySelector('#quote-whatsapp-label');
const quoteInstructions = document.querySelector('#quote-instructions');
const copyButton = document.querySelector('#copy-quote');
const toast = document.querySelector('#toast');
const nav = document.querySelector('#main-nav');
const menuButton = document.querySelector('.menu-toggle');
let category = categoryFromUrl();
let page = 1;
let cart = readCart();
let toastTimeout;
let copyTimeout;

function normalize(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es')
    .replace(/(\d)\s*(?:×|x)\s*(?=\d)/g, '$1x')
    .replace(/(\d)\s+(w|v|k|cm|mm|m)\b/g, '$1$2')
    .replace(/[^a-z0-9]+/g, ' ').trim();
}

function categorySlug(name) {
  return normalize(name).replace(/ /g, '-');
}

function categoryFromUrl() {
  const slug = new URLSearchParams(location.search).get('categoria');
  return categories.find(name => categorySlug(name) === slug) ?? 'Todo';
}

const familySearchTerms = {
  perfilLed: 'riel rieles canal canales perfiles cinta cintas tira tiras led difusor aluminio',
  arbol: 'arboles arbolito arbolitos flores floral decoracion de interior interiores artificial cerezo',
};

const searchTerms = new Map(catalogo.map(product => [product.id, normalize([
  product.id, product.nombre, product.categoria, product.tipo, product.resumen,
  product.palabras, familySearchTerms[product.tipo], tonosCatalogo[product.tono], ...product.ficha.flat(),
].join(' ')).split(' ')]));

function whatsapp(message) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(cartKey));
    return Object.fromEntries(Object.entries(saved ?? {}).filter(([id, quantity]) =>
      productsById.has(id) && Number.isInteger(quantity) && quantity > 0 && quantity <= maxQuantity
    ));
  } catch {
    return {};
  }
}

function renderCollectionFilters() {
  const fields = collectionFilters[category] ?? [];
  const collection = catalogo.filter(product => product.categoria === category);
  extraFilters.innerHTML = fields.map(([key, label]) => {
    const values = collection.flatMap(product => product.ficha.filter(([field]) => field === key).map(([, value]) => value));
    const options = [...new Set(values)].sort((a, b) => a.localeCompare(b, 'es', { numeric: true }));
    return `<label><span class="sr-only">Filtrar por ${key.toLocaleLowerCase('es')}</span><select data-field="${key}">
      <option value="">${label}</option>${options.map(option => `<option value="${option}">${option}</option>`).join('')}
    </select>${icon('chevron')}</label>`;
  }).join('');
  extraFilters.hidden = !fields.length;
  lightTone.closest('label').hidden = Boolean(fields.length);
  document.querySelectorAll('.collection[data-filter-link]').forEach(link => {
    if (link.dataset.filterLink === category) link.setAttribute('aria-current', 'true');
    else link.removeAttribute('aria-current');
  });
}

function visibleProducts() {
  const words = normalize(search.value).split(' ').filter(Boolean);
  const extra = [...extraFilters.querySelectorAll('select')].filter(control => control.value);
  const matches = catalogo.filter(product =>
    (category === 'Todo' || product.categoria === category)
    && (!lightTone.value || String(product.tono) === lightTone.value)
    && extra.every(control => product.ficha.some(([key, value]) => key === control.dataset.field && value === control.value))
    && words.every(word => searchTerms.get(product.id).some(term => term.startsWith(word)))
  );
  const comparisons = {
    asc: (a, b) => a.precio - b.precio,
    desc: (a, b) => b.precio - a.precio,
    name: (a, b) => a.nombre.localeCompare(b.nombre, 'es'),
    featured: (a, b) => Number(featuredProducts.has(b.id)) - Number(featuredProducts.has(a.id)),
  };
  return matches.sort(comparisons[sort.value] || comparisons.featured);
}

function renderPages(totalPages) {
  pagination.hidden = totalPages < 2;
  if (pagination.hidden) {
    pagination.replaceChildren();
    return;
  }
  pagination.innerHTML = `
    <button type="button" data-page="${page - 1}" ${page === 1 ? 'disabled' : ''}>Anterior</button>
    <div class="page-numbers">${Array.from({ length: totalPages }, (_, i) => `
      <button type="button" data-page="${i + 1}" aria-label="Página ${i + 1}" ${page === i + 1 ? 'aria-current="page"' : ''}>${i + 1}</button>
    `).join('')}</div>
    <button type="button" data-page="${page + 1}" ${page === totalPages ? 'disabled' : ''}>Siguiente</button>
  `;
}

function renderCatalog() {
  filters.querySelectorAll('button').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.category === category));
  });
  const results = visibleProducts();
  const total = results.length;
  const totalPages = Math.ceil(total / pageSize);
  page = Math.max(1, Math.min(page, totalPages));
  const start = (page - 1) * pageSize;
  const matches = results.slice(start, start + pageSize);
  resultCount.textContent = totalPages > 1
    ? `${start + 1}–${start + matches.length} de ${total} productos`
    : `${total} ${total === 1 ? 'producto' : 'productos'}`;
  renderPages(totalPages);
  products.innerHTML = matches.length ? matches.map(product => `
    <article class="product">
      <button class="product-media${product.tipo === 'arbol' ? ' product-media-floral' : ''}" type="button" data-detail="${product.id}" aria-label="Ver ficha de ${product.nombre}">
        <img src="assets/${product.imagen}.webp" alt="" width="414" height="414" loading="lazy">
      </button>
      <div class="product-body">
        <p class="category-label">${product.categoria}</p>
        <h3><button type="button" class="product-title" data-detail="${product.id}">${product.nombre}</button></h3>
        <p class="product-meta">${product.resumen}</p>
        <div class="product-bottom">
          <span class="price">${formatPrice.format(product.precio)}</span>
          <button type="button" class="button outline" data-add="${product.id}" aria-label="Agregar ${product.nombre} a la cotización">${icon('plus')} Cotizar</button>
        </div>
      </div>
    </article>
  `).join('') : `
    <div class="no-products"><h3>No encontramos productos</h3>
      <p>Prueba con otra búsqueda o ajusta los filtros.</p>
      <button type="button" class="button outline" data-reset>Ver todos los productos</button>
    </div>
  `;
}

function openProduct(product) {
  const referencePhoto = fotosDeReferencia[product.id];
  detail.innerHTML = `
    <article class="detail">
      <img class="detail-image" src="assets/${product.imagen}.webp" alt="Imagen ilustrativa de ${product.nombre}" width="414" height="414">
      <div class="detail-copy">
        <p class="category-label">${product.categoria} · ${product.id}</p>
        <h2 id="detail-title">${product.nombre}</h2>
        <p>${product.descripcion}</p>
        <dl>${product.ficha.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
        <div class="detail-bottom">
          <span class="price">${formatPrice.format(product.precio)}</span>
          <button type="button" class="button primary" data-add="${product.id}">Agregar a cotización</button>
        </div>
        <p class="detail-note">Especificaciones y precio de referencia. Confirma el modelo disponible.</p>
        ${referencePhoto ? `<details class="detail-reference"><summary>Ver foto de referencia</summary>
          <img src="assets/${referencePhoto}.webp" alt="Foto de referencia de la floración del ${product.nombre}" width="690" height="920" loading="lazy">
        </details>` : ''}
      </div>
    </article>
  `;
  productDialog.showModal();
}

function entries() {
  return Object.entries(cart).map(([id, quantity]) => ({ product: productsById.get(id), quantity }));
}

function subtotal(items) {
  const cents = items.reduce((total, { product, quantity }) => total + Math.round(product.precio * 100) * quantity, 0);
  return formatPrice.format(cents / 100);
}

function quoteMessage(items) {
  const lines = items.map(({ product, quantity }) => `• ${quantity} × ${product.nombre} (${product.id})`);
  return ['Hola, VALUZILUMINACION. Quisiera cotizar estos productos:', '', ...lines, '', '¿Me confirman el precio final, la disponibilidad y las opciones de entrega?', `Subtotal orientativo: ${subtotal(items)}`].join('\n');
}

function updateCount() {
  const count = Object.values(cart).reduce((sum, units) => sum + units, 0);
  cartCount.textContent = count;
  cartButton.setAttribute('aria-label', `Ver mi cotización (${count} ${count === 1 ? 'unidad' : 'unidades'})`);
}

function renderQuote() {
  const items = entries();
  quoteSummary.hidden = !items.length;
  if (!items.length) {
    quoteItems.innerHTML = `<div class="quote-empty"><h3>Tu cotización está vacía</h3><p>Agrega productos para consultar precio y disponibilidad.</p><button type="button" class="button primary" data-browse>Explorar catálogo</button></div>`;
    return;
  }
  quoteItems.innerHTML = items.map(({ product, quantity }) => `
    <article class="quote-item" data-item="${product.id}">
      <img src="assets/${product.imagen}.webp" alt="" width="70" height="65">
      <div>
        <h3>${product.nombre}</h3>
        <p class="item-price">${formatPrice.format(product.precio)} por unidad</p>
        <div class="quote-item-controls">
          <button class="qty" type="button" data-step="-1" aria-disabled="${quantity === 1}" aria-label="Reducir cantidad de ${product.nombre}">${icon('minus')}</button>
          <output aria-label="Cantidad de ${product.nombre}">${quantity}</output>
          <button class="qty" type="button" data-step="1" aria-disabled="${quantity === maxQuantity}" aria-label="Aumentar cantidad de ${product.nombre}">${icon('plus')}</button>
          <button class="remove-item" type="button" data-remove aria-label="Quitar ${product.nombre}">Quitar</button>
        </div>
      </div>
    </article>`).join('');
  quoteTotal.textContent = subtotal(items);
  const quoteUrl = whatsapp(quoteMessage(items));
  const longQuote = quoteUrl.length > compactQuoteUrlLimit;
  quoteWhatsApp.href = longQuote ? `https://wa.me/${phone}` : quoteUrl;
  quoteWhatsAppLabel.textContent = longQuote ? 'Abrir WhatsApp' : 'Enviar consulta por WhatsApp';
  quoteInstructions.textContent = longQuote
    ? 'Para enviar esta cotización, copia la lista y pégala en el chat de WhatsApp.'
    : 'Confirma por WhatsApp el precio final, el stock y la entrega.';
}

function setQuantity(id, quantity) {
  if (quantity > maxQuantity) return;
  if (quantity > 0) cart[id] = quantity;
  else delete cart[id];
  try {
    localStorage.setItem(cartKey, JSON.stringify(cart));
  } catch {
    // The current selection remains available for the lifetime of this page.
  }
  updateCount();
  if (quoteDialog.open) renderQuote();
}

function announce(message) {
  window.clearTimeout(toastTimeout);
  toast.textContent = message;
  toastTimeout = window.setTimeout(() => { toast.textContent = ''; }, 2800);
}

function addProduct(button) {
  const id = button.dataset.add;
  const quantity = cart[id] || 0;
  if (quantity === maxQuantity) {
    if (button.closest('dialog')) button.textContent = 'Máximo 99 unidades';
    else announce('Puedes cotizar hasta 99 unidades por producto.');
    return;
  }
  setQuantity(id, quantity + 1);
  if (button.closest('dialog')) {
    button.textContent = `Agregado (${quantity + 1})`;
  } else {
    announce(`${productsById.get(id).nombre} agregado a tu cotización.`);
  }
}

function setMenu(open) {
  nav.classList.toggle('is-open', open);
  menuButton.setAttribute('aria-expanded', String(open));
  menuButton.setAttribute('aria-label', open ? 'Cerrar menú' : 'Abrir menú');
  menuButton.querySelector('[data-icon]').innerHTML = icon(open ? 'close' : 'menu');
}

function resetPage() {
  page = 1;
  renderCatalog();
}

function selectCategory(name, { clearSearch = false, syncUrl = true } = {}) {
  const categoryChanged = category !== name;
  category = name;
  if (clearSearch) search.value = '';
  if (categoryChanged || clearSearch) {
    lightTone.value = '';
    renderCollectionFilters();
  }
  if (syncUrl) {
    const url = new URL(location.href);
    if (name === 'Todo') url.searchParams.delete('categoria');
    else url.searchParams.set('categoria', categorySlug(name));
    history.replaceState(null, '', url);
  }
  resetPage();
}

filters.innerHTML = categories.map(name => {
  const count = name === 'Todo' ? catalogo.length : catalogo.filter(product => product.categoria === name).length;
  return `<button class="filter" type="button" data-category="${name}">${name}<span aria-hidden="true">${count}</span></button>`;
}).join('');
filters.addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  selectCategory(button.dataset.category);
});
pagination.addEventListener('click', event => {
  const button = event.target.closest('[data-page]');
  if (!button || button.disabled) return;
  page = Number(button.dataset.page);
  renderCatalog();
  resultCount.focus({ preventScroll: true });
  resultCount.scrollIntoView({ block: 'start', behavior: 'instant' });
});
resultCount.tabIndex = -1;
search.addEventListener('search', resetPage);
search.addEventListener('input', resetPage);
lightTone.addEventListener('change', resetPage);
extraFilters.addEventListener('change', resetPage);
window.addEventListener('popstate', () => {
  const fromUrl = categoryFromUrl();
  if (fromUrl !== category) selectCategory(fromUrl, { clearSearch: true, syncUrl: false });
});
sort.addEventListener('change', resetPage);
document.querySelector('[data-search-jump]').addEventListener('click', () => {
  document.querySelector('#catalogo').scrollIntoView();
  search.focus({ preventScroll: true });
});
menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('is-open')));
nav.addEventListener('click', event => {
  const link = event.target.closest('a');
  if (!link) return;
  nav.querySelector('.current')?.classList.remove('current');
  link.classList.add('current');
  setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('is-open')) {
    setMenu(false);
    menuButton.focus();
  }
});
document.querySelectorAll('[data-filter-link]').forEach(link => {
  link.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    selectCategory(link.dataset.filterLink, { clearSearch: true });
    location.hash = 'catalogo';
    document.querySelector('#catalogo').scrollIntoView();
    filters.querySelector('[aria-pressed="true"]').focus({ preventScroll: true });
  });
});
products.addEventListener('click', event => {
  const trigger = event.target.closest('[data-detail]');
  if (trigger) openProduct(productsById.get(trigger.dataset.detail));
  if (!event.target.closest('[data-reset]')) return;
  selectCategory('Todo', { clearSearch: true });
  filters.querySelector('button').focus();
});
document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-add]');
  if (trigger) addProduct(trigger);
});
for (const dialog of [productDialog, quoteDialog]) {
  dialog.querySelector('[data-close]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  });
}
cartButton.addEventListener('click', () => {
  renderQuote();
  quoteDialog.showModal();
});
quoteItems.addEventListener('click', event => {
  if (event.target.closest('[data-browse]')) {
    quoteDialog.close();
    document.querySelector('#catalogo').scrollIntoView();
    filters.querySelector('button').focus({ preventScroll: true });
    return;
  }
  const button = event.target.closest('[data-step], [data-remove]');
  if (!button || button.getAttribute('aria-disabled') === 'true') return;
  const id = button.closest('[data-item]').dataset.item;
  if (button.hasAttribute('data-remove')) {
    setQuantity(id, 0);
    (quoteItems.querySelector('[data-remove], [data-browse]') ?? quoteDialog.querySelector('[data-close]')).focus();
    return;
  }
  setQuantity(id, cart[id] + Number(button.dataset.step));
  quoteItems.querySelector(`[data-item="${id}"] [data-step="${button.dataset.step}"]`)?.focus();
});
copyButton.addEventListener('click', async () => {
  window.clearTimeout(copyTimeout);
  try {
    await navigator.clipboard.writeText(quoteMessage(entries()));
    copyButton.textContent = 'Lista copiada';
  } catch {
    copyButton.textContent = 'Usa el botón de WhatsApp para compartir';
  }
  copyTimeout = window.setTimeout(() => { copyButton.textContent = 'Copiar lista de productos'; }, 2500);
});
document.querySelector('[data-project-contact]').href = whatsapp('Hola, VALUZILUMINACION. Quisiera cotizar la iluminación de un proyecto. Les puedo enviar los detalles del espacio y las cantidades.');
document.querySelector('[data-project-contact]').target = '_blank';
document.querySelector('[data-project-contact]').rel = 'noopener noreferrer';
document.querySelector('[data-whatsapp-contact]').href = whatsapp('Hola, VALUZILUMINACION. Tengo una consulta sobre sus productos de iluminación.');
renderCollectionFilters();
renderCatalog();
updateCount();

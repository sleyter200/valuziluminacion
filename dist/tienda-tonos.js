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

const categories = ['Todo', 'Novedades', 'Referencias en Ecuador', 'Lámparas', 'Apliques', 'Paneles y spots', 'Focos', 'Exterior', 'Solar', 'Emergencia', 'Decoración LED', 'Perfiles para cintas LED', 'Árboles decorativos', 'Comercial e industrial', 'Accesorios'];
const collectionFilters = {
  'Perfiles para cintas LED': [['Montaje', 'Todos los montajes'], ['Longitud', 'Todas las longitudes']],
  'Árboles decorativos': [['Color', 'Todos los colores'], ['Altura', 'Todas las alturas'], ['Ambiente', 'Todos los ambientes'], ['Forma', 'Todas las formas']],
};
const featuredProducts = new Set(['VL-101', 'VL-102', 'VL-103', 'VL-111', 'VL-120', 'VL-163', 'VL-178', 'VL-184', 'VL-189', 'VL-206', 'VL-210', 'VL-211', 'VL-215', 'VL-216', 'VL-217', 'VL-222', 'VL-224', 'VL-225']);
const pageSize = 16;
const compactQuoteUrlLimit = 3500;
const productsById = new Map(catalogo.map(product => [product.id, product]));
const displayedProducts = modelosCatalogo;
const modelsById = new Map(displayedProducts.map(product => [product.id, product]));
const recentReference = product => product.referenciaReciente ?? (product.esNovedad ? Number(product.id.slice(3)) : 0);
const recentProducts = displayedProducts
  .filter(product => recentReference(product))
  .sort((a, b) => recentReference(b) - recentReference(a))
  .slice(0, 50);
const selectedTones = new Map();
const selectedVariants = new Map();
const formatPrice = new Intl.NumberFormat('es-EC', { style: 'currency', currency: 'USD' });
const priceOnRequest = 'Precio a consultar';
const phone = '593997528375';
const cartKey = 'valuz-cotizacion-v1';
const maxQuantity = 99;
const filters = document.querySelector('#filters');
const products = document.querySelector('#products');
const resultCount = document.querySelector('#result-count');
const ecuadorNote = document.querySelector('#ecuador-note');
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
const quoteTotalLabel = document.querySelector('#quote-total-label');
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

function productsInCategory(name) {
  if (name === 'Todo') return displayedProducts;
  if (name === 'Novedades') return recentProducts;
  if (name === 'Referencias en Ecuador') return displayedProducts.filter(product => product.origen);
  return displayedProducts.filter(product => product.categoria === name);
}

function productPrice(product) {
  return product.precio === null ? priceOnRequest : formatPrice.format(product.precio);
}

function comparePrices(a, b, direction) {
  const priceA = minimumPrice(a);
  const priceB = minimumPrice(b);
  return Number(priceA === null) - Number(priceB === null)
    || direction * ((priceA ?? 0) - (priceB ?? 0));
}

function variantsOf(product) {
  return product.opciones ?? [product];
}

function minimumPrice(product) {
  const prices = variantsOf(product).map(variant => variant.precio).filter(price => price !== null);
  return prices.length ? Math.min(...prices) : null;
}

const familySearchTerms = {
  perfilLed: 'riel rieles canal canales perfiles cinta cintas tira tiras led difusor aluminio',
  arbol: 'arboles arbolito arbolitos flores floral decoracion de interior interiores artificial cerezo',
};

const searchTerms = new Map(catalogo.map(product => [product.id, normalize([
  product.id, product.nombre, product.categoria, product.tipo, product.resumen,
  product.palabras, product.origen?.comercio, familySearchTerms[product.tipo], ...product.tonos.map(tone => tonosParaCotizar[tone]),
  ...Object.values(product.variantes ?? {}).map(variant => variant.referencia), ...product.ficha.flat(),
].join(' ')).split(' ')]));

function matchingVariants(model, words, extra) {
  const modelTerms = normalize(model.nombre).split(' ');
  return variantsOf(model).filter(variant =>
    (!lightTone.value || variant.tonos.some(tone => matchesToneFilter(tone, lightTone.value)))
    && extra.every(control => variant.ficha.some(([key, value]) => key === control.dataset.field && value === control.value))
    && words.every(word => modelTerms.some(term => term.startsWith(word))
      || searchTerms.get(variant.id).some(term => term.startsWith(word)))
  );
}

function whatsapp(message) {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}

function cartLine(product, tone) {
  return tone ? `${product.id}|${tone}` : product.id;
}

function toneFromCart(key) {
  const [id, choice, extra] = key.split('|');
  const product = productsById.get(id);
  if (!product || extra !== undefined) return null;
  if (id === 'VL-177') return { product: productsById.get('VL-107'), tone: '6500' };
  const tone = choice ?? (product.tono ? String(product.tono) : '');
  if (tone && !product.tonos.includes(tone)) return null;
  return { product, tone };
}

function readCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(cartKey));
    const valid = {};
    for (const [key, quantity] of Object.entries(saved ?? {})) {
      const entry = toneFromCart(key);
      if (!entry || !Number.isInteger(quantity) || quantity < 1 || quantity > maxQuantity) continue;
      const line = cartLine(entry.product, entry.tone);
      valid[line] = Math.min((valid[line] ?? 0) + quantity, maxQuantity);
    }
    return valid;
  } catch {
    return {};
  }
}

function selectedTone(product) {
  const filtered = product.tonos.find(tone => matchesToneFilter(tone, lightTone.value));
  return selectedTones.get(product.id) ?? (filtered || (product.tono ? String(product.tono) : ''));
}

function matchesToneFilter(tone, filter) {
  return tone === filter
    || (filter === '3000' && tone === '2700')
    || (filter === '6500' && ['5000', '6000'].includes(tone));
}

function localImage(product, tone) {
  return `assets/${product.variantes?.[tone]?.imagen ?? product.imagen}.webp`;
}

function variantImage(product, tone) {
  return product.origen?.foto ?? localImage(product, tone);
}

function imageFallback(product) {
  return product.origen ? `data-image-fallback="${localImage(product)}"` : '';
}

function tonePicker(product) {
  const tone = selectedTone(product);
  if (!product.tonos.length) return '';
  if (product.tonos.length === 1) return `<p class="tone-fixed"><span class="tone-dot tone-${tone}" aria-hidden="true"></span>${tonosParaCotizar[tone]}</p>`;
  const label = product.consultaBombillo ? 'Tono del bombillo' : 'Tono de luz';
  const options = product.tonos.map(value => `<option value="${value}" ${value === tone ? 'selected' : ''}>${tonosParaCotizar[value]}</option>`).join('');
  return `<label class="tone-picker"><span>${label}</span><select aria-label="${label} de ${product.nombre}" data-choose-tone="${product.id}">
    ${product.consultaBombillo ? '<option value="">Sin preferencia</option>' : ''}${options}
  </select>${icon('chevron')}</label>`;
}

function renderCollectionFilters() {
  const fields = collectionFilters[category] ?? [];
  const collection = fields.length ? productsInCategory(category) : [];
  extraFilters.innerHTML = fields.map(([key, label]) => {
    const values = collection.flatMap(variantsOf)
      .flatMap(product => product.ficha.filter(([field]) => field === key).map(([, value]) => value));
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
  const matches = productsInCategory(category).filter(product => matchingVariants(product, words, extra).length);
  const comparisons = {
    asc: (a, b) => comparePrices(a, b, 1),
    desc: (a, b) => comparePrices(a, b, -1),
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
  const pageNumbers = Array.from({ length: totalPages }, (_, i) => i + 1).filter(number =>
    totalPages <= 7 || number === 1 || number === totalPages || Math.abs(number - page) <= 1
  );
  pagination.innerHTML = `
    <button type="button" data-page="${page - 1}" ${page === 1 ? 'disabled' : ''}>Anterior</button>
    <div class="page-numbers">${pageNumbers.map((number, index) => `
      ${number - pageNumbers[index - 1] > 1 ? '<span class="page-gap" aria-hidden="true">…</span>' : ''}
      <button type="button" data-page="${number}" aria-label="Página ${number}" ${page === number ? 'aria-current="page"' : ''}>${number}</button>
    `).join('')}</div>
    <button type="button" data-page="${page + 1}" ${page === totalPages ? 'disabled' : ''}>Siguiente</button>
  `;
}

function renderCatalog() {
  ecuadorNote.hidden = category !== 'Referencias en Ecuador';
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
    <article class="product" ${product.opciones ? '' : `data-product="${product.id}"`}>
      <button class="product-media${product.tipo === 'arbol' ? ' product-media-floral' : ''}" type="button" data-detail="${product.id}" aria-label="Ver ficha de ${product.nombre}">
        <img src="${variantImage(product, selectedTone(product))}" alt="" width="414" height="414" loading="lazy" data-variant-image ${imageFallback(product)}>
      </button>
      <div class="product-body">
        <p class="category-label">${product.categoria}</p>
        <h3><button type="button" class="product-title" data-detail="${product.id}">${product.nombre}</button></h3>
        <p class="product-meta">${product.resumen}</p>
        ${product.opciones ? '' : tonePicker(product)}
        <div class="product-bottom">
          ${product.opciones
            ? `<span class="product-meta">${product.opciones.length} opciones</span>
              <button type="button" class="button outline" data-detail="${product.id}" aria-label="Ver opciones de ${product.nombre}">Ver opciones</button>`
            : `<span class="price${product.precio === null ? ' price-on-request' : ''}">${productPrice(product)}</span>
              <button type="button" class="button outline" data-add="${product.id}" aria-label="Agregar ${product.nombre} a la cotización">${icon('plus')} Cotizar</button>`}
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

function optionLabel(model, product) {
  const optionFields = {
    'colgante-globo': 'Diámetro',
    'colgante-dorado': 'Diámetro',
    'colgante-tela': 'Diámetro',
    'aplique-globo': 'Diámetro del globo',
  };
  const field = optionFields[model.imagen];
  if (!field) return product.nombre;
  return product.ficha.find(([key]) => key === field)?.[1]
    ?? product.ficha.find(([key]) => key === 'Formato')?.[1]
    ?? 'Medida a consultar';
}

function optionPicker(model, product) {
  if (!model.opciones) return '';
  const options = model.opciones.map(variant =>
    `<option value="${variant.id}" ${variant.id === product.id ? 'selected' : ''}>${optionLabel(model, variant)}</option>`
  ).join('');
  return `<label class="tone-picker"><span>Elige una opción</span><select data-choose-variant="${model.id}">${options}</select>${icon('chevron')}</label>`;
}

function openProduct(model, chosenVariant) {
  const words = normalize(search.value).split(' ').filter(Boolean);
  const extra = [...extraFilters.querySelectorAll('select')].filter(control => control.value);
  const matching = matchingVariants(model, words, extra);
  const preferred = selectedVariants.get(model.id) ?? model.id;
  const product = chosenVariant ?? matching.find(variant => variant.id === preferred) ?? matching[0] ?? variantsOf(model)[0];
  const wasOpen = productDialog.open;
  const referencePhoto = fotosDeReferencia[product.id];
  const specs = product.ficha.filter(([label]) => !product.tonos.length || !['Tono','Tono de luz','Temperatura de color'].includes(label));
  detail.innerHTML = `
    <article class="detail" data-product="${product.id}">
      <img class="detail-image" data-variant-image src="${variantImage(product, selectedTone(product))}" alt="Imagen ilustrativa de ${model.nombre}" width="414" height="414" ${imageFallback(product)}>
      <div class="detail-copy">
        <p class="category-label">${product.categoria} · ${product.id}</p>
        <h2 id="detail-title">${model.nombre}</h2>
        <p>${product.descripcion}</p>
        ${optionPicker(model, product)}
        <dl>${specs.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join('')}</dl>
        ${tonePicker(product)}
        ${product.consultaBombillo ? `<p class="detail-note">El tono se consulta para un bombillo compatible. Confirma si viene incluido.</p>` : ''}
        <div class="detail-bottom">
          <span class="price${product.precio === null ? ' price-on-request' : ''}">${productPrice(product)}</span>
          <button type="button" class="button primary" data-add="${product.id}">Agregar a cotización</button>
        </div>
        <p class="detail-note">${product.precio === null
          ? 'Confirma el modelo, el precio y la disponibilidad con ventas.'
          : 'Especificaciones y precio de referencia. Confirma el modelo disponible.'}</p>
        ${product.origen ? `<p class="detail-note"><a class="source-link" href="${product.origen.url}" target="_blank" rel="noopener noreferrer">Ver ficha en ${product.origen.comercio}</a>. Disponibilidad consultada el 1 de diciembre de 2026.</p>` : ''}
        ${referencePhoto ? `<details class="detail-reference"><summary>Ver foto de referencia</summary>
          <img src="assets/${referencePhoto}.webp" alt="Foto de referencia de la floración del ${product.nombre}" width="690" height="920" loading="lazy">
        </details>` : ''}
      </div>
    </article>
  `;
  if (wasOpen) detail.querySelector('[data-choose-variant]').focus({ preventScroll: true });
  else productDialog.showModal();
}

function entries() {
  return Object.entries(cart).map(([key, quantity]) => ({ key, ...toneFromCart(key), quantity }));
}

function subtotal(items) {
  const priced = items.filter(({ product }) => product.precio !== null);
  if (!priced.length) return null;
  const cents = priced.reduce((total, { product, quantity }) => total + Math.round(product.precio * 100) * quantity, 0);
  return {
    label: priced.length === items.length ? 'Subtotal orientativo' : 'Subtotal de productos con precio',
    value: formatPrice.format(cents / 100),
  };
}

function quoteMessage(items) {
  const lines = items.map(({ product, tone, quantity }) => {
    const ref = product.variantes?.[tone]?.referencia ?? product.id;
    const option = tone ? ` — ${product.consultaBombillo ? 'Bombillo a consultar: ' : ''}${tonosParaCotizar[tone]}` : '';
    const sourceReference = product.origen ? ` · Ref. ${product.origen.referencia}` : '';
    return `• ${quantity} × ${product.nombre} (${ref}${sourceReference})${option}`;
  });
  const total = subtotal(items);
  const message = ['Hola, VALUZILUMINACION. Quisiera cotizar estos productos:', '', ...lines, '', '¿Me confirman el precio final, la disponibilidad y las opciones de entrega?'];
  if (total) message.push(`${total.label}: ${total.value}`);
  return message.join('\n');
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
  quoteItems.innerHTML = items.map(({ key, product, tone, quantity }) => {
    const title = tone ? `${product.nombre}, ${tonosParaCotizar[tone]}` : product.nombre;
    return `
    <article class="quote-item" data-item="${key}">
      <img src="${variantImage(product, tone)}" alt="" width="70" height="65" ${imageFallback(product)}>
      <div>
        <h3>${product.nombre}</h3>
        ${tone ? `<p class="item-tone">${product.consultaBombillo ? 'Bombillo a consultar · ' : ''}${tonosParaCotizar[tone]}</p>` : ''}
        <p class="item-price">${productPrice(product)}${product.precio === null ? '' : ' por unidad'}</p>
        <div class="quote-item-controls">
          <button class="qty" type="button" data-step="-1" aria-disabled="${quantity === 1}" aria-label="Reducir cantidad de ${title}">${icon('minus')}</button>
          <output aria-label="Cantidad de ${title}">${quantity}</output>
          <button class="qty" type="button" data-step="1" aria-disabled="${quantity === maxQuantity}" aria-label="Aumentar cantidad de ${title}">${icon('plus')}</button>
          <button class="remove-item" type="button" data-remove aria-label="Quitar ${title}">Quitar</button>
        </div>
      </div>
    </article>`;
  }).join('');
  const total = subtotal(items);
  quoteTotal.closest('.quote-total').hidden = !total;
  quoteTotalLabel.textContent = total?.label ?? '';
  quoteTotal.textContent = total?.value ?? '';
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
  const product = productsById.get(button.dataset.add);
  const tone = selectedTone(product);
  const key = cartLine(product, tone);
  const quantity = cart[key] || 0;
  if (quantity === maxQuantity) {
    if (button.closest('dialog')) button.textContent = 'Máximo 99 unidades';
    else announce('Puedes cotizar hasta 99 unidades por producto.');
    return;
  }
  setQuantity(key, quantity + 1);
  if (button.closest('dialog')) {
    button.textContent = `Agregado (${quantity + 1})`;
  } else {
    announce(`${product.nombre}${tone ? ` · ${tonosParaCotizar[tone]}` : ''} agregado a tu cotización.`);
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
  const count = productsInCategory(name).length;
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
lightTone.addEventListener('change', () => {
  selectedTones.clear();
  resetPage();
});
document.addEventListener('change', event => {
  const control = event.target.closest('[data-choose-tone]');
  if (!control) return;
  const product = productsById.get(control.dataset.chooseTone);
  const tone = control.value;
  if (!(product.tonos.includes(tone) || (tone === '' && product.consultaBombillo))) return;
  selectedTones.set(product.id, tone);
  document.querySelectorAll(`[data-product="${product.id}"]`).forEach(card => {
    const picker = card.querySelector('[data-choose-tone]');
    if (picker && picker !== control) picker.value = tone;
    card.querySelector('[data-variant-image]').src = variantImage(product, tone);
    const modalButton = card.matches('.detail') ? card.querySelector('[data-add]') : null;
    if (modalButton) modalButton.textContent = 'Agregar a cotización';
  });
});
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
  if (trigger) openProduct(modelsById.get(trigger.dataset.detail));
  if (!event.target.closest('[data-reset]')) return;
  selectCategory('Todo', { clearSearch: true });
  filters.querySelector('button').focus();
});
detail.addEventListener('change', event => {
  const control = event.target.closest('[data-choose-variant]');
  if (!control) return;
  const model = modelsById.get(control.dataset.chooseVariant);
  const variant = model.opciones.find(option => option.id === control.value);
  if (!variant) return;
  selectedVariants.set(model.id, variant.id);
  openProduct(model, variant);
});
document.addEventListener('click', event => {
  const trigger = event.target.closest('[data-add]');
  if (trigger) addProduct(trigger);
});
document.addEventListener('error', event => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.dataset.imageFallback) return;
  const fallback = image.dataset.imageFallback;
  delete image.dataset.imageFallback;
  image.src = fallback;
}, true);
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

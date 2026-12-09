const ADMIN_PASSWORD = "hsadsdjd234fjfd";
const TELEGRAM_CONFIG = {
  enabled: true,
  useServerEndpoint: ['127.0.0.1', 'localhost', '[::1]'].includes(location.hostname), // Set to true on configured PHP hosting.
  serverUrl: 'send.php',
};
const defaultProducts = [
  { id: 'bouquet-01', title: '75 роз в корзине', composition: 'Объёмная композиция в корзине', price: 14000, category: 'basket', shades: ['pink'], photo: 'bouquet-01.jpg', variant: 2 },
  { id: 'bouquet-02', title: '75 роз в корзине', composition: 'Объёмная композиция в корзине', price: 14000, category: 'basket', shades: ['red'], photo: 'bouquet-02.jpg', variant: 1 },
  { id: 'bouquet-03', title: '101 белая роза под ленту', composition: 'Букет с атласной лентой', price: 16050, category: 'ribbon', shades: ['cream'], photo: 'bouquet-03.jpg' },
  { id: 'bouquet-04', title: '9 кустовых хризантем в упаковке', composition: 'Букет в подарочной упаковке', price: 2800, category: 'wrapped', shades: ['cream'], photo: 'bouquet-04.jpg', variant: 2 },
  { id: 'bouquet-05', title: '9 кустовых хризантем в упаковке', composition: 'Букет в подарочной упаковке', price: 2800, category: 'wrapped', shades: ['cream'], photo: 'bouquet-05.jpg', variant: 1 },
  { id: 'bouquet-06', title: '201 роза в корзине', composition: 'Объёмная композиция в корзине', price: 40000, category: 'basket', shades: ['cream'], photo: 'bouquet-06.jpg' },
  { id: 'bouquet-07', title: '25 белых роз под ленту', composition: 'Букет с атласной лентой', price: 4050, category: 'ribbon', shades: ['cream'], photo: 'bouquet-07.jpg' },
  { id: 'bouquet-08', title: '25 роз под ленту', composition: 'Букет с атласной лентой', price: 4050, category: 'ribbon', shades: ['pink'], photo: 'bouquet-08.jpg' },
  { id: 'bouquet-09', title: '25 розовых роз под ленту', composition: 'Букет с атласной лентой', price: 4050, category: 'ribbon', shades: ['pink'], photo: 'bouquet-09.jpg' },
  { id: 'bouquet-10', title: '25 пионовидных роз под ленту', composition: 'Букет с атласной лентой', price: 4550, category: 'ribbon', shades: ['pink'], photo: 'bouquet-10.jpg', variant: 2 },
  { id: 'bouquet-11', title: '25 пионовидных роз под ленту', composition: 'Букет с атласной лентой', price: 4550, category: 'ribbon', shades: ['red'], photo: 'bouquet-11.jpg', variant: 1 },
  { id: 'bouquet-12', title: '25 пионовидных роз в упаковке', composition: 'Букет в подарочной упаковке', price: 4800, category: 'wrapped', shades: ['red'], photo: 'bouquet-12.jpg' },
  { id: 'bouquet-13', title: '19 кустовых хризантем в упаковке', composition: 'Букет в подарочной упаковке', price: 5300, category: 'wrapped', shades: ['cream'], photo: 'bouquet-13.jpg' },
  { id: 'bouquet-14', title: '49 роз под ленту', composition: 'Букет с атласной лентой', price: 8050, category: 'ribbon', shades: ['red'], photo: 'bouquet-14.jpg' },
  { id: 'bouquet-15', title: '49 белых роз в упаковке', composition: 'Букет в подарочной упаковке', price: 8300, category: 'wrapped', shades: ['cream'], photo: 'bouquet-15.jpg' },
  { id: 'bouquet-16', title: '49 красных роз в упаковке', composition: 'Букет в подарочной упаковке', price: 8300, category: 'wrapped', shades: ['red'], photo: 'bouquet-16.jpg' },
  { id: 'bouquet-17', title: '49 пионовидных роз в упаковке', composition: 'Букет в подарочной упаковке', price: 9300, category: 'wrapped', shades: ['red'], photo: 'bouquet-17.jpg', variant: 2 },
  { id: 'bouquet-18', title: '49 пионовидных роз в упаковке', composition: 'Букет в подарочной упаковке', price: 9300, category: 'wrapped', shades: ['pink'], photo: 'bouquet-18.jpg', variant: 1 },
];

const defaultPriceGroups = [
  { id: 'spray-peony', title: 'Кустовые пионовидные розы', step: 10, rows: [[9, 3500], [19, 7000], [29, 10500], [39, 14000], [49, 17500]] },
  { id: 'spray', title: 'Кустовые розы', step: 10, rows: [[9, 2000], [19, 4000], [29, 6000], [39, 8000], [49, 10000]] },
  { id: 'single', title: 'Одноголовые розы', step: 25, rows: [[25, 4000], [49, 8000], [75, 12000], [101, 16000]] },
  { id: 'chrysanthemum', title: 'Кустовая хризантема', step: 10, rows: [[9, 2500], [19, 5000], [29, 7500], [39, 10000], [49, 12500]] },
  { id: 'peony', title: 'Пионовидная роза', step: 25, rows: [[25, 4500], [49, 9000], [75, 13500], [101, 18000]] },
  { id: 'giselle-spray', title: 'Кустовая роза «Giselle»', step: 10, rows: [[9, 3000], [19, 6000], [29, 9000], [39, 12000], [49, 15000]] },
  { id: 'giselle-peony', title: 'Кустовые пионовидные розочки сорта «Giselle»', step: 10, rows: [[9, 3000], [19, 6000], [29, 9000], [39, 12000], [49, 15000]] },
  { id: 'eustoma', title: 'Эустома', step: 10, rows: [[9, 2500], [19, 5000], [29, 7500], [39, 10000], [49, 12500]] },
  { id: 'lilies', title: 'Лилии', step: 5, rows: [[5, 3000], [9, 6000], [15, 9000], [19, 12000], [25, 15000]] },
];
const defaultSettings = {
  catalog: defaultProducts,
  pricelist: defaultPriceGroups.map(({ rows, ...group }) => ({
    ...group,
    tiers: rows.map(([count, price]) => ({ id: `price-${group.id}-${count}`, count, price })),
  })),
  packaging: { ribbon: 50, wrap: 300 },
};

function loadLocal(key, fallback, isValid = Array.isArray) {
  try {
    const saved = localStorage.getItem(key);
    if (saved !== null) {
      try {
        const value = JSON.parse(saved);
        if (isValid(value)) return value;
      } catch {
        // Replace invalid saved data with the defaults below.
      }
    }
    localStorage.setItem(key, JSON.stringify(fallback));
  } catch {
    // The storefront can still run with its defaults.
  }
  return fallback;
}

let products = defaultSettings.catalog;
let priceGroups = defaultSettings.pricelist;
let packagingFees = defaultSettings.packaging;
let orders = loadLocal('katrin_orders', []);
const packagingLabels = { ribbon: 'Лента', wrap: 'Упаковка' };
const bundlesFor = (group) => group.tiers.map((tier) => ({
  ...tier, title: `${group.title} (${tier.count} шт.)`, isPriceList: true,
}));
const getCartProducts = () => [
  ...products.map((product) => ({ ...product, isPriceList: false })),
  ...priceGroups.flatMap(bundlesFor),
];

const byId = (id) => document.getElementById(id);
function setHidden(id, hidden) {
  const element = byId(id);
  if (element) element.hidden = hidden;
}
function setText(id, text) {
  const element = byId(id);
  if (element) element.textContent = text;
}
const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);
const grid = byId('products');
const shade = byId('shade');
const categoryButtons = [...document.querySelectorAll('[data-category]')];
const dialog = byId('cart');
const cartItems = byId('cart-items');
const preorder = byId('preorder');
const packagingOptions = byId('packaging-options');
const form = byId('order-form');
const nameField = form?.elements.namedItem('name');
const contactField = form?.elements.namedItem('contact');
const dateField = form?.elements.namedItem('date');
const dataConsent = byId('data-consent');
const offerAcceptance = byId('offer-acceptance');
const money = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0, useGrouping: 'always' });
const rubles = (value) => money.format(value);
const orderTitle = (product) => product.variant ? `${product.title} (вариант ${product.variant})` : product.title;
const storageKey = 'katrin.arh.cart';
const cookieNoticeKey = 'katrin_cookie_consent';
const cart = new Map();
let activeCategory = 'all';

function restoreCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) || '{}');
    for (const { id } of getCartProducts()) {
      const quantity = saved?.[id];
      if (Number.isSafeInteger(quantity) && quantity > 0) cart.set(id, quantity);
    }
  } catch {
    // The cart still works when local storage is unavailable.
  }
}

function renderCatalog() {
  const showPrices = activeCategory === 'prices';
  setHidden('price-list', !showPrices);
  if (!grid) return;
  grid.hidden = showPrices;
  setHidden('shade-control', showPrices);
  setHidden('catalog-availability', showPrices);
  if (showPrices) {
    setHidden('empty-results', true);
    return;
  }

  const visible = products.filter((product) =>
    (activeCategory === 'all' || product.category === activeCategory)
    && (!shade || shade.value === 'all' || product.shades.includes(shade.value))
  );
  grid.innerHTML = visible.map((product) => `
    <article class="product">
      <img src="${escapeHtml(product.photo)}" alt="${escapeHtml(product.composition)}" loading="lazy" decoding="async">
      <div class="product-copy">
        <h3>${escapeHtml(product.title)}</h3>
        <p class="composition">${escapeHtml(product.composition)}</p>
        <div class="product-actions">
          <strong class="price">${rubles(product.price)}</strong>
          <button class="button primary" type="button" data-add="${escapeHtml(product.id)}" aria-label="В корзину: ${escapeHtml(orderTitle(product))}">В корзину</button>
        </div>
      </div>
    </article>
  `).join('');
  setHidden('empty-results', visible.length > 0);
}

function renderPriceList() {
  const priceGrid = byId('price-grid');
  if (!priceGrid) return;
  priceGrid.innerHTML = priceGroups.map((group) => `
    <article class="price-card">
      <header class="price-card-header">
        <p class="price-step">Заказ кратно ${group.step} шт.</p>
        <h4>${escapeHtml(group.title)}</h4>
      </header>
      <ul class="price-rows">
        ${bundlesFor(group).map((bundle) => `
          <li class="price-row">
            <span class="stem-count">${bundle.count} шт.</span>
            <strong class="price">${rubles(bundle.price)}</strong>
            <button type="button" class="button primary price-add" data-add="${escapeHtml(bundle.id)}" data-add-label="+ В корзину" aria-label="В корзину: ${escapeHtml(bundle.title)}">+ В корзину</button>
          </li>
        `).join('')}
      </ul>
    </article>
  `).join('');
}

function cartSummary() {
  const items = getCartProducts().filter(({ id }) => cart.has(id)).map((product) => ({
    ...product,
    quantity: cart.get(product.id),
  }));
  const flowersSubtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const hasPriceList = items.some((item) => item.isPriceList);
  const packagingKey = packagingOptions?.querySelector('input:checked')?.value || 'ribbon';
  const packaging = hasPriceList ? { label: packagingLabels[packagingKey], cost: packagingFees[packagingKey] } : null;
  const discount = preorder?.checked ? Math.round(flowersSubtotal * 0.05) : 0;
  const total = flowersSubtotal - discount + (packaging?.cost ?? 0);
  return { items, hasPriceList, packaging, discount, total };
}

function renderTotals() {
  const { packaging, discount, total } = cartSummary();
  setHidden('discount-row', discount === 0);
  setText('discount-value', `−${rubles(discount)}`);
  setHidden('packaging-row', !packaging);
  setText('packaging-label', packaging ? `Оформление (${packaging.label})` : '');
  setText('packaging-cost', packaging ? rubles(packaging.cost) : '');
  setText('total', rubles(total));
}

function renderCart() {
  const { items, hasPriceList } = cartSummary();
  setHidden('packaging-options', !hasPriceList);
  const ribbon = byId('packaging-ribbon');
  if (ribbon && !hasPriceList) ribbon.checked = true;
  setText('cart-count', items.reduce((sum, item) => sum + item.quantity, 0));
  setHidden('empty-cart', items.length > 0);
  setHidden('checkout', items.length === 0);
  if (!cartItems) return;
  cartItems.innerHTML = items.map((item) => `
    <li class="cart-item${item.photo ? '' : ' cart-item-text'}" data-item="${item.id}">
      ${item.photo ? `<img src="${escapeHtml(item.photo)}" alt="">` : ''}
      <div><h3>${escapeHtml(orderTitle(item))}</h3><span class="price">${rubles(item.price * item.quantity)}</span></div>
      <div>
        <div class="quantity">
          <button type="button" data-action="minus" aria-label="Уменьшить количество: ${escapeHtml(item.title)}" ${item.quantity === 1 ? 'disabled' : ''}>−</button>
          <span>${item.quantity}</span>
          <button type="button" data-action="plus" aria-label="Увеличить количество: ${escapeHtml(item.title)}">+</button>
        </div>
        <button type="button" class="remove-item" data-action="remove" aria-label="Удалить из корзины: ${escapeHtml(item.title)}">Удалить</button>
      </div>
    </li>
  `).join('');
  renderTotals();
}

function setQuantity(id, quantity) {
  if (quantity > 0) cart.set(id, quantity);
  else cart.delete(id);
  try {
    localStorage.setItem(storageKey, JSON.stringify(Object.fromEntries(cart)));
  } catch {
    // Keep using the in-memory cart.
  }
  renderCart();
}

function selectCategory(category) {
  activeCategory = category;
  for (const button of categoryButtons) {
    button.setAttribute('aria-pressed', String(button.dataset.category === category));
  }
  renderCatalog();
}

for (const button of categoryButtons) {
  button.addEventListener('click', () => selectCategory(button.dataset.category));
}
byId('nav-catalog')?.addEventListener('click', () => selectCategory('all'));
byId('nav-prices')?.addEventListener('click', () => selectCategory('prices'));
shade?.addEventListener('change', renderCatalog);
byId('catalog')?.addEventListener('click', (event) => {
  const button = event.target.closest('[data-add]');
  if (!button) return;
  const id = button.dataset.add;
  setQuantity(id, (cart.get(id) || 0) + 1);
  showConfirmation(false);
  button.textContent = 'Добавлено ✓';
  clearTimeout(button.feedbackTimer);
  button.feedbackTimer = setTimeout(() => { button.textContent = button.dataset.addLabel || 'В корзину'; }, 1100);
});

cartItems?.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const { item: id } = button.closest('[data-item]').dataset;
  const { action } = button.dataset;
  const quantity = cart.get(id);
  setQuantity(id, action === 'remove' ? 0 : quantity + (action === 'plus' ? 1 : -1));
  const row = cartItems.querySelector(`[data-item="${id}"]`);
  const focusTarget = row?.querySelector(`[data-action="${action}"]:not(:disabled)`)
    || row?.querySelector('[data-action="plus"]')
    || cartItems.querySelector('[data-action="plus"]')
    || byId('browse-catalog');
  focusTarget?.focus();
});
preorder?.addEventListener('change', renderTotals);
packagingOptions?.addEventListener('change', renderTotals);

function showConfirmation(show) {
  setHidden('cart-content', show);
  setHidden('confirmation', !show);
  const drawer = byId('drawer-body');
  if (drawer) drawer.scrollTop = 0;
}

function setDateMinimum() {
  if (!dateField) return;
  const today = new Date();
  const parts = [today.getFullYear(), today.getMonth() + 1, today.getDate()];
  dateField.min = parts.map((part) => String(part).padStart(2, '0')).join('-');
}

byId('open-cart')?.addEventListener('click', () => {
  setDateMinimum();
  if (!dialog?.open) dialog?.showModal?.();
});
byId('close-cart')?.addEventListener('click', () => dialog?.close());
byId('browse-catalog')?.addEventListener('click', () => dialog?.close());
dialog?.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right) dialog.close();
});
byId('edit-order')?.addEventListener('click', () => {
  showConfirmation(false);
  nameField?.focus();
});

for (const link of document.querySelectorAll('[data-legal]')) {
  link.addEventListener('click', (event) => {
    event.preventDefault();
    const popup = byId(link.dataset.legal);
    if (!popup?.open) popup?.showModal?.();
  });
}
for (const popup of document.querySelectorAll('.legal-dialog')) {
  popup.querySelector('[data-close-legal]')?.addEventListener('click', () => popup.close());
  popup.addEventListener('click', (event) => {
    if (event.target !== popup) return;
    const { left, right, top, bottom } = popup.getBoundingClientRect();
    const { clientX, clientY } = event;
    if (clientX < left || clientX > right || clientY < top || clientY > bottom) popup.close();
  });
}

const cookieNotice = byId('cookie-notice');
try {
  setHidden('cookie-notice', localStorage.getItem(cookieNoticeKey) === 'true');
} catch {
  setHidden('cookie-notice', false);
}
byId('acknowledge-cookies')?.addEventListener('click', async () => {
  try {
    localStorage.setItem(cookieNoticeKey, 'true');
  } catch {
    // The notice can still be dismissed on this page.
  }
  if (!cookieNotice) return;
  cookieNotice.inert = true;
  cookieNotice.classList.add('is-dismissing');
  await Promise.allSettled((cookieNotice.getAnimations?.() ?? []).map((animation) => animation.finished));
  cookieNotice.hidden = true;
});

for (const [field, message] of [
  [dataConsent, 'Пожалуйста, подтвердите согласие на обработку персональных данных.'],
  [offerAcceptance, 'Пожалуйста, подтвердите принятие условий публичной оферты.'],
]) {
  field?.addEventListener('invalid', () => field.setCustomValidity(field.checked ? '' : message));
  field?.addEventListener('change', () => field.setCustomValidity(''));
}
for (const field of [nameField, contactField]) {
  field?.addEventListener('input', () => {
    field.setCustomValidity('');
    if (field === contactField) setHidden('contact-error', true);
  });
}

let orderSubmitting = false;
form?.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (orderSubmitting) return;
  if (!dataConsent?.checked || !offerAcceptance?.checked) {
    form.reportValidity();
    return;
  }
  const { items, packaging, discount, total } = cartSummary();
  if (!items.length || !nameField || !contactField || !dateField) return;

  const name = nameField.value.trim();
  const contact = contactField.value.trim();
  const digits = contact.replace(/\D/g, '');
  const phone = /^\+?[\d\s().-]+$/.test(contact) && digits.length >= 7 && digits.length <= 15;
  const telegram = /^@[a-z\d_]{4,32}$/i.test(contact);
  nameField.setCustomValidity(name ? '' : 'Укажите ваше имя.');
  setHidden('contact-error', phone || telegram);
  contactField.setCustomValidity(phone || telegram ? '' : 'Проверьте телефон или имя пользователя Telegram.');
  setDateMinimum();
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const comment = data.get('comment').trim();
  const desiredDate = data.get('date');
  const date = desiredDate.split('-').reverse().join('.');
  const order = saveSubmittedOrder({
    name, contact, method: data.get('method'), desiredDate, comment, packaging, total,
    isPreorder: Boolean(preorder?.checked), discount,
    items: items.map((item) => ({ title: orderTitle(item), quantity: item.quantity, price: item.price })),
  });
  const message = [
    `Здравствуйте! Хочу оформить заказ №${order.id} в katrin.arh.`,
    '',
    ...items.map((item) => `• ${orderTitle(item)} × ${item.quantity} — ${rubles(item.price * item.quantity)}`),
    ...(discount ? [`Предзаказ за 14–16 дней, скидка 5% — ${rubles(discount)}`] : []),
    ...(packaging ? [`Оформление цветов из прайс-листа: ${packaging.label} — ${rubles(packaging.cost)}`] : []),
    `Итого — ${rubles(total)}`,
    '',
    `Имя: ${name}`,
    `Контакт: ${contact}`,
    `Способ получения: ${data.get('method')}`,
    `Желаемая дата: ${date}`,
    ...(comment ? [`Комментарий к заказу: ${comment}`] : []),
    '',
    'Подтверждаю согласие на обработку персональных данных для заказа.',
    'Принимаю условия публичной оферты.',
  ].join('\n');
  const url = new URL('https://t.me/kat0vasiy');
  url.searchParams.set('text', message);
  const sendOrder = byId('send-order');
  if (sendOrder) sendOrder.href = url.href;
  const submitButton = event.submitter || form.querySelector('button[type="submit"]');
  const submitLabel = submitButton?.textContent;
  const useBot = TELEGRAM_CONFIG.enabled && TELEGRAM_CONFIG.useServerEndpoint;
  let notified = false;
  orderSubmitting = true;
  try {
    if (useBot) {
      if (submitButton) {
        submitButton.disabled = true;
        submitButton.textContent = 'Отправляем заказ...';
      }
      notified = await notifyOrder(order);
    }
  } finally {
    orderSubmitting = false;
    if (submitButton && useBot) {
      submitButton.disabled = false;
      submitButton.textContent = submitLabel;
    }
    setText('confirmation-title', notified ? 'Заказ передан менеджеру' : 'Ваш заказ готов к отправке');
    setText('confirmation-message', notified
      ? 'Менеджер katrin.arh свяжется с вами в Telegram или по телефону, чтобы подтвердить наличие цветов и детали заказа.'
      : 'Отправьте подготовленный заказ в Telegram. Менеджер katrin.arh свяжется с вами, чтобы подтвердить наличие цветов и детали заказа.');
    setHidden('send-order', notified);
    showConfirmation(true);
    if (dialog?.open) byId('confirmation-title')?.focus();
  }
});

async function notifyOrder(order) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 15000);
  try {
    const response = await fetch(TELEGRAM_CONFIG.serverUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ ...order, dataConsent: true, offerAcceptance: true }),
      signal: controller.signal,
    });
    if (!response.ok) {
      console.warn('Сервер не принял заказ. Код ответа:', response.status);
      return false;
    }
    const result = await response.json();
    if (result.failed > 0) console.warn('Часть уведомлений Telegram не доставлена. Получателей:', result.failed);
    return result.ok === true && result.notified > 0;
  } catch {
    console.warn('Не удалось получить подтверждение уведомления Telegram.');
    return false;
  } finally {
    clearTimeout(timeout);
  }
}

function refreshStorefront() {
  const validIds = new Set(getCartProducts().map(({ id }) => id));
  for (const id of cart.keys()) {
    if (!validIds.has(id)) cart.delete(id);
  }
  for (const label of document.querySelectorAll('[data-packaging-fee]')) {
    label.textContent = `+${rubles(packagingFees[label.dataset.packagingFee])}`;
  }
  renderPriceList();
  renderCatalog();
  renderCart();
}

const adminSessionKey = 'katrin_admin_session';
const adminLogin = byId('admin-login');
const adminPanel = byId('admin-panel');
const productEditor = byId('admin-product-form');
const pricingEditor = byId('admin-price-list');
const packagingEditor = byId('admin-packaging-form');
const orderList = byId('admin-order-list');
const statuses = ['Новый', 'В работе', 'Выполнен'];
let editingProduct = null;
let lastSubmittedOrder = null;
let adminActive = false;
try {
  adminActive = sessionStorage.getItem(adminSessionKey) === 'true';
} catch {
  // Session storage is optional for the current page.
}

function saveSubmittedOrder(details) {
  const signature = JSON.stringify(details);
  if (signature === lastSubmittedOrder?.signature && lastSubmittedOrder.saved) return lastSubmittedOrder.order;
  const order = signature === lastSubmittedOrder?.signature
    ? lastSubmittedOrder.order
    : { ...details, id: newId('order'), submittedAt: new Date().toISOString(), status: statuses[0] };
  lastSubmittedOrder = { signature, order, saved: false };
  try {
    persistOrders([order, ...loadLocal('katrin_orders', [])]);
    lastSubmittedOrder.saved = true;
  } catch {
    console.warn('Заказ не сохранён в локальном журнале.');
  }
  return order;
}

function persistOrders(next) {
  localStorage.setItem('katrin_orders', JSON.stringify(next));
  orders = next;
}

function newId(prefix) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

function showAdminStatus(message) {
  setText('admin-status', message);
  setHidden('admin-status', !message);
}

function adminChange(callback, message = 'Изменения сохранены.') {
  if (!adminActive) return false;
  try {
    callback();
    showAdminStatus(message);
    return true;
  } catch (error) {
    showAdminStatus(error.name === 'QuotaExceededError'
      ? 'В хранилище браузера не хватает места. Попробуйте уменьшить фото или удалите ненужные записи.'
      : error.message || 'Не удалось сохранить изменения.');
    return false;
  }
}

function saveSettings(changes) {
  const entries = Object.entries(changes).map(([name, value]) => {
    const key = `katrin_${name}`;
    return { key, previous: localStorage.getItem(key), next: JSON.stringify(value) };
  });
  const applied = [];
  try {
    for (const entry of entries) {
      localStorage.setItem(entry.key, entry.next);
      applied.push(entry);
    }
  } catch (error) {
    for (const { key, previous } of applied.reverse()) {
      if (previous === null) localStorage.removeItem(key);
      else localStorage.setItem(key, previous);
    }
    throw error;
  }
  products = changes.catalog ?? products;
  priceGroups = changes.pricelist ?? priceGroups;
  packagingFees = changes.packaging ?? packagingFees;
  refreshStorefront();
}

function openAdmin() {
  const popup = adminActive ? adminPanel : adminLogin;
  if (!popup || popup.open) return;
  popup.showModal?.();
  if (!adminActive) {
    setHidden('admin-login-error', true);
    return;
  }
  renderAdminProducts();
  renderAdminPrices();
  renderAdminOrders();
  showAdminStatus('');
}

setHidden('admin-bar', !adminActive);
byId('open-admin-panel')?.addEventListener('click', openAdmin);
for (const popup of [adminLogin, adminPanel]) {
  popup?.querySelector('[data-admin-close]')?.addEventListener('click', () => popup.close());
}
byId('admin-login-form')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const login = event.currentTarget;
  const password = login.elements.namedItem('password');
  if (password?.value !== ADMIN_PASSWORD) {
    setHidden('admin-login-error', false);
    password?.select();
    return;
  }
  adminActive = true;
  try { sessionStorage.setItem(adminSessionKey, 'true'); } catch { /* This page remains active. */ }
  login.reset();
  adminLogin?.close();
  setHidden('admin-bar', false);
  openAdmin();
});

byId('admin-logout')?.addEventListener('click', () => {
  adminActive = false;
  try { sessionStorage.removeItem(adminSessionKey); } catch { /* The current page is logged out. */ }
  adminPanel?.close();
  setHidden('admin-bar', true);
  orderList?.replaceChildren();
  resetProductEditor();
  const url = new URL(location.href);
  url.searchParams.delete('admin');
  if (url.hash === '#admin') url.hash = '';
  try { history.replaceState(null, '', url.href); } catch { /* Some file previews restrict history. */ }
  byId('open-cart')?.focus();
});

const adminTabs = [...(adminPanel?.querySelectorAll('[data-admin-tab]') ?? [])];
for (const tab of adminTabs) {
  tab.addEventListener('click', () => {
    for (const option of adminTabs) {
      const selected = option === tab;
      option.setAttribute('aria-pressed', String(selected));
      setHidden(option.getAttribute('aria-controls'), !selected);
    }
    showAdminStatus('');
  });
}

const isPrice = (value) => Number.isSafeInteger(value) && value >= 0 && value <= 10000000;
const isCount = (value) => Number.isSafeInteger(value) && value > 0 && value <= 10000;
const isId = (value) => typeof value === 'string' && /^[a-z\d][a-z\d-]{0,100}$/i.test(value);
const isText = (value, limit) => typeof value === 'string' && value.trim().length > 0 && value.length <= limit;
function isPhoto(value) {
  if (typeof value !== 'string' || value.length > 2000000) return false;
  if (/^data:image\/jpeg;base64,[a-z\d+/]+={0,2}$/i.test(value)) return true;
  if (!value || /[\u0000-\u001f<>]/.test(value)) return false;
  try {
    const url = new URL(value, document.baseURI);
    return ['http:', 'https:'].includes(url.protocol) || (url.protocol === 'file:' && !/^\w+:/i.test(value));
  } catch {
    return false;
  }
}

function compressPhoto(file) {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      try {
        const ratio = Math.min(1, 800 / image.naturalWidth, 1600 / image.naturalHeight);
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(image.naturalWidth * ratio));
        canvas.height = Math.max(1, Math.round(image.naturalHeight * ratio));
        const context = canvas.getContext('2d');
        context.fillStyle = '#fff';
        context.fillRect(0, 0, canvas.width, canvas.height);
        context.drawImage(image, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.8));
      } catch {
        reject(new Error('Не удалось обработать фото.'));
      } finally {
        URL.revokeObjectURL(url);
      }
    };
    image.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('Выберите файл изображения, который поддерживает браузер.'));
    };
    image.src = url;
  });
}

function resetProductEditor() {
  editingProduct = null;
  productEditor?.reset();
  setText('admin-product-title', 'Добавить букет');
  setHidden('admin-cancel-product', true);
}
function renderAdminProducts() {
  const productList = byId('admin-product-list');
  if (!productList) return;
  productList.innerHTML = products.map((product) => `
    <article class="admin-card admin-product-row">
      <img src="${escapeHtml(product.photo)}" alt="" loading="lazy">
      <div><h3>${escapeHtml(orderTitle(product))}</h3><p>${rubles(product.price)}</p></div>
      <div class="admin-actions">
        <button type="button" class="button secondary" data-edit-product="${escapeHtml(product.id)}">Редактировать</button>
        <button type="button" class="button secondary" data-delete-product="${escapeHtml(product.id)}">Удалить</button>
      </div>
    </article>`).join('') || '<p>В каталоге пока нет букетов.</p>';
}
byId('admin-cancel-product')?.addEventListener('click', resetProductEditor);
byId('admin-product-list')?.addEventListener('click', (event) => {
  const button = event.target.closest('button');
  if (!adminActive || !button) return;
  const product = products.find(({ id }) => id === (button.dataset.editProduct || button.dataset.deleteProduct));
  if (!product) return;
  if (button.dataset.deleteProduct) {
    if (confirm(`Удалить букет «${product.title}»?`)) adminChange(() => {
      saveSettings({ catalog: products.filter(({ id }) => id !== product.id) });
      if (editingProduct === product.id) resetProductEditor();
      renderAdminProducts();
    });
    return;
  }
  if (!productEditor) return;
  resetProductEditor();
  editingProduct = product.id;
  for (const field of ['title', 'price', 'category', 'composition']) productEditor.elements[field].value = product[field];
  productEditor.elements.shade.value = product.shades[0];
  productEditor.elements.photo.value = product.photo.startsWith('data:') ? '' : product.photo;
  setText('admin-product-title', 'Редактировать букет');
  setHidden('admin-cancel-product', false);
  productEditor.elements.title.focus();
});

productEditor?.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!adminActive) return;
  const data = new FormData(productEditor);
  const current = products.find(({ id }) => id === editingProduct);
  const submit = event.submitter || productEditor.querySelector('[type=submit]');
  submit.disabled = true;
  try {
    const file = data.get('upload');
    const photo = file.size ? await compressPhoto(file) : data.get('photo').trim() || current?.photo;
    if (!adminActive || editingProduct !== (current?.id ?? null)) return;
    adminChange(() => {
      const title = data.get('title').trim();
      const composition = data.get('composition').trim();
      const price = Number(data.get('price'));
      if (!title || !composition || !isPrice(price) || !isPhoto(photo)) throw new Error('Проверьте название, описание, цену и ссылку на фото или загрузите изображение.');
      const next = { ...current, id: current?.id ?? newId('bouquet'), title, composition, price, photo, category: data.get('category'), shades: [data.get('shade')] };
      saveSettings({ catalog: current ? products.map((product) => product.id === current.id ? next : product) : [...products, next] });
      resetProductEditor();
      renderAdminProducts();
    });
  } catch (error) {
    showAdminStatus(error.message);
  } finally {
    submit.disabled = false;
  }
});

function tierFields(tier = {}) {
  return `<div class="admin-fields admin-tier" data-tier-id="${escapeHtml(tier.id ?? '')}">
    <label>Стеблей <input name="count" type="number" min="1" max="10000" step="1" value="${tier.count ?? ''}" required></label>
    <label>Цена, ₽ <input name="price" type="number" min="0" max="10000000" step="1" value="${tier.price ?? ''}" required></label>
    <button class="button secondary" type="button" data-tier-remove>Удалить строку</button>
  </div>`;
}

function groupEditor(group) {
  return `<form class="admin-form admin-card admin-group" data-group-id="${escapeHtml(group.id ?? '')}">
    <div class="admin-fields">
      <label>Вид цветов <input name="title" value="${escapeHtml(group.title)}" maxlength="120" required></label>
      <label>Шаг заказа, шт. <input name="step" type="number" min="1" max="10000" step="1" value="${group.step}" required></label>
    </div>
    <div class="admin-tier-list">${group.tiers.map(tierFields).join('')}</div>
    <div class="admin-actions">
      <button class="button secondary" type="button" data-tier-add>Добавить строку</button>
      <button class="button primary" type="submit">Сохранить вид цветов</button>
    </div>
  </form>`;
}

function renderAdminPrices() {
  if (pricingEditor) pricingEditor.innerHTML = priceGroups.map(groupEditor).join('');
  for (const key of Object.keys(packagingLabels)) {
    const field = packagingEditor?.elements.namedItem(key);
    if (field) field.value = packagingFees[key];
  }
}

byId('admin-add-group')?.addEventListener('click', () => {
  if (!adminActive || !pricingEditor) return;
  pricingEditor.insertAdjacentHTML('afterbegin', groupEditor({ title: '', step: 10, tiers: [{}] }));
  pricingEditor.firstElementChild.elements.title.focus();
});
pricingEditor?.addEventListener('click', (event) => {
  if (!adminActive) return;
  const add = event.target.closest('[data-tier-add]');
  const remove = event.target.closest('[data-tier-remove]');
  if (add) {
    const list = add.closest('form').querySelector('.admin-tier-list');
    list.insertAdjacentHTML('beforeend', tierFields());
    list.lastElementChild.querySelector('input').focus();
  }
  if (remove) remove.closest('.admin-tier').remove();
});
pricingEditor?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!adminActive) return;
  const editor = event.target;
  const id = editor.dataset.groupId || newId('group');
  const title = editor.elements.title.value.trim();
  const step = editor.elements.step.valueAsNumber;
  const tiers = [...editor.querySelectorAll('.admin-tier')].map((row) => ({
    id: row.dataset.tierId || newId('price'),
    count: row.querySelector('[name=count]').valueAsNumber,
    price: row.querySelector('[name=price]').valueAsNumber,
  }));
  adminChange(() => {
    if (!title || !isCount(step) || !validTiers(tiers)) throw new Error('Укажите название, шаг и хотя бы одну строку с уникальным количеством стеблей.');
    const group = { id, title, step, tiers };
    const next = editor.dataset.groupId ? priceGroups.map((entry) => entry.id === id ? group : entry) : [...priceGroups, group];
    saveSettings({ pricelist: next });
    editor.outerHTML = groupEditor(group);
    pricingEditor.querySelector(`[data-group-id="${id}"] [type=submit]`).focus();
  });
});
packagingEditor?.addEventListener('submit', (event) => {
  event.preventDefault();
  const packaging = Object.fromEntries(Object.keys(packagingLabels).map((key) => [key, packagingEditor.elements[key].valueAsNumber]));
  adminChange(() => {
    if (!validPackaging(packaging)) throw new Error('Введите цены оформления в целых рублях.');
    saveSettings({ packaging });
  });
});

function renderAdminOrders() {
  if (!orderList) return;
  orderList.innerHTML = orders.filter((order) => order && typeof order.desiredDate === 'string'
    && Array.isArray(order.items) && order.items.every((item) => item && Number.isSafeInteger(item.quantity)))
    .map((order) => {
    const submitted = new Date(order.submittedAt).toLocaleString('ru-RU');
    return `<article class="admin-card admin-order" data-admin-order="${escapeHtml(order.id)}">
      <h3>${escapeHtml(order.name)} · ${rubles(order.total)}</h3>
      <p>${escapeHtml(submitted)} · ${escapeHtml(order.contact)} · ${escapeHtml(order.method)}</p>
      <p>Желаемая дата: ${escapeHtml(order.desiredDate.split('-').reverse().join('.'))}</p>
      <ul>${order.items.map((item) => `<li>${escapeHtml(item.title)} × ${item.quantity} · ${rubles(item.price * item.quantity)}</li>`).join('')}</ul>
      ${order.packaging ? `<p>Оформление: ${escapeHtml(order.packaging.label)} · ${rubles(order.packaging.cost)}</p>` : ''}
      ${order.comment ? `<p>Комментарий: ${escapeHtml(order.comment)}</p>` : ''}
      <div class="admin-actions">
        <label>Статус <select data-order-status>${statuses.map((status) => `<option${order.status === status ? ' selected' : ''}>${status}</option>`).join('')}</select></label>
        <button type="button" class="button secondary" data-delete-order>Удалить заказ</button>
      </div>
    </article>`;
  }).join('') || '<p>Заказов пока нет.</p>';
}
orderList?.addEventListener('change', (event) => {
  const select = event.target.closest('[data-order-status]');
  if (!adminActive || !select || !statuses.includes(select.value)) return;
  const id = select.closest('[data-admin-order]').dataset.adminOrder;
  if (!adminChange(() => persistOrders(orders.map((order) => order.id === id ? { ...order, status: select.value } : order)))) renderAdminOrders();
});
orderList?.addEventListener('click', (event) => {
  const button = event.target.closest('[data-delete-order]');
  if (!adminActive || !button || !confirm('Удалить этот заказ из журнала?')) return;
  const id = button.closest('[data-admin-order]').dataset.adminOrder;
  adminChange(() => {
    persistOrders(orders.filter((order) => order.id !== id));
    if (lastSubmittedOrder?.order.id === id) lastSubmittedOrder = null;
    renderAdminOrders();
  });
});

function validTiers(tiers) {
  return Array.isArray(tiers) && tiers.length > 0
    && tiers.every((tier) => tier && isId(tier.id) && isCount(tier.count) && isPrice(tier.price))
    && new Set(tiers.map(({ count }) => count)).size === tiers.length;
}

function validPackaging(packaging) {
  return packaging && isPrice(packaging.ribbon) && isPrice(packaging.wrap);
}

function validCatalog(catalog) {
  return Array.isArray(catalog) && catalog.length > 0 && catalog.every((product) => product
    && isId(product.id) && isText(product.title, 120)
    && isText(product.composition, 300) && isPrice(product.price) && isPhoto(product.photo)
    && ['ribbon', 'wrapped', 'basket'].includes(product.category)
    && Array.isArray(product.shades) && product.shades.length > 0
    && product.shades.every((shade) => ['cream', 'pink', 'red'].includes(shade))
    && (product.variant === undefined || isCount(product.variant)));
}

function validPriceList(pricelist) {
  return Array.isArray(pricelist) && pricelist.length > 0 && pricelist.every((group) => group
    && isId(group.id) && isText(group.title, 120) && isCount(group.step) && validTiers(group.tiers));
}

function parseSettings(data) {
  const { catalog, pricelist, packaging } = data ?? {};
  if (!validCatalog(catalog) || !validPriceList(pricelist) || !validPackaging(packaging)) {
    throw new Error('В файле неверный формат каталога, прайса или стоимости оформления.');
  }
  const productIds = [...catalog, ...pricelist.flatMap((group) => group.tiers)].map(({ id }) => id);
  if (new Set(productIds).size !== productIds.length
    || new Set(pricelist.map(({ id }) => id)).size !== pricelist.length) throw new Error('В файле есть повторяющиеся идентификаторы.');
  return { catalog, pricelist, packaging: { ribbon: packaging.ribbon, wrap: packaging.wrap } };
}

byId('admin-export')?.addEventListener('click', () => {
  if (!adminActive) return;
  const settings = { catalog: products, pricelist: priceGroups, packaging: packagingFees };
  const url = URL.createObjectURL(new Blob([JSON.stringify(settings, null, 2)], { type: 'application/json' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'katrin-settings.json';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
const importFile = byId('admin-import-file');
byId('admin-import')?.addEventListener('click', () => { if (adminActive) importFile?.click(); });
importFile?.addEventListener('change', async () => {
  const file = importFile.files[0];
  importFile.value = '';
  if (!file || !adminActive) return;
  try {
    const settings = parseSettings(JSON.parse(await file.text()));
    adminChange(() => {
      saveSettings(settings);
      resetProductEditor();
      renderAdminProducts();
      renderAdminPrices();
    }, 'Настройки импортированы.');
  } catch (error) {
    showAdminStatus(error instanceof SyntaxError ? 'Не удалось прочитать файл JSON.' : error.message);
  }
});
byId('admin-reset')?.addEventListener('click', () => {
  if (!adminActive || !confirm('Вернуть исходный каталог, прайс-лист и стоимость оформления?')) return;
  adminChange(() => {
    saveSettings(defaultSettings);
    resetProductEditor();
    renderAdminProducts();
    renderAdminPrices();
  }, 'Исходные настройки восстановлены.');
});

products = loadLocal('katrin_catalog', defaultSettings.catalog, validCatalog);
priceGroups = loadLocal('katrin_pricelist', defaultSettings.pricelist, validPriceList);
packagingFees = loadLocal('katrin_packaging', defaultSettings.packaging, validPackaging);
restoreCart();
refreshStorefront();

function openAdminFromUrl() {
  if (new URLSearchParams(location.search).get('admin') === '1' || location.hash === '#admin') openAdmin();
}
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', openAdminFromUrl, { once: true });
} else {
  openAdminFromUrl();
}
window.addEventListener('hashchange', openAdminFromUrl);
window.addEventListener('storage', (event) => {
  if (event.key !== 'katrin_orders') return;
  orders = loadLocal('katrin_orders', []);
  if (adminPanel?.open) renderAdminOrders();
});

const http = require("http");
const { URL } = require("url");
const fs = require("fs");
const path = require("path");

const DB_FILE = path.join(__dirname, "db.json");

// ================== ЗАГРУЗКА/СОХРАНЕНИЕ БД ==================
function loadDB() {
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, "utf8");
      return JSON.parse(data);
    }
  } catch (e) {
    console.log("Не удалось загрузить db.json, используется база по умолчанию");
  }
  return {
    users: [
      { id: 1, username: "admin", password: "admin", role: "admin" },
      { id: 2, username: "user", password: "user", role: "user" }
    ],
    places: [
      {
        id: 1,
        name: "ROZICH Русское Поле",
        address: "Таганрог, Русское Поле",
        lat: 47.222,
        lon: 38.917,
        menuDisabled: []
      },
      {
        id: 2,
        name: "ROZICH ONES - Быстрое питание",
        address: "Таганрог, Центральный",
        lat: 47.215,
        lon: 38.923,
        menuDisabled: [6,7,8,12,13,14,19,20,21,22,23,24,25,30,31,32,33,34,35]
      }
    ],
    menu: [
      // Хиты
      { id: 1, cat: "Хиты", name: "Биг Роза", price: 299, img: "https://i.imgur.com/4YQZ6Fq.png",
        options: { type: "burger", removable: ["Лук", "Соус", "Огурцы"] } },
      { id: 2, cat: "Хиты", name: "Биг Тейстов", price: 319, img: "https://i.imgur.com/4YQZ6Fq.png" },

      // Комбо
      { id: 3, cat: "Комбо", name: "Биг Роза Комбо", price: 399, img: "https://i.imgur.com/0XKzn9S.png",
        options: { type: "combo", burgerChoices: [1,2,15], snackChoices: [23,24,25], drinkChoices: [26,27,28,29] } },
      { id: 4, cat: "Комбо", name: "Биг Тейстов Комбо", price: 419, img: "https://i.imgur.com/0XKzn9S.png",
        options: { type: "combo", burgerChoices: [1,2,15], snackChoices: [23,24,25], drinkChoices: [26,27,28,29] } },
      { id: 5, cat: "Комбо", name: "Классик Комбо", price: 349, img: "https://i.imgur.com/0XKzn9S.png",
        options: { type: "combo", burgerChoices: [15,16,17], snackChoices: [23,24,25], drinkChoices: [26,27,28,29] } },

      // Сеты с выбором
      { id: 6, cat: "Сеты", name: "Сет “Куриный удар”", price: 499, img: "https://i.imgur.com/0XKzn9S.png",
        options: { type: "set", items: [
          { type: "chicken", choices: [19,20,21,22], count: 2 },
          { type: "snack", choices: [23,24,25], count: 1 }
        ] } },
      { id: 7, cat: "Сеты", name: "Сет “Друзья”", price: 599, img: "https://i.imgur.com/0XKzn9S.png",
        options: { type: "set", items: [
          { type: "burger", choices: [1,2,15,16,17,18], count: 2 },
          { type: "snack", choices: [23,24,25], count: 2 },
          { type: "drink", choices: [26,27,28,29], count: 2 }
        ] } },
      { id: 8, cat: "Сеты", name: "Сет “Rozich XL”", price: 699, img: "https://i.imgur.com/0XKzn9S.png",
        options: { type: "set", items: [
          { type: "burger", choices: [1,2], count: 2 },
          { type: "snack", choices: [23,24,25], count: 2 },
          { type: "drink", choices: [26,27,28,29], count: 2 }
        ] } },

      // Пары с выбором
      { id: 9, cat: "Пары", name: "Бургер + Кофе", price: 249, img: "https://i.imgur.com/4YQZ6Fq.png",
        options: { type: "pair", burgerChoices: [1,2,15,16,17,18], drinkChoices: [28] } },
      { id: 10, cat: "Пары", name: "Фри + Cola", price: 159, img: "https://i.imgur.com/4YQZ6Fq.png",
        options: { type: "pair", snackChoices: [23], drinkChoices: [26] } },
      { id: 11, cat: "Пары", name: "Чизбургер + Фри", price: 279, img: "https://i.imgur.com/4YQZ6Fq.png",
        options: { type: "pair", burgerChoices: [16], snackChoices: [23] } },

      // Акции
      { id: 12, cat: "Акции", name: "2 Чизбургера", price: 299, img: "https://i.imgur.com/4YQZ6Fq.png" },
      { id: 13, cat: "Акции", name: "Каждый 3-й бургер — -50%", price: 0, img: "https://i.imgur.com/4YQZ6Fq.png" },
      { id: 14, cat: "Акции", name: "Фри в подарок от 600 ₽", price: 0, img: "https://i.imgur.com/4YQZ6Fq.png" },

      // Бургеры
      { id: 15, cat: "Бургеры", name: "Классик Rozich", price: 199, img: "https://i.imgur.com/4YQZ6Fq.png",
        options: { type: "burger", removable: ["Лук", "Соус", "Огурцы"] } },
      { id: 16, cat: "Бургеры", name: "Чизбургер", price: 219, img: "https://i.imgur.com/4YQZ6Fq.png",
        options: { type: "burger", removable: ["Лук", "Соус"] } },
      { id: 17, cat: "Бургеры", name: "Беконбургер", price: 239, img: "https://i.imgur.com/4YQZ6Fq.png",
        options: { type: "burger", removable: ["Лук", "Соус"] } },
      { id: 18, cat: "Бургеры", name: "Острый Rozich", price: 229, img: "https://i.imgur.com/4YQZ6Fq.png",
        options: { type: "burger", removable: ["Лук"] } },

      // Курица
      { id: 19, cat: "Курица", name: "Стрипсы (3 шт)", price: 149, img: "https://i.imgur.com/4YQZ6Fq.png" },
      { id: 20, cat: "Курица", name: "Стрипсы (6 шт)", price: 279, img: "https://i.imgur.com/4YQZ6Fq.png" },
      { id: 21, cat: "Курица", name: "Крылышки (5 шт)", price: 229, img: "https://i.imgur.com/4YQZ6Fq.png" },
      { id: 22, cat: "Курица", name: "Наггетсы (6 шт)", price: 169, img: "https://i.imgur.com/4YQZ6Fq.png" },

      // Закуски
      { id: 23, cat: "Закуски", name: "Картофель фри", price: 109, img: "https://i.imgur.com/4YQZ6Fq.png" },
      { id: 24, cat: "Закуски", name: "Сырные палочки", price: 149, img: "https://i.imgur.com/4YQZ6Fq.png" },
      { id: 25, cat: "Закуски", name: "Луковые кольца", price: 139, img: "https://i.imgur.com/4YQZ6Fq.png" },

      // Напитки
      { id: 26, cat: "Напитки", name: "Cola 0.5", price: 89, img: "https://i.imgur.com/4YQZ6Fq.png" },
      { id: 27, cat: "Напитки", name: "Сок", price: 99, img: "https://i.imgur.com/4YQZ6Fq.png" },
      { id: 28, cat: "Напитки", name: "Кофе", price: 89, img: "https://i.imgur.com/4YQZ6Fq.png" },
      { id: 29, cat: "Напитки", name: "Вода", price: 69, img: "https://i.imgur.com/4YQZ6Fq.png" },

      // Роллы
      { id: 30, cat: "Роллы", name: "Филадельфия", price: 349, img: "https://i.imgur.com/4YQZ6Fq.png",
        options: { type: "roll", removable: ["Огурец", "Авокадо", "Сыр Филадельфия"] } },
      { id: 31, cat: "Роллы", name: "Калифорния", price: 329, img: "https://i.imgur.com/4YQZ6Fq.png",
        options: { type: "roll", removable: ["Икра", "Авокадо"] } },
      { id: 32, cat: "Роллы", name: "Унаги", price: 399, img: "https://i.imgur.com/4YQZ6Fq.png",
        options: { type: "roll", removable: ["Угорь", "Соус"] } },
      { id: 33, cat: "Роллы", name: "Запечённый с лососем", price: 379, img: "https://i.imgur.com/4YQZ6Fq.png" },

      // Шаурма
      { id: 34, cat: "Шаурма", name: "Шаурма с курицей", price: 199, img: "https://i.imgur.com/4YQZ6Fq.png",
        options: { type: "shawarma", removable: ["Лук", "Соус", "Овощи"] } },
      { id: 35, cat: "Шаурма", name: "Шаурма с говядиной", price: 229, img: "https://i.imgur.com/4YQZ6Fq.png",
        options: { type: "shawarma", removable: ["Лук", "Соус", "Овощи"] } }
    ],
    promos: [
      { id: 1, title: "🔥 Твой Фест", text: "Комбо по суперцене сегодня!" }
    ],
    orders: [],
    carts: {}
  };
}

let db = loadDB();

let IDS = {
  user: (db.users?.length ? Math.max(...db.users.map(u => u.id)) : 0) + 1,
  place: (db.places?.length ? Math.max(...db.places.map(p => p.id)) : 0) + 1,
  menu: (db.menu?.length ? Math.max(...db.menu.map(m => m.id)) : 0) + 1,
  promo: (db.promos?.length ? Math.max(...db.promos.map(p => p.id)) : 0) + 1,
  order: (db.orders?.length ? Math.max(...db.orders.map(o => o.id)) : 0) + 1
};

function saveDB() {
  fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
  console.log("💾 Данные сохранены в db.json");
}

process.on("SIGINT", () => {
  saveDB();
  process.exit();
});

// ================== ВСПОМОГАТЕЛЬНЫЕ ФУНКЦИИ ==================
function parseCookies(req) {
  const list = {};
  const cookieHeader = req.headers.cookie;
  if (cookieHeader) {
    cookieHeader.split(';').forEach(cookie => {
      let [name, ...rest] = cookie.split('=');
      name = name?.trim();
      if (!name) return;
      const value = rest.join('=').trim();
      list[name] = decodeURIComponent(value);
    });
  }
  return list;
}

function getCurrentUser(req) {
  const cookies = parseCookies(req);
  const username = cookies.session;
  if (!username) return null;
  return db.users.find(u => u.username === username);
}

function getUserCart(username) {
  if (!db.carts[username]) db.carts[username] = [];
  return db.carts[username];
}

function formatOrderId(id) {
  return `rz-${id}`;
}

// ================== СТИЛИ (ТЁМНАЯ ТЕМА) ==================
const STYLE = `
<style>
  :root {
    --bg: #0a0a0a;
    --surface: #1a1a1a;
    --surface-hover: #2a2a2a;
    --accent: #22c55e;
    --accent-glow: rgba(34, 197, 94, 0.4);
    --text: #ffffff;
    --text-secondary: #a0a0a0;
    --border: #2a2a2a;
    --shadow: 0 4px 20px rgba(0, 0, 0, 0.5);
  }

  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    background: var(--bg);
    color: var(--text);
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, sans-serif;
    line-height: 1.5;
    min-height: 100vh;
  }

  header {
    background: rgba(0, 0, 0, 0.8);
    backdrop-filter: blur(10px);
    -webkit-backdrop-filter: blur(10px);
    border-bottom: 1px solid var(--border);
    padding: 12px 16px;
    position: sticky;
    top: 0;
    z-index: 100;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
  }

  .logo-img {
    height: 40px;
    width: auto;
    object-fit: contain;
    margin-right: auto;
  }

  .logo-text {
    font-weight: 700;
    font-size: 1.5rem;
    background: linear-gradient(135deg, var(--accent), #4ade80);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-right: auto;
  }

  .nav-links {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 16px;
  }

  .nav-links a {
    color: var(--text);
    text-decoration: none;
    font-size: 0.95rem;
    padding: 6px 12px;
    border-radius: 30px;
    transition: 0.2s;
  }

  .nav-links a:hover {
    background: var(--accent);
    color: #000;
  }

  .container {
    max-width: 1200px;
    margin: 0 auto;
    padding: 20px 16px;
  }

  h1 {
    font-size: 2rem;
    margin-bottom: 1rem;
    font-weight: 600;
    background: linear-gradient(135deg, #fff, #c0c0c0);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }

  h2 {
    font-size: 1.5rem;
    margin: 2rem 0 1rem;
    color: var(--text-secondary);
    font-weight: 500;
    border-bottom: 2px solid var(--accent);
    padding-bottom: 0.5rem;
  }

  select, input, textarea {
    background: var(--surface);
    border: 1px solid var(--border);
    color: var(--text);
    padding: 10px 12px;
    border-radius: 30px;
    font-size: 1rem;
    width: 100%;
    max-width: 400px;
    margin-bottom: 16px;
    transition: 0.2s;
  }

  select:focus, input:focus, textarea:focus {
    outline: none;
    border-color: var(--accent);
    box-shadow: 0 0 0 3px var(--accent-glow);
  }

  .radio-group, .checkbox-group {
    display: flex;
    gap: 20px;
    margin: 10px 0;
    flex-wrap: wrap;
  }

  .radio-group label, .checkbox-group label {
    display: flex;
    align-items: center;
    gap: 6px;
    cursor: pointer;
  }

  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
    gap: 20px;
    margin: 20px 0;
  }

  .card {
    background: var(--surface);
    border-radius: 24px;
    padding: 16px;
    transition: 0.3s;
    border: 1px solid var(--border);
    display: flex;
    flex-direction: column;
    box-shadow: var(--shadow);
  }

  .card:hover {
    transform: translateY(-4px);
    border-color: var(--accent);
    box-shadow: 0 12px 30px -8px var(--accent-glow);
  }

  .card img {
    width: 100%;
    height: 160px;
    object-fit: cover;
    border-radius: 20px;
    background: #2a2a2a;
    margin-bottom: 12px;
  }

  .card h3 {
    font-size: 1.25rem;
    font-weight: 600;
    margin-bottom: 4px;
  }

  .card .cat {
    color: var(--text-secondary);
    font-size: 0.85rem;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin-bottom: 8px;
  }

  .card .price {
    font-size: 1.5rem;
    font-weight: 700;
    color: var(--accent);
    margin: 8px 0;
  }

  .card button {
    background: var(--accent);
    border: none;
    color: #000;
    font-weight: 600;
    padding: 12px;
    border-radius: 40px;
    font-size: 1rem;
    cursor: pointer;
    transition: 0.2s;
    margin-top: auto;
    border: 1px solid transparent;
  }

  .card button:hover {
    background: #16a34a;
    box-shadow: 0 0 15px var(--accent-glow);
  }

  .banner {
    background: linear-gradient(145deg, var(--accent), #16a34a);
    color: #000;
    padding: 16px 24px;
    border-radius: 40px;
    font-weight: 700;
    font-size: 1.2rem;
    margin: 16px 0;
    text-align: center;
    box-shadow: var(--shadow);
  }

  .cart-link {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    background: var(--surface);
    padding: 8px 16px;
    border-radius: 40px;
    color: var(--text);
    text-decoration: none;
    border: 1px solid var(--border);
    transition: 0.2s;
    margin: 16px 0;
  }

  .cart-link:hover {
    border-color: var(--accent);
    background: var(--surface-hover);
  }

  .cart-item {
    background: var(--surface);
    border-radius: 20px;
    padding: 16px;
    margin: 8px 0;
    border: 1px solid var(--border);
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
  }

  .cart-item-info {
    flex: 1;
  }

  .cart-item-price {
    font-weight: 700;
    color: var(--accent);
    margin: 0 20px;
  }

  .cart-item button {
    background: #ef4444;
    border: none;
    color: white;
    padding: 6px 12px;
    border-radius: 30px;
    cursor: pointer;
    font-weight: 600;
  }

  .order-item {
    background: var(--surface);
    border-radius: 16px;
    padding: 16px;
    margin: 8px 0;
    border: 1px solid var(--border);
  }

  .admin-table {
    width: 100%;
    border-collapse: collapse;
    background: var(--surface);
    border-radius: 24px;
    overflow: hidden;
    box-shadow: var(--shadow);
  }

  .admin-table td, .admin-table th {
    padding: 12px;
    border-bottom: 1px solid var(--border);
    text-align: left;
  }

  .admin-table th {
    background: var(--accent);
    color: #000;
    font-weight: 600;
  }

  .delete-btn, .role-btn {
    background: #ef4444;
    color: white;
    border: none;
    padding: 6px 12px;
    border-radius: 30px;
    cursor: pointer;
    font-weight: 600;
    transition: 0.2s;
    margin-right: 4px;
  }

  .role-btn {
    background: var(--accent);
    color: #000;
  }

  .delete-btn:hover {
    background: #dc2626;
  }

  .role-btn:hover {
    background: #16a34a;
  }

  .success-message {
    background: #14532d;
    color: var(--accent);
    padding: 16px;
    border-radius: 30px;
    margin: 20px 0;
    text-align: center;
    font-weight: 600;
    border: 1px solid var(--accent);
  }

  /* Адаптивность */
  @media (max-width: 640px) {
    header {
      flex-direction: column;
      align-items: stretch;
    }
    .logo-img, .logo-text {
      margin-right: 0;
      text-align: center;
    }
    .nav-links {
      justify-content: center;
    }
    .grid {
      grid-template-columns: 1fr;
    }
    h1 {
      font-size: 1.5rem;
    }
    .banner {
      font-size: 1rem;
      padding: 12px 16px;
    }
    .cart-item {
      flex-direction: column;
      align-items: flex-start;
      gap: 10px;
    }
    .cart-item-price {
      margin: 0;
    }
  }

  @media (min-width: 641px) and (max-width: 1024px) {
    .grid {
      grid-template-columns: repeat(2, 1fr);
    }
  }
</style>
<meta name="viewport" content="width=device-width, initial-scale=1.0">
`;

// ================== ФУНКЦИЯ ОТОБРАЖЕНИЯ СТРАНИЦЫ ==================
function page(req, res, title, body) {
  const user = getCurrentUser(req);
  let navLinks = '';
  if (!user) {
    navLinks = `<a href="/">Киоск</a> <a href="/login">Вход</a> <a href="/register">Регистрация</a>`;
  } else if (user.role === 'admin') {
    navLinks = `<a href="/">Киоск</a> <a href="/cashier">Кассир</a> <a href="/kitchen">Кухня</a> <a href="/board">Табло</a> <a href="/admin">Админка</a> <a href="/logout">Выход (${user.username})</a>`;
  } else {
    const cart = getUserCart(user.username);
    navLinks = `<a href="/">Киоск</a> <a href="/cart">Корзина (${cart.length})</a> <a href="/logout">Выход (${user.username})</a>`;
  }

  // Проверяем, существует ли файл logo.png для отображения
  const logoPath = path.join(__dirname, 'logo.png');
  const logoExists = fs.existsSync(logoPath);
  const logoSpan = logoExists 
    ? '<img src="/logo.png" alt="ROZICH" class="logo-img">' 
    : '<span class="logo-text">🍔 ROZICH</span>';

  res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
  res.end(`
  <html>
  <head><title>${title}</title>${STYLE}</head>
  <body>
    <header>
      ${logoSpan}
      <div class="nav-links">${navLinks}</div>
    </header>
    <div class="container">${body}</div>
  </body>
  </html>
  `);
}

function getPlace(req) {
  const url = new URL(req.url, "http://x");
  const id = Number(url.searchParams.get("place")) || 1;
  return db.places.find(p => p.id === id) || db.places[0];
}

// ================== КИОСК ==================
function kiosk(req, res) {
  const place = getPlace(req);
  const menu = db.menu.filter(m => !place.menuDisabled.includes(m.id));
  const user = getCurrentUser(req);

  const categories = {};
  menu.forEach(item => {
    if (!categories[item.cat]) categories[item.cat] = [];
    categories[item.cat].push(item);
  });

  let menuHtml = '';
  for (const [cat, items] of Object.entries(categories)) {
    menuHtml += `<h2>${cat}</h2><div class="grid">`;
    items.forEach(m => {
      let optionsHtml = '';
      if (m.options) {
        if (['burger','roll','shawarma'].includes(m.options.type)) {
          optionsHtml += '<div class="checkbox-group">';
          m.options.removable.forEach(ing => {
            optionsHtml += `<label><input type="checkbox" name="remove" value="${ing}"> Без ${ing}</label>`;
          });
          optionsHtml += '</div>';
        } else if (m.options.type === 'combo') {
          optionsHtml = generateComboOptions(m.options);
        } else if (m.options.type === 'set') {
          optionsHtml = generateSetOptions(m.options);
        } else if (m.options.type === 'pair') {
          optionsHtml = generatePairOptions(m.options);
        }
      }

      menuHtml += `
        <div class="card">
          <img src="${m.img}" alt="${m.name}">
          <div class="cat">${m.cat}</div>
          <h3>${m.name}</h3>
          <div class="price">${m.price} ₽</div>
          <form method="POST" action="/add-cart">
            <input type="hidden" name="id" value="${m.id}">
            ${optionsHtml}
            <button type="submit">В корзину</button>
          </form>
        </div>
      `;
    });
    menuHtml += '</div>';
  }

  page(req, res, "Киоск", `
    ${db.promos.map(p => `<div class="banner">${p.title} — ${p.text}</div>`).join("")}
    <h1>🟢 ${place.name}</h1>
    <select onchange="location='/?place='+this.value">
      ${db.places.map(p => `<option value="${p.id}" ${p.id === place.id ? "selected" : ""}>${p.name}</option>`)}
    </select>
    <div class="radio-group">
      <label><input type="radio" name="type" checked> Самовывоз</label>
      <label><input type="radio" name="type"> Доставка</label>
    </div>
    ${menuHtml}
  `);
}

function generateComboOptions(opts) {
  const burgerOpts = opts.burgerChoices.map(id => {
    const b = db.menu.find(b => b.id === id);
    return b ? `<option value="${b.id}">${b.name}</option>` : '';
  }).join('');
  const snackOpts = opts.snackChoices.map(id => {
    const s = db.menu.find(s => s.id === id);
    return s ? `<option value="${s.id}">${s.name}</option>` : '';
  }).join('');
  const drinkOpts = opts.drinkChoices.map(id => {
    const d = db.menu.find(d => d.id === id);
    return d ? `<option value="${d.id}">${d.name}</option>` : '';
  }).join('');
  return `
    <select name="burgerChoice" required><option value="">Бургер</option>${burgerOpts}</select>
    <select name="snackChoice" required><option value="">Закуска</option>${snackOpts}</select>
    <select name="drinkChoice" required><option value="">Напиток</option>${drinkOpts}</select>
  `;
}

function generateSetOptions(opts) {
  let html = '';
  opts.items.forEach((item, idx) => {
    if (item.choices) {
      const choices = item.choices.map(id => {
        const it = db.menu.find(x => x.id === id);
        return it ? `<option value="${it.id}">${it.name}</option>` : '';
      }).join('');
      for (let i = 0; i < item.count; i++) {
        html += `<select name="set_item_${idx}_${i}" required><option value="">Выберите ${item.type}</option>${choices}</select>`;
      }
    }
  });
  return html;
}

function generatePairOptions(opts) {
  let html = '';
  if (opts.burgerChoices) {
    const burgerOpts = opts.burgerChoices.map(id => {
      const b = db.menu.find(b => b.id === id);
      return b ? `<option value="${b.id}">${b.name}</option>` : '';
    }).join('');
    html += `<select name="burgerChoice" required><option value="">Бургер</option>${burgerOpts}</select>`;
  }
  if (opts.snackChoices) {
    const snackOpts = opts.snackChoices.map(id => {
      const s = db.menu.find(s => s.id === id);
      return s ? `<option value="${s.id}">${s.name}</option>` : '';
    }).join('');
    html += `<select name="snackChoice" required><option value="">Закуска</option>${snackOpts}</select>`;
  }
  if (opts.drinkChoices) {
    const drinkOpts = opts.drinkChoices.map(id => {
      const d = db.menu.find(d => d.id === id);
      return d ? `<option value="${d.id}">${d.name}</option>` : '';
    }).join('');
    html += `<select name="drinkChoice" required><option value="">Напиток</option>${drinkOpts}</select>`;
  }
  return html;
}

// ================== ДОБАВЛЕНИЕ В КОРЗИНУ ==================
function addToCart(req, res, params) {
  const user = getCurrentUser(req);
  if (!user) { res.writeHead(302, { Location: "/login" }); return res.end(); }
  const itemId = parseInt(params.get('id'));
  const item = db.menu.find(m => m.id === itemId);
  if (!item) { res.writeHead(302, { Location: "/" }); return res.end(); }

  const options = {};
  if (item.options) {
    if (['burger','roll','shawarma'].includes(item.options.type)) {
      options.remove = params.getAll('remove');
    } else if (item.options.type === 'combo') {
      options.burgerChoice = params.get('burgerChoice');
      options.snackChoice = params.get('snackChoice');
      options.drinkChoice = params.get('drinkChoice');
      if (!options.burgerChoice || !options.snackChoice || !options.drinkChoice) {
        res.writeHead(302, { Location: "/" }); return res.end();
      }
    } else if (item.options.type === 'set') {
      options.selected = {};
      item.options.items.forEach((subItem, idx) => {
        for (let i = 0; i < subItem.count; i++) {
          const val = params.get(`set_item_${idx}_${i}`);
          if (!val) { res.writeHead(302, { Location: "/" }); return res.end(); }
          if (!options.selected[`set_${idx}`]) options.selected[`set_${idx}`] = [];
          options.selected[`set_${idx}`].push(parseInt(val));
        }
      });
    } else if (item.options.type === 'pair') {
      if (item.options.burgerChoices) options.burgerChoice = params.get('burgerChoice');
      if (item.options.snackChoices) options.snackChoice = params.get('snackChoice');
      if (item.options.drinkChoices) options.drinkChoice = params.get('drinkChoice');
      if ((item.options.burgerChoices && !options.burgerChoice) ||
          (item.options.snackChoices && !options.snackChoice) ||
          (item.options.drinkChoices && !options.drinkChoice)) {
        res.writeHead(302, { Location: "/" }); return res.end();
      }
    }
  }

  const cart = getUserCart(user.username);
  cart.push({ ...item, options });
  saveDB();
  res.writeHead(302, { Location: "/" });
  res.end();
}

// ================== КОРЗИНА ==================
function cart(req, res) {
  const user = getCurrentUser(req);
  if (!user) { res.writeHead(302, { Location: "/login" }); return res.end(); }
  const cartItems = getUserCart(user.username);
  const total = cartItems.reduce((s, i) => s + i.price, 0);

  const itemsHtml = cartItems.map((item, index) => {
    let optionsText = '';
    if (item.options) {
      if (item.options.remove && item.options.remove.length) {
        optionsText = `<br><small>Без: ${item.options.remove.join(', ')}</small>`;
      } else if (item.options.burgerChoice) {
        const burger = db.menu.find(b => b.id == item.options.burgerChoice);
        const snack = db.menu.find(s => s.id == item.options.snackChoice);
        const drink = db.menu.find(d => d.id == item.options.drinkChoice);
        optionsText = `<br><small>Бургер: ${burger?.name}, Закуска: ${snack?.name}, Напиток: ${drink?.name}</small>`;
      } else if (item.options.selected) {
        let details = [];
        for (let key in item.options.selected) {
          item.options.selected[key].forEach(id => {
            const it = db.menu.find(x => x.id == id);
            if (it) details.push(it.name);
          });
        }
        optionsText = `<br><small>Состав: ${details.join(', ')}</small>`;
      }
    }
    return `
      <div class="cart-item">
        <div class="cart-item-info"><strong>${item.name}</strong>${optionsText}</div>
        <div class="cart-item-price">${item.price} ₽</div>
        <form method="POST" action="/remove-from-cart"><input type="hidden" name="index" value="${index}"><button>Удалить</button></form>
      </div>
    `;
  }).join('') || '<p>Корзина пуста</p>';

  page(req, res, "Корзина", `
    <h1>🛒 Корзина</h1>${itemsHtml}<h2>Итого: ${total} ₽</h2>
    <form method="POST" action="/checkout"><input name="address" placeholder="Адрес (если доставка)"><button class="cart-link">Оформить заказ</button></form>
  `);
}

function removeFromCart(req, res, params) {
  const user = getCurrentUser(req);
  if (!user) { res.writeHead(302, { Location: "/login" }); return res.end(); }
  const index = parseInt(params.get('index'));
  if (!isNaN(index) && index >= 0) {
    const cart = getUserCart(user.username);
    if (index < cart.length) cart.splice(index, 1);
    saveDB();
  }
  res.writeHead(302, { Location: "/cart" }); res.end();
}

function checkout(req, res, params) {
  const user = getCurrentUser(req);
  if (!user) { res.writeHead(302, { Location: "/login" }); return res.end(); }
  const cartItems = getUserCart(user.username);
  if (cartItems.length === 0) { res.writeHead(302, { Location: "/cart" }); return res.end(); }

  const total = cartItems.reduce((s, i) => s + i.price, 0);
  const orderId = IDS.order++;
  db.orders.push({ id: orderId, items: JSON.parse(JSON.stringify(cartItems)), total, status: "new", placeId: 1, user: user.username });
  db.carts[user.username] = [];
  saveDB();

  page(req, res, "Заказ оформлен", `<div class="success-message">✅ Заказ ${formatOrderId(orderId)} оформлен!</div><a href="/" class="cart-link">В меню</a>`);
}

// ================== КАССИР, КУХНЯ, ТАБЛО ==================
function cashier(req, res) {
  const user = getCurrentUser(req);
  if (!user || user.role !== 'admin') { res.writeHead(302, { Location: "/" }); return res.end(); }
  const place = getPlace(req);
  const orders = db.orders.filter(o => o.placeId === place.id && o.status === "new");
  page(req, res, "Кассир", orders.map(o => `<div class="order-item">Заказ ${formatOrderId(o.id)} — ${o.total} ₽ <a href="/accept?id=${o.id}" style="color:var(--accent);">Принять</a></div>`).join("") || "<p>Новых заказов нет</p>");
}

function kitchen(req, res) {
  const user = getCurrentUser(req);
  if (!user || user.role !== 'admin') { res.writeHead(302, { Location: "/" }); return res.end(); }
  const place = getPlace(req);
  const orders = db.orders.filter(o => o.placeId === place.id && o.status === "accepted");
  page(req, res, "Кухня", orders.map(o => {
    const itemsList = o.items.map(item => {
      let opts = '';
      if (item.options) {
        if (item.options.remove && item.options.remove.length) opts = ` (без ${item.options.remove.join(', ')})`;
        else if (item.options.burgerChoice) {
          const b = db.menu.find(x => x.id == item.options.burgerChoice)?.name;
          const s = db.menu.find(x => x.id == item.options.snackChoice)?.name;
          const d = db.menu.find(x => x.id == item.options.drinkChoice)?.name;
          opts = ` (бургер: ${b}, закуска: ${s}, напиток: ${d})`;
        } else if (item.options.selected) {
          let details = [];
          for (let key in item.options.selected) {
            item.options.selected[key].forEach(id => {
              const it = db.menu.find(x => x.id == id);
              if (it) details.push(it.name);
            });
          }
          opts = ` (${details.join(', ')})`;
        }
      }
      return `<li>${item.name}${opts}</li>`;
    }).join('');
    return `<div class="order-item"><strong>Заказ ${formatOrderId(o.id)}</strong><ul>${itemsList}</ul><a href="/ready?id=${o.id}">Готово</a></div>`;
  }).join("") || "<p>Готовящихся заказов нет</p>");
}

function board(req, res) {
  const user = getCurrentUser(req);
  if (!user || user.role !== 'admin') { res.writeHead(302, { Location: "/" }); return res.end(); }
  const place = getPlace(req);
  const readyOrders = db.orders.filter(o => o.placeId === place.id && o.status === "ready");
  page(req, res, "Табло", `${db.promos.map(p => `<div class="banner">${p.title}</div>`).join("")}${readyOrders.map(o => `<h1 style="font-size:4rem;">${formatOrderId(o.id)}</h1>`).join("")}`);
}

// ================== АДМИНКА (ПОЛНАЯ) ==================
function admin(req, res) {
  const user = getCurrentUser(req);
  if (!user || user.role !== 'admin') {
    res.writeHead(302, { Location: "/" });
    return res.end();
  }

  const placesList = db.places.map(p => `
    <tr><td>${p.id}</td><td>${p.name}</td><td>${p.address}</td>
    <td><form method="POST" action="/delete-place" style="display:inline;"><input type="hidden" name="id" value="${p.id}"><button class="delete-btn">Удалить</button></form></td></tr>
  `).join("");

  const menuList = db.menu.map(m => {
    let optionsInfo = '';
    if (m.options) {
      if (m.options.type === 'burger') optionsInfo = ` (без: ${m.options.removable.join(', ')})`;
      else if (m.options.type === 'combo') optionsInfo = ' (комбо с выбором)';
      else if (m.options.type === 'set') optionsInfo = ' (набор)';
      else if (m.options.type === 'pair') optionsInfo = ' (пара с выбором)';
    }
    return `
      <tr><td>${m.id}</td><td>${m.cat}</td><td>${m.name}${optionsInfo}</td><td>${m.price}</td>
      <td><form method="POST" action="/delete-menu" style="display:inline;"><input type="hidden" name="id" value="${m.id}"><button class="delete-btn">Удалить</button></form></td></tr>
    `;
  }).join("");

  const promosList = db.promos.map(p => `
    <tr><td>${p.id}</td><td>${p.title}</td><td>${p.text}</td>
    <td><form method="POST" action="/delete-promo" style="display:inline;"><input type="hidden" name="id" value="${p.id}"><button class="delete-btn">Удалить</button></form></td></tr>
  `).join("");

  const usersList = db.users.map(u => `
    <tr>
      <td>${u.id}</td>
      <td>${u.username}</td>
      <td>${u.role}</td>
      <td>
        ${u.username !== user.username ? `
          <form method="POST" action="/set-role" style="display:inline;">
            <input type="hidden" name="userId" value="${u.id}">
            <input type="hidden" name="role" value="${u.role === 'admin' ? 'user' : 'admin'}">
            <button class="role-btn">Сделать ${u.role === 'admin' ? 'пользователем' : 'админом'}</button>
          </form>
        ` : ''}
      </td>
    </tr>
  `).join("");

  page(req, res, "Админка", `
    <h1>⚙️ Админка</h1>

    <h2>➕ Предприятие</h2>
    <form method="POST" action="/add-place">
      <input name="name" placeholder="Название" required>
      <input name="address" placeholder="Адрес" required>
      <input name="lat" placeholder="lat" required>
      <input name="lon" placeholder="lon" required>
      <button class="cart-link" style="border:none;">Добавить</button>
    </form>

    <h2>➕ Меню</h2>
    <form method="POST" action="/add-menu">
      <input name="name" placeholder="Название" required>
      <input name="cat" placeholder="Категория" required>
      <input name="price" type="number" placeholder="Цена" required>
      <input name="img" placeholder="URL картинки" required>
      <button class="cart-link" style="border:none;">Добавить</button>
    </form>

    <h2>📢 Акции</h2>
    <form method="POST" action="/add-promo">
      <input name="title" placeholder="Заголовок" required>
      <input name="text" placeholder="Текст" required>
      <button class="cart-link" style="border:none;">Добавить</button>
    </form>

    <h2>📍 Существующие точки</h2>
    <table class="admin-table"><tr><th>ID</th><th>Название</th><th>Адрес</th><th></th></tr>${placesList}</table>

    <h2>🍔 Меню</h2>
    <table class="admin-table"><tr><th>ID</th><th>Категория</th><th>Название</th><th>Цена</th><th></th></tr>${menuList}</table>

    <h2>🔥 Акции</h2>
    <table class="admin-table"><tr><th>ID</th><th>Заголовок</th><th>Текст</th><th></th></tr>${promosList}</table>

    <h2>👥 Пользователи</h2>
    <table class="admin-table"><tr><th>ID</th><th>Имя</th><th>Роль</th><th>Действие</th></tr>${usersList}</table>
  `);
}

// ================== ВХОД, РЕГИСТРАЦИЯ ==================
function handleLogin(req, res, params) {
  const username = params.get('username'), password = params.get('password');
  const user = db.users.find(u => u.username === username && u.password === password);
  if (user) {
    res.writeHead(302, { 'Location': '/', 'Set-Cookie': `session=${encodeURIComponent(username)}; Path=/; HttpOnly` });
    res.end();
  } else {
    page(req, res, "Вход", `<h1>🔐 Вход</h1><p style="color:red;">Неверно</p><form method="POST" action="/login"><input name="username" required><input name="password" type="password" required><button>Войти</button></form>`);
  }
}

function handleRegister(req, res, params) {
  const username = params.get('username'), password = params.get('password'), confirm = params.get('confirm');
  if (password !== confirm) return page(req, res, "Регистрация", `<h1>📝 Регистрация</h1><p style="color:red;">Пароли не совпадают</p><form method="POST" action="/register"><input name="username" required><input name="password" type="password" required><input name="confirm" type="password" required><button>Зарегистрироваться</button></form>`);
  if (db.users.find(u => u.username === username)) return page(req, res, "Регистрация", `<h1>📝 Регистрация</h1><p style="color:red;">Уже есть</p>...`);
  const newUser = { id: IDS.user++, username, password, role: 'user' };
  db.users.push(newUser);
  db.carts[username] = [];
  saveDB();
  res.writeHead(302, { 'Location': '/', 'Set-Cookie': `session=${encodeURIComponent(username)}; Path=/; HttpOnly` });
  res.end();
}

function logout(req, res) {
  res.writeHead(302, { 'Location': '/', 'Set-Cookie': 'session=; Path=/; Expires=Thu, 01 Jan 1970 00:00:00 GMT' });
  res.end();
}

function loginPage(req, res) {
  page(req, res, "Вход", `<h1>🔐 Вход</h1><form method="POST" action="/login"><input name="username" required><input name="password" type="password" required><button>Войти</button></form><p>Нет аккаунта? <a href="/register" style="color:var(--accent);">Зарегистрируйтесь</a></p>`);
}
function registerPage(req, res) {
  page(req, res, "Регистрация", `<h1>📝 Регистрация</h1><form method="POST" action="/register"><input name="username" required><input name="password" type="password" required><input name="confirm" type="password" required><button>Зарегистрироваться</button></form><p>Уже есть? <a href="/login">Войдите</a></p>`);
}

// ================== ОСНОВНОЙ СЕРВЕР ==================
http.createServer((req, res) => {
  const url = new URL(req.url, "http://x");

  // Статический файл logo.png
  if (req.method === "GET" && url.pathname === "/logo.png") {
    const filePath = path.join(__dirname, "logo.png");
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404);
        res.end("Logo not found");
      } else {
        res.writeHead(200, { "Content-Type": "image/png" });
        res.end(data);
      }
    });
    return;
  }

  if (req.method === "GET") {
    if (url.pathname === "/") return kiosk(req, res);
    if (url.pathname === "/cart") return cart(req, res);
    if (url.pathname === "/cashier") return cashier(req, res);
    if (url.pathname === "/kitchen") return kitchen(req, res);
    if (url.pathname === "/board") return board(req, res);
    if (url.pathname === "/admin") return admin(req, res);
    if (url.pathname === "/login") return loginPage(req, res);
    if (url.pathname === "/register") return registerPage(req, res);
    if (url.pathname === "/logout") return logout(req, res);

    if (url.pathname === "/accept") {
      const user = getCurrentUser(req);
      if (!user || user.role !== 'admin') { res.writeHead(302, { Location: "/" }); return res.end(); }
      const o = db.orders.find(o => o.id == url.searchParams.get("id"));
      if (o) o.status = "accepted";
      saveDB();
      res.writeHead(302, { Location: "/cashier" }); return res.end();
    }
    if (url.pathname === "/ready") {
      const user = getCurrentUser(req);
      if (!user || user.role !== 'admin') { res.writeHead(302, { Location: "/" }); return res.end(); }
      const o = db.orders.find(o => o.id == url.searchParams.get("id"));
      if (o) o.status = "ready";
      saveDB();
      res.writeHead(302, { Location: "/kitchen" }); return res.end();
    }
  }

  if (req.method === "POST") {
    let body = "";
    req.on("data", chunk => body += chunk);
    req.on("end", () => {
      const params = new URLSearchParams(body);

      if (url.pathname === "/register") { handleRegister(req, res, params); return; }
      if (url.pathname === "/login") { handleLogin(req, res, params); return; }
      if (url.pathname === "/add-cart") { addToCart(req, res, params); return; }
      if (url.pathname === "/remove-from-cart") { removeFromCart(req, res, params); return; }
      if (url.pathname === "/checkout") { checkout(req, res, params); return; }

      // Админские POST
      if (url.pathname === "/add-place") {
        const user = getCurrentUser(req);
        if (!user || user.role !== 'admin') { res.writeHead(302, { Location: "/" }); return res.end(); }
        db.places.push({
          id: IDS.place++,
          name: params.get("name"),
          address: params.get("address"),
          lat: parseFloat(params.get("lat")),
          lon: parseFloat(params.get("lon")),
          menuDisabled: []
        });
        saveDB();
        res.writeHead(302, { Location: "/admin" }); return res.end();
      }

      if (url.pathname === "/add-menu") {
        const user = getCurrentUser(req);
        if (!user || user.role !== 'admin') { res.writeHead(302, { Location: "/" }); return res.end(); }
        db.menu.push({
          id: IDS.menu++,
          cat: params.get("cat"),
          name: params.get("name"),
          price: Number(params.get("price")),
          img: params.get("img")
        });
        saveDB();
        res.writeHead(302, { Location: "/admin" }); return res.end();
      }

      if (url.pathname === "/add-promo") {
        const user = getCurrentUser(req);
        if (!user || user.role !== 'admin') { res.writeHead(302, { Location: "/" }); return res.end(); }
        db.promos.push({
          id: IDS.promo++,
          title: params.get("title"),
          text: params.get("text")
        });
        saveDB();
        res.writeHead(302, { Location: "/admin" }); return res.end();
      }

      if (url.pathname === "/delete-place") {
        const user = getCurrentUser(req);
        if (!user || user.role !== 'admin') { res.writeHead(302, { Location: "/" }); return res.end(); }
        const id = Number(params.get("id"));
        db.places = db.places.filter(p => p.id !== id);
        saveDB();
        res.writeHead(302, { Location: "/admin" }); return res.end();
      }

      if (url.pathname === "/delete-menu") {
        const user = getCurrentUser(req);
        if (!user || user.role !== 'admin') { res.writeHead(302, { Location: "/" }); return res.end(); }
        const id = Number(params.get("id"));
        db.menu = db.menu.filter(m => m.id !== id);
        saveDB();
        res.writeHead(302, { Location: "/admin" }); return res.end();
      }

      if (url.pathname === "/delete-promo") {
        const user = getCurrentUser(req);
        if (!user || user.role !== 'admin') { res.writeHead(302, { Location: "/" }); return res.end(); }
        const id = Number(params.get("id"));
        db.promos = db.promos.filter(p => p.id !== id);
        saveDB();
        res.writeHead(302, { Location: "/admin" }); return res.end();
      }

      if (url.pathname === "/set-role") {
        const user = getCurrentUser(req);
        if (!user || user.role !== 'admin') { res.writeHead(302, { Location: "/" }); return res.end(); }
        const userId = Number(params.get("userId"));
        const newRole = params.get("role");
        const targetUser = db.users.find(u => u.id === userId);
        if (targetUser && targetUser.username !== user.username) {
          targetUser.role = newRole;
          saveDB();
        }
        res.writeHead(302, { Location: "/admin" }); return res.end();
      }

      res.writeHead(404); res.end();
    });
    return;
  }

  res.writeHead(405); res.end();
}).listen(3000, () => console.log("🚀 ROZICH запущен на http://localhost:3000"));
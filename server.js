const express = require("express");
const session = require("express-session");
const path = require("path");
const fs = require("fs");
require("dotenv").config();

const app = express();
const PORT = process.env.PORT || 3000;

// Статические файлы
app.use(express.static(path.join(__dirname, "public")));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Сессии
app.use(
  session({
    secret: "filmora-secret-key-2024",
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false, maxAge: 24 * 60 * 60 * 1000 },
  }),
);

function getCartCount(req) {
  const cart = req.session.cart || [];
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function getProducts() {
  try {
    const data = fs.readFileSync(
      path.join(__dirname, "data/products.json"),
      "utf8",
    );
    return JSON.parse(data);
  } catch {
    return [];
  }
}

function renderHTML(res, filePath, data = {}) {
  let html = fs.readFileSync(path.join(__dirname, "views", filePath), "utf8");

  Object.keys(data).forEach((key) => {
    const regex = new RegExp(`{{${key}}}`, "g");
    html = html.replace(regex, data[key]);
  });

  html = html.replace(/{{cartCount}}/g, data.cartCount || 0);
  res.send(html);
}

// ==================== API МАРШРУТЫ ====================

// Получение счетчика корзины
app.get("/cart/count", (req, res) => {
  res.json({ cartCount: getCartCount(req) });
});

// Добавление товара в корзину
app.post("/cart/add/:id", (req, res) => {
  const productId = parseInt(req.params.id);
  const products = getProducts();
  const product = products.find((p) => p.id === productId);

  if (!product) {
    return res.status(404).json({ error: "Товар не найден" });
  }

  let cart = req.session.cart || [];
  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }

  req.session.cart = cart;
  const cartCount = getCartCount(req);

  res.json({ success: true, cartCount });
});

// Удаление товара из корзины
app.delete("/cart/remove/:id", (req, res) => {
  const productId = parseInt(req.params.id);
  let cart = req.session.cart || [];
  cart = cart.filter((item) => item.id !== productId);
  req.session.cart = cart;
  const cartCount = getCartCount(req);
  res.json({ success: true, cartCount });
});

// Изменение количества товара
app.put("/cart/update/:id", (req, res) => {
  const productId = parseInt(req.params.id);
  const { quantity } = req.body;
  let cart = req.session.cart || [];
  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity = Math.max(1, quantity);
  }
  req.session.cart = cart;
  const cartCount = getCartCount(req);
  res.json({ success: true, cartCount });
});

// ==================== СТРАНИЦЫ ====================

// Главная страница
app.get("/", (req, res) => {
  renderHTML(res, "index.html", { cartCount: getCartCount(req) });
});

// Список товаров
app.get("/products", (req, res) => {
  const products = getProducts();
  let html = fs.readFileSync(
    path.join(__dirname, "views/products.html"),
    "utf8",
  );

  let productsHtml = "";
  products.forEach((product) => {
    productsHtml += `
      <div class="product-card">
        <a href="/product/${product.id}">
          <img src="${product.poster}" alt="${product.name}">
          <h3>${product.name}</h3>
        </a>
        <p class="year">${product.year}</p>
        <p class="rating">⭐ ${product.rating}</p>
        <p class="price">${product.price} ₽</p>
        <button class="add-to-cart-btn" data-id="${product.id}">Добавить в корзину</button>
      </div>
    `;
  });

  html = html.replace("{{products}}", productsHtml);
  html = html.replace(/{{cartCount}}/g, getCartCount(req));
  res.send(html);
});

// Страница категории
app.get("/category/:id", (req, res) => {
  const products = getProducts();
  const filtered = products.filter((p) => p.category === req.params.id);
  let html = fs.readFileSync(
    path.join(__dirname, "views/products.html"),
    "utf8",
  );

  let productsHtml = "";
  filtered.forEach((product) => {
    productsHtml += `
      <div class="product-card">
        <a href="/product/${product.id}">
          <img src="${product.poster}" alt="${product.name}">
          <h3>${product.name}</h3>
        </a>
        <p class="year">${product.year}</p>
        <p class="rating">⭐ ${product.rating}</p>
        <p class="price">${product.price} ₽</p>
        <button class="add-to-cart-btn" data-id="${product.id}">Добавить в корзину</button>
      </div>
    `;
  });

  html = html.replace("{{products}}", productsHtml);
  html = html.replace(/{{cartCount}}/g, getCartCount(req));
  res.send(html);
});

// Детальная страница товара
app.get("/product/:id", (req, res) => {
  const products = getProducts();
  const product = products.find((p) => p.id == req.params.id);

  if (!product) {
    return renderHTML(res, "404.html", { cartCount: getCartCount(req) });
  }

  let html = fs.readFileSync(
    path.join(__dirname, "views/product.html"),
    "utf8",
  );

  html = html.replace(/{{name}}/g, product.name);
  html = html.replace(/{{originalName}}/g, product.originalName || "");
  html = html.replace(/{{year}}/g, product.year);
  html = html.replace(/{{rating}}/g, product.rating);
  html = html.replace(/{{price}}/g, product.price);
  html = html.replace(/{{description}}/g, product.description);
  html = html.replace(/{{poster}}/g, product.poster);

  let genresHtml = "";
  product.genres.forEach((genre) => {
    genresHtml += `<span class="genre">${genre}</span>`;
  });
  html = html.replace(/{{genres}}/g, genresHtml);
  html = html.replace(/{{productId}}/g, product.id);
  html = html.replace(/{{cartCount}}/g, getCartCount(req));

  res.send(html);
});

// Страница корзины
app.get("/cart", (req, res) => {
  const cart = req.session.cart || [];
  const products = getProducts();

  let cartItemsHtml = "";
  let subtotal = 0;

  cart.forEach((item) => {
    const product = products.find((p) => p.id == item.id);
    if (product) {
      const total = product.price * item.quantity;
      subtotal += total;
      cartItemsHtml += `
        <div class="cart-item" data-id="${item.id}">
          <a href="/product/${product.id}">
            <img src="${product.poster}" alt="${product.name}">
          </a>
          <div class="item-info">
            <h3><a href="/product/${product.id}">${product.name}</a></h3>
            <p>${product.price} ₽</p>
            <div class="quantity-controls">
              <button class="decrease-qty" data-id="${item.id}">−</button>
              <span class="item-quantity">${item.quantity}</span>
              <button class="increase-qty" data-id="${item.id}">+</button>
              <button class="remove-item" data-id="${item.id}">🗑 Удалить</button>
            </div>
          </div>
          <div class="item-total">${total} ₽</div>
        </div>
      `;
    }
  });

  let html = fs.readFileSync(path.join(__dirname, "views/cart.html"), "utf8");
  html = html.replace("{{cartItems}}", cartItemsHtml);
  html = html.replace("{{subtotal}}", subtotal);
  html = html.replace(/{{cartCount}}/g, getCartCount(req));

  if (cartItemsHtml === "") {
    html = html.replace(
      "{{cartItems}}",
      '<p>Ваша корзина пуста. <a href="/products">Перейти к каталогу</a></p>',
    );
  }

  res.send(html);
});

// 404 - ВСЕГДА В КОНЦЕ
app.use((req, res) => {
  renderHTML(res, "404.html", { cartCount: getCartCount(req) });
});

// Запуск сервера
app.listen(PORT, () => {
  console.log(`✅ Сервер запущен на http://localhost:${PORT}`);
});

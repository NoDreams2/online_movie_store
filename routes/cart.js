const express = require("express");
const fs = require("fs");
const path = require("path");

const router = express.Router();
const productsPath = path.join(__dirname, "../data/products.json");

function getCartCount(req) {
  const cart = req.session.cart || [];
  return cart.reduce((sum, item) => sum + item.quantity, 0);
}

function getProducts() {
  try {
    const data = fs.readFileSync(productsPath, "utf8");
    return JSON.parse(data);
  } catch {
    return [];
  }
}

// Страница корзины
router.get("/", (req, res) => {
  const cart = req.session.cart || [];
  const products = getProducts();

  const cartItems = cart
    .map((cartItem) => {
      const product = products.find((p) => p.id == cartItem.id);
      return {
        ...cartItem,
        name: product?.name || "Товар не найден",
        price: product?.price || 0,
        poster: product?.poster || "",
      };
    })
    .filter((item) => item.name !== "Товар не найден");

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  res.render("cart", { cartItems, subtotal, cartCount: getCartCount(req) });
});

// Добавление товара в корзину (AJAX)
router.post("/add/:id", (req, res) => {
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

// Удаление товара из корзины (AJAX)
router.delete("/remove/:id", (req, res) => {
  const productId = parseInt(req.params.id);
  let cart = req.session.cart || [];
  cart = cart.filter((item) => item.id !== productId);
  req.session.cart = cart;
  const cartCount = getCartCount(req);
  res.json({ success: true, cartCount });
});

// Изменение количества (AJAX)
router.put("/update/:id", (req, res) => {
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

// Получение актуального счетчика (AJAX)
app.get("/cart/count", (req, res) => {
  res.json({ cartCount: getCartCount(req) });
});

module.exports = router;

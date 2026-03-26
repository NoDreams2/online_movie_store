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

// Главная страница
router.get("/", (req, res) => {
  const categories = [
    { id: "films", name: "Фильмы", url: "/category/films" },
    { id: "serials", name: "Сериалы", url: "/category/serials" },
    { id: "cartoons", name: "Мультфильмы", url: "/category/cartoons" },
  ];
  res.render("index", { categories, cartCount: getCartCount(req) });
});

// Список всех товаров
router.get("/products", (req, res) => {
  const products = getProducts();
  res.render("products", { products, cartCount: getCartCount(req) });
});

// Страница категории
router.get("/category/:id", (req, res) => {
  const products = getProducts();
  const filtered = products.filter((p) => p.category === req.params.id);
  res.render("products", { products: filtered, cartCount: getCartCount(req) });
});

// Детальная страница товара
router.get("/product/:id", (req, res) => {
  const products = getProducts();
  const product = products.find((p) => p.id == req.params.id);
  if (!product) {
    return res.status(404).render("404", { cartCount: getCartCount(req) });
  }
  res.render("product", { product, cartCount: getCartCount(req) });
});

module.exports = router;

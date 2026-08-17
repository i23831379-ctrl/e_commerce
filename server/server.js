require('dotenv').config();
const express = require('express');
const cors = require('cors');
const session = require('express-session');
const { readDB } = require('./db');
require('./seed'); // Ensure database is seeded

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: 'http://localhost:5173', // Vite default port
  credentials: true
}));
app.use(express.json());

// Session config using memory store for simplicity (since sqlite failed)
app.use(session({
  secret: process.env.SESSION_SECRET || 'super-secret-ecommerce-key',
  resave: false,
  saveUninitialized: true,
  cookie: {
    maxAge: 1000 * 60 * 60 * 24 * 7, // 1 week
    secure: false, // Set true if using https
    httpOnly: true
  }
}));

// API Routes

// --- Products API ---
app.get('/api/products', (req, res) => {
  try {
    const db = readDB();
    res.json(db.products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/products/:id', (req, res) => {
  try {
    const { id } = req.params;
    const db = readDB();
    const product = db.products.find(p => p.id === parseInt(id));
    if (!product) {
      res.status(404).json({ error: "Product not found" });
      return;
    }
    res.json(product);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// --- Cart API (Session Based) ---

// Get current cart
app.get('/api/cart', (req, res) => {
  if (!req.session.cart) {
    req.session.cart = [];
  }
  res.json(req.session.cart);
});

// Add item to cart
app.post('/api/cart', (req, res) => {
  const { productId, quantity } = req.body;
  if (!req.session.cart) {
    req.session.cart = [];
  }

  const db = readDB();
  const product = db.products.find(p => p.id === parseInt(productId));

  if (!product) {
    res.status(404).json({ error: "Product not found" });
    return;
  }

  const cart = req.session.cart;
  const existingItemIndex = cart.findIndex(item => item.productId === productId);

  if (existingItemIndex > -1) {
    cart[existingItemIndex].quantity += quantity;
  } else {
    cart.push({
      productId,
      quantity,
      name: product.name,
      price: product.price,
      image_url: product.image_url
    });
  }

  res.json(cart);
});

// Update cart item quantity
app.put('/api/cart/:productId', (req, res) => {
  const productId = parseInt(req.params.productId, 10);
  const { quantity } = req.body;

  if (!req.session.cart) {
    req.session.cart = [];
  }

  const cart = req.session.cart;
  const itemIndex = cart.findIndex(item => item.productId === productId);

  if (itemIndex > -1) {
    if (quantity <= 0) {
      cart.splice(itemIndex, 1);
    } else {
      cart[itemIndex].quantity = quantity;
    }
  }

  res.json(cart);
});

// Remove item from cart
app.delete('/api/cart/:productId', (req, res) => {
  const productId = parseInt(req.params.productId, 10);

  if (!req.session.cart) {
    req.session.cart = [];
  }

  req.session.cart = req.session.cart.filter(item => item.productId !== productId);
  res.json(req.session.cart);
});

// Clear cart
app.delete('/api/cart', (req, res) => {
  req.session.cart = [];
  res.json({ message: "Cart cleared" });
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

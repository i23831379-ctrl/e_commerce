const { readDB, writeDB } = require('./db');

const initDb = () => {
  const data = readDB();
  
  if (data.products.length === 0) {
    data.products = [
      { id: 1, name: 'Premium Wireless Headphones', description: 'High-quality noise-canceling wireless headphones.', price: 299.99, image_url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3', category: 'Electronics', stock_quantity: 50 },
      { id: 2, name: 'Minimalist Mechanical Keyboard', description: 'Sleek mechanical keyboard with tactile switches.', price: 149.50, image_url: 'https://images.unsplash.com/photo-1595225476474-87563907a212?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3', category: 'Accessories', stock_quantity: 30 },
      { id: 3, name: 'Ergonomic Office Chair', description: 'Comfortable chair designed for long hours of work.', price: 199.00, image_url: 'https://images.unsplash.com/photo-1505843490538-5133c6c7d0e1?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3', category: 'Furniture', stock_quantity: 20 },
      { id: 4, name: 'Smart Fitness Watch', description: 'Track your daily activities and workouts with precision.', price: 129.99, image_url: 'https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3', category: 'Electronics', stock_quantity: 100 },
      { id: 5, name: 'Ceramic Coffee Mug', description: 'Hand-crafted ceramic mug for your daily brew.', price: 24.00, image_url: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3', category: 'Home', stock_quantity: 200 },
      { id: 6, name: 'Leather Laptop Sleeve', description: 'Premium leather sleeve to protect your 15-inch laptop.', price: 59.99, image_url: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3', category: 'Accessories', stock_quantity: 45 }
    ];
    writeDB(data);
    console.log('Database seeded with sample products.');
  } else {
    console.log('Database already contains products, skipping seed.');
  }
};

initDb();

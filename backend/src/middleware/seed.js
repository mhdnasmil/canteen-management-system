// backend/src/seed.js
require('dotenv').config();
const pool = require('./db');
const bcrypt = require('bcryptjs');

async function seed() {
  try {
    const hashed = await bcrypt.hash('admin123', 10);
    await pool.query('INSERT INTO users (name,email,password,role) VALUES (?,?,?,?)', ['Admin','admin@canteen.com',hashed,'admin']);
    await pool.query('INSERT INTO menu_items (name,description,price,available) VALUES ?',
      [[
        ['Veg Burger','Tasty veg burger',49.00,1],
        ['Chicken Roll','Spicy chicken roll',89.00,1],
        ['Tea','Hot tea',10.00,1]
      ]]
    );
    console.log('Seed done');
    process.exit(0);
  } catch (e) { console.error(e); process.exit(1); }
}
seed();

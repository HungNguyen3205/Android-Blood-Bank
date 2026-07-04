require('dotenv').config();
const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: true, message: 'Server is healthy!' });
});

async function startApp() {
  const dialect = process.env.DB_DIALECT || 'mysql';
  
  if (dialect === 'mysql') {
    try {
      const mysql = require('mysql2/promise');
      const connection = await mysql.createConnection({
        host: process.env.DB_HOST_MASTER || process.env.DB_HOST || '127.0.0.1',
        port: process.env.DB_PORT || '3306',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASS || ''
      });
      await connection.query(`CREATE DATABASE IF NOT EXISTS \`${process.env.DB_NAME || 'db_rabit'}\`;`);
      await connection.end();
      console.log(`Database "${process.env.DB_NAME || 'db_rabit'}" ensured.`);
    } catch (err) {
      console.warn('--- MySQL server connection refused. Automatically falling back to SQLite for local session. ---');
      process.env.DB_DIALECT = 'sqlite';
    }
  }

  // Load database connection and models after dialect verification
  const sequelize = require('./config/db');
  const Admin = require('./models/Admin');
  const BloodStock = require('./models/BloodStock');
  
  const adminRoutes = require('./routes/admin');
  const userRoutes = require('./routes/user');
  const requestRoutes = require('./routes/request');

  app.use('/api/admin', adminRoutes);
  app.use('/api', adminRoutes);
  app.use('/api/user', userRoutes);
  app.use('/api', requestRoutes);

  try {
    await sequelize.sync({ force: false });
    console.log('Database synced successfully.');

    // Seed default admin if it doesn't exist
    try {
      const adminCount = await Admin.count();
      if (adminCount === 0) {
        const hashedPassword = await bcrypt.hash('admin123', 10);
        await Admin.create({
          username: 'admin',
          email: 'admin@bloodbank.com',
          password: hashedPassword,
          name: 'System Admin',
          status: 1
        });
        console.log('Seeded default admin (admin / admin123)');
      }
    } catch (adminErr) {
      console.log('Admin seeding skipped or already seeded:', adminErr.message);
    }

    // Seed default blood stocks
    try {
      const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];
      for (const bg of bloodGroups) {
        await BloodStock.findOrCreate({
          where: { blood_group: bg },
          defaults: { volume: 5000 }
        });
      }
      console.log('Blood stocks initialized/verified.');
    } catch (bloodErr) {
      console.log('Blood stock seeding skipped or already seeded:', bloodErr.message);
    }

    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error('Unable to connect to the database:', err.message);
  }
}

startApp();

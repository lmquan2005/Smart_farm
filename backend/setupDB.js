import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function setupDatabase() {
  let connection;

  try {
    // Connect without database first
    connection = await mysql.createConnection({
      host: 'localhost',
      user: 'root',
      password: '119274'
    });

    // Create database if not exists
    await connection.query('CREATE DATABASE IF NOT EXISTS farm_db');
    await connection.query('USE farm_db');

    // Read and execute schema.sql
    const schemaPath = path.join(__dirname, '..', 'schema.sql');
    const schemaSQL = fs.readFileSync(schemaPath, 'utf8');

    // Split by semicolon and execute each statement
    const statements = schemaSQL.split(';').filter(stmt => stmt.trim().length > 0);

    for (const statement of statements) {
      if (statement.trim()) {
        await connection.query(statement);
      }
    }

    console.log('Database schema created successfully');

    // Insert sample data
    await insertSampleData(connection);

  } catch (error) {
    console.error('Error setting up database:', error);
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

async function insertSampleData(connection) {
  try {
    // Insert sample users
    await connection.query(`
      INSERT INTO user (email, user_name, password_hash, user_type) VALUES
      ('admin@example.com', 'Admin User', '$2a$10$example.hash', 'admin'),
      ('operator@example.com', 'Operator User', '$2a$10$example.hash', 'operator')
    `);

    // Insert sample zones
    await connection.query(`
      INSERT INTO zone (name, description, plant_type_id, user_id) VALUES
      ('Zone 1', 'Main farming zone', NULL, 1)
    `);

    // Insert sample activity logs
    await connection.query(`
      INSERT INTO activity_logs (action, target_type, target_id, target_name, changes, user_id, user_name, user_role, zone_name, ip_address) VALUES
      ('Create', 'Zone', 1, 'Zone 1', 'Created new zone', 1, 'Admin User', 'admin', 'Zone 1', '192.168.1.1'),
      ('Update', 'Zone', 1, 'Zone 1', 'Updated zone description', 1, 'Admin User', 'admin', 'Zone 1', '192.168.1.1'),
      ('Create', 'Device', 1, 'Sensor Device 1', 'Added new sensor device', 2, 'Operator User', 'operator', 'Zone 1', '192.168.1.2')
    `);

    console.log('Sample data inserted successfully');
  } catch (error) {
    console.error('Error inserting sample data:', error);
  }
}

setupDatabase();
import pool from '../config/db.js';

const getActivityLogs = async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const [logs] = await conn.query(`
        SELECT al.*, u.user_name
        FROM activity_log al
        JOIN user u ON al.user_id = u.id
        ORDER BY al.timestamp DESC
    `);
    res.json(logs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
};

export { getActivityLogs };
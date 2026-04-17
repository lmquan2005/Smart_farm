// routes/activity.js
import express from "express";
const router = express.Router();
import pool from "../config/database.js";

router.get("/activity-logs", async (req, res) => {
  const { type, user, action } = req.query;

  let query = "SELECT * FROM activity_logs WHERE 1=1";
  const params = [];

  if (type) {
    query += " AND target_type = ?";
    params.push(type);
  }

  if (user) {
    query += " AND user_id = ?";
    params.push(user);
  }

  if (action) {
    query += " AND action = ?";
    params.push(action);
  }

  const [rows] = await pool.query(query, params);

  res.json({
    data: rows
  });
});

export default router;
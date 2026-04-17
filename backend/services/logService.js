// services/logService.js
import pool from '../config/database.js';
export const logActivity = async ({
  action,
  targetType,
  targetId,
  targetName,
  changes,
  user,
  deviceName,
  zoneName,
  ip
}) => {
  await pool.query(
    `INSERT INTO activity_logs 
    (action, target_type, target_id, target_name, changes,
     user_id, user_name, user_role,
     device_name, zone_name, ip_address)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    [
      action,
      targetType,
      targetId,
      targetName,
      changes,
      user.id,
      user.name,
      user.role,
      deviceName || null,
      zoneName || null,
      ip
    ]
  );
};
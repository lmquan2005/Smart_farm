import express from 'express'; 
import cors from 'cors'; 
import dotenv from 'dotenv'; 
import bodyParser from 'body-parser'; 
import morgan from 'morgan';

import authRoutes from './routes/authRoutes.js';
import zoneRoutes from './routes/zoneRoutes.js'; 
import deviceRoutes from './routes/deviceRoutes.js'; 
import plantTypeRoutes from './routes/plantTypeRoutes.js'; 
import permissionRoutes from './routes/permissionRoutes.js';
<<<<<<< HEAD
import activityRoutes from './routes/activityRoutes.js';
import sensorRoutes from './routes/sensorRoutes.js';
=======

>>>>>>> oldrepo/main
dotenv.config(); 

const app = express(); 
const PORT = process.env.PORT || 5001;
app.use(morgan('dev'));

app.use(cors({
<<<<<<< HEAD
    origin: ['http://localhost:5173', 'http://localhost:5174'], 
=======
    origin: 'http://localhost:5173', 
>>>>>>> oldrepo/main
    credentials: true
})); 

app.use(bodyParser.json()); 
<<<<<<< HEAD
app.use("/api/activity-logs", activityRoutes);
=======

>>>>>>> oldrepo/main
app.use('/api/auth', authRoutes); 
app.use('/api/zones', zoneRoutes);
app.use('/api/devices', deviceRoutes);
app.use('/api/plant-types', plantTypeRoutes);
app.use('/api/permissions', permissionRoutes);
<<<<<<< HEAD
app.use('/api/sensors',sensorRoutes);
=======
>>>>>>> oldrepo/main

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
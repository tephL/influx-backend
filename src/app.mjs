import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
// routes
import userRoute from './routes/usersRoutes.mjs';
import authRoute from './routes/authRoute.mjs';
import productsRoute from './routes/productsRoute.mjs';

const app = express();
app.use(express.json());
app.use('/api/users', userRoute);
app.use('/api/products', productsRoute);
app.use('/api/auth', authRoute);

export default app

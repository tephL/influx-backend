import express from 'express';
import dotenv from 'dotenv';
dotenv.config();
// routes
import userRoute from './routes/usersRoutes.mjs';

const app = express();
app.use(express.json());
app.use('/api/users', userRoute);

export default app

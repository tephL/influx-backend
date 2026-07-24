import express from 'express';
import dotenv from 'dotenv';
dotenv.config();

// routes
import userRoute from './routes/usersRoutes.mjs';

const app = express();
app.use(express.json());
const PORT = process.env.PORT;

app.use('/api/users', userRoute);

app.listen(PORT, () => {
    console.log(`Listening to port: ${PORT}`);
});

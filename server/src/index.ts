import cors from 'cors';
import 'dotenv/config';
import express, { Application, NextFunction, Request, Response } from 'express';
import mongoose from 'mongoose';
import { errorHandler } from './middleware/errorHandler';
import { userRouter } from './routes/userRoutes';

const app: Application = express();
const mongoUri: string = process.env.MONGO_URI ?? 'mongodb://localhost:27017/crud';
const port: number = Number(process.env.PORT ?? 3001);
const clientUrl: string = process.env.CLIENT_URL ?? 'http://localhost:5173';

app.use(cors({ origin: clientUrl }));
app.use(express.json());
app.use(userRouter);

app.use(errorHandler);

app.use((req: Request, res: Response, _next: NextFunction): void => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
    data: null
  });
});

async function startServer(): Promise<void> {
  try {
    await mongoose.connect(mongoUri);
    console.log('MongoDB connected');

    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown database error';
    console.error('MongoDB connection error:', message);
    process.exitCode = 1;
  }
}

void startServer();

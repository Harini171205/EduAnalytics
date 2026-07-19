import express, { Application, Request, Response, NextFunction } from 'express';
import helmet from 'helmet';
import cors from 'cors';
import morgan from 'morgan';
import compression from 'compression';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';
import path from 'path';

// Route Imports
import authRoutes from './routes/auth.routes';
import studentRoutes from './routes/student.routes';
import academicRoutes from './routes/academic.routes';
import recommendationRoutes from './routes/recommendation.routes';

dotenv.config();

const app: Application = express();

// Security and Utility Middlewares
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || 'http://localhost:5173', credentials: true }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(compression());
app.use(morgan('dev'));

// Rate Limiting
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: 'Too many requests, please try again later.'
});
app.use('/api/', limiter);

// Serve uploads if needed
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Root Endpoint
app.get('/', (req: Request, res: Response) => {
    res.json({ message: 'Welcome to the EduAnalytics API' });
});

// App Routes (to be attached)
app.use('/api/auth', authRoutes);
app.use('/api/students', studentRoutes);
app.use('/api', academicRoutes);
// app.use('/api/assessments', assessmentRoutes);
app.use('/api/recommendations', recommendationRoutes);

// Global Error Handler
app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
    console.error(err.stack);
    res.status(500).json({ success: false, message: 'Server Error', error: err.message });
});

export default app;

import mongoose from 'mongoose';
import app from './app';
import dotenv from 'dotenv';

dotenv.config();

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || '';

if (!MONGODB_URI) {
    console.error('CRITICAL ERROR: MONGODB_URI is not defined in the environment variables.');
    process.exit(1);
}

import { seedDefaults } from './utils/seed';

const startServer = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('MongoDB successfully connected.');
        await seedDefaults();

        app.listen(PORT, () => {
            console.log(`Server is running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
        });
    } catch (error) {
        console.error('Error starting server or connecting to database: ', error);
        process.exit(1);
    }
};

startServer();

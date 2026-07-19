import mongoose from 'mongoose';
import path from 'path';
import dotenv from 'dotenv';
dotenv.config({ path: path.join(__dirname, '../.env') });

import { seedDefaults } from './seed';

async function run() {
    await mongoose.connect(process.env.MONGODB_URI || '');
    console.log('Connected to MongoDB');
    await seedDefaults();
    console.log('Seeding complete');
    await mongoose.disconnect();
}

run().catch(e => { console.error(e); process.exit(1); });

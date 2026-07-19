import mongoose from 'mongoose';
import path from 'path';
import dotenv from 'dotenv';
dotenv.config({ path: path.join(__dirname, '../.env') });

async function dropIndex() {
    await mongoose.connect(process.env.MONGODB_URI || '');
    console.log('Connected');
    try {
        await mongoose.connection.collection('students').dropIndex('enrollmentNumber_1');
        console.log('✅ Dropped old enrollmentNumber_1 index');
    } catch (e: any) {
        console.log('Index not found or already dropped:', e.message);
    }
    try {
        // Also drop all existing students to start fresh with new schema
        await mongoose.connection.collection('students').deleteMany({});
        console.log('✅ Cleared stale student documents');
    } catch (e: any) {
        console.log(e.message);
    }
    await mongoose.disconnect();
    console.log('Done');
}
dropIndex().catch(console.error);

/**
 * Dummy Data Seeder
 * Run with: npx ts-node utils/seedDummy.ts
 * Seeds 10 students with attendance, marks, coding and MCQ scores
 */

import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import path from 'path';
dotenv.config({ path: path.join(__dirname, '../.env') });

import User from '../models/User';
import Student from '../models/Student';

const MONGO_URI = process.env.MONGODB_URI || '';

const dummyStudents = [
    { name: 'Priya Sharma', email: 'priya.s@college.edu', reg: '22CS001', dept: 'CSE', year: 3, sem: 5, gpa: 8.5, backlogs: 0 },
    { name: 'Rohit Kumar', email: 'rohit.k@college.edu', reg: '22CS002', dept: 'CSE', year: 3, sem: 5, gpa: 7.1, backlogs: 1 },
    { name: 'Ananya Reddy', email: 'ananya.r@college.edu', reg: '22IT001', dept: 'IT', year: 2, sem: 3, gpa: 9.0, backlogs: 0 },
    { name: 'Vikram Patel', email: 'vikram.p@college.edu', reg: '22IT002', dept: 'IT', year: 2, sem: 3, gpa: 6.5, backlogs: 2 },
    { name: 'Meena Iyer', email: 'meena.i@college.edu', reg: '22EC001', dept: 'ECE', year: 4, sem: 7, gpa: 8.9, backlogs: 0 },
    { name: 'Suresh Nair', email: 'suresh.n@college.edu', reg: '22EC002', dept: 'ECE', year: 4, sem: 7, gpa: 5.8, backlogs: 3 },
    { name: 'Kavita Joshi', email: 'kavita.j@college.edu', reg: '22ME001', dept: 'ME', year: 1, sem: 1, gpa: 7.8, backlogs: 0 },
    { name: 'Arjun Singh', email: 'arjun.s@college.edu', reg: '22ME002', dept: 'ME', year: 1, sem: 1, gpa: 8.2, backlogs: 0 },
    { name: 'Deepika Menon', email: 'deepika.m@college.edu', reg: '22CE001', dept: 'CE', year: 3, sem: 5, gpa: 7.5, backlogs: 1 },
    { name: 'Harish Babu', email: 'harish.b@college.edu', reg: '22CE002', dept: 'CE', year: 3, sem: 5, gpa: 6.2, backlogs: 2 },
];

async function seed() {
    await mongoose.connect(MONGO_URI);
    console.log('🟢 MongoDB connected');

    let created = 0;
    for (const sd of dummyStudents) {
        const existing = await User.findOne({ email: sd.email });
        if (existing) { console.log(`⏭  Skipping ${sd.email} (already exists)`); continue; }

        const hash = await bcrypt.hash('student123', 10);
        const user = await User.create({ name: sd.name, email: sd.email, passwordHash: hash, role: 'Student' });

        await Student.create({
            user: user._id,
            register_number: sd.reg,
            department: sd.dept,
            year: sd.year,
            semester: sd.sem,
            previous_gpa: sd.gpa,
            backlogs: sd.backlogs,
            study_hours: Math.floor(Math.random() * 4) + 2,
            participation: Math.floor(Math.random() * 40) + 60,
            credits_earned: sd.year * 20,
        });

        created++;
        console.log(`✅ Created student: ${sd.name} (${sd.reg})`);
    }

    console.log(`\n🎉 Done. Created ${created} new student(s). All passwords: student123`);
    await mongoose.disconnect();
}

seed().catch(e => { console.error(e); process.exit(1); });

/**
 * Full Academic Dummy Data Seeder
 * Seeds attendance, marks, coding scores, and MCQ scores for all students
 */

import mongoose from 'mongoose';
import path from 'path';
import dotenv from 'dotenv';
dotenv.config({ path: path.join(__dirname, '../.env') });

import Student from '../models/Student';
import Attendance from '../models/Attendance';
import Mark from '../models/Mark';
import CodingScore from '../models/CodingScore';
import McqScore from '../models/McqScore';

const SUBJECTS_BY_DEPT: Record<string, string[]> = {
    CSE: ['Data Structures', 'DBMS', 'OS', 'Computer Networks', 'Software Engineering'],
    IT: ['Web Technology', 'Cloud Computing', 'Cybersecurity', 'Mobile App Dev', 'Data Mining'],
    ECE: ['Digital Electronics', 'Signals & Systems', 'VLSI Design', 'Embedded Systems', 'Wireless Comm'],
    ME: ['Engineering Mechanics', 'Thermodynamics', 'Fluid Mechanics', 'Manufacturing', 'Design of Machine'],
    CE: ['Structural Analysis', 'Soil Mechanics', 'Concrete Technology', 'Surveying', 'Environmental Engg'],
};

const CODING_TOPICS = [
    { title: 'Array Manipulation', language: 'Python' },
    { title: 'Linked List Reversal', language: 'Java' },
    { title: 'Binary Search Tree', language: 'C++' },
    { title: 'Dynamic Programming', language: 'Python' },
    { title: 'Graph Traversal BFS/DFS', language: 'Python' },
    { title: 'Sorting Algorithms', language: 'Java' },
];

const MCQ_TOPICS = [
    { title: 'Computer Networks Quiz 1', topic: 'Networking' },
    { title: 'OS Concepts MCQ', topic: 'Operating Systems' },
    { title: 'DBMS Fundamentals', topic: 'Database' },
    { title: 'Data Structures Quiz', topic: 'DSA' },
    { title: 'Python Basics MCQ', topic: 'Programming' },
];

function rand(min: number, max: number) { return Math.round(Math.random() * (max - min) + min); }

async function seedAcademicData() {
    await mongoose.connect(process.env.MONGODB_URI || '');
    console.log('🟢 MongoDB connected');

    const students = await Student.find().select('_id department semester year');
    console.log(`Found ${students.length} students`);

    // Clear existing academic data for a clean seed
    await Attendance.deleteMany({});
    await Mark.deleteMany({});
    await CodingScore.deleteMany({});
    await McqScore.deleteMany({});
    console.log('🗑  Cleared existing academic records');

    for (const student of students) {
        const dept = (student as any).department || 'CSE';
        const sem = (student as any).semester || 1;
        const subjects = SUBJECTS_BY_DEPT[dept] || SUBJECTS_BY_DEPT['CSE'];
        const sid = student._id;

        // ── Attendance (per subject) ──
        for (const subject of subjects) {
            const total = 60;
            const attended = rand(40, 60);
            await Attendance.create({
                student: sid,
                subject,
                totalClasses: total,
                attended,
                percentage: +((attended / total) * 100).toFixed(1),
                semester: sem,
            });
        }

        // ── Marks (internal × 3, assignment × 2, semester × prev sems) ──
        for (const subject of subjects) {
            // Internal marks (3 tests)
            for (let i = 1; i <= 3; i++) {
                await Mark.create({ student: sid, subject, mark_type: 'internal', score: rand(50, 95), max_score: 100, semester: sem });
            }
            // Assignment marks
            for (let i = 1; i <= 2; i++) {
                await Mark.create({ student: sid, subject, mark_type: 'assignment', score: rand(60, 100), max_score: 100, semester: sem });
            }
        }
        // Semester marks for previous semesters
        for (let s = 1; s < sem; s++) {
            for (const subject of subjects) {
                await Mark.create({ student: sid, subject, mark_type: 'semester', score: rand(55, 95), max_score: 100, semester: s });
            }
        }

        // ── Coding Scores ──
        const numCoding = rand(3, 6);
        for (let i = 0; i < numCoding; i++) {
            const ct = CODING_TOPICS[i % CODING_TOPICS.length];
            await CodingScore.create({ student: sid, title: ct.title, score: rand(40, 100), max_score: 100, language: ct.language, takenAt: new Date() });
        }

        // ── MCQ Scores ──
        const numMcq = rand(3, 5);
        for (let i = 0; i < numMcq; i++) {
            const mt = MCQ_TOPICS[i % MCQ_TOPICS.length];
            await McqScore.create({ student: sid, title: mt.title, score: rand(10, 20), max_score: 20, topic: mt.topic, takenAt: new Date() });
        }

        console.log(`✅ Seeded academic data for student: ${sid}`);
    }

    console.log('\n🎉 Full academic dummy data seeded successfully!');
    await mongoose.disconnect();
}

seedAcademicData().catch(e => { console.error(e); process.exit(1); });

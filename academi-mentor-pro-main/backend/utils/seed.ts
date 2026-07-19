import User from '../models/User';
import Student from '../models/Student';
import bcrypt from 'bcryptjs';

export const seedDefaults = async () => {
    try {
        // Admin
        const adminExists = await User.findOne({ email: 'admin@gmail.com' });
        if (!adminExists) {
            const adminPass = await bcrypt.hash('admin123', 10);
            await User.create({ name: 'Administrator', email: 'admin@gmail.com', passwordHash: adminPass, role: 'Admin' });
            console.log('Seeded default Admin account');
        }

        // Faculty
        const facultyExists = await User.findOne({ email: 'faculty@gmail.com' });
        if (!facultyExists) {
            const facultyPass = await bcrypt.hash('12345', 10);
            await User.create({ name: 'Demo Faculty', email: 'faculty@gmail.com', passwordHash: facultyPass, role: 'Faculty' });
            console.log('Seeded default Faculty account');
        }

        // Demo Student: Harini
        const hariniExists = await User.findOne({ email: 'harini@gmail.com' });
        if (!hariniExists) {
            const hariniPass = await bcrypt.hash('12345', 10);
            const hariniUser = await User.create({
                name: 'Harini',
                email: 'harini@gmail.com',
                passwordHash: hariniPass,
                role: 'Student',
            });
            await Student.create({
                user: hariniUser._id,
                register_number: '231IT001',
                department: 'IT',
                year: 2,
                semester: 3,
                previous_gpa: 8.5,
                backlogs: 0,
                study_hours: 4,
                participation: 80,
                credits_earned: 40,
            });
            console.log('Seeded demo Student: Harini');
        }
    } catch (error) {
        console.error('Error seeding defaults:', error);
    }
};

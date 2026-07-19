import { Request, Response } from 'express';
import User from '../models/User';
import Student from '../models/Student';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

const generateToken = (id: string, role: string) => {
    return jwt.sign({ id, role }, process.env.JWT_SECRET || 'secret', {
        expiresIn: '7d'
    });
};

export const registerUser = async (req: Request, res: Response) => {
    const { fullName, email, password, role, registerNumber, department, year, semester } = req.body;
    try {
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ success: false, message: 'User already exists' });
        }

        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash(password, salt);

        const userRole = role || 'Student';

        const user = await User.create({
            name: fullName,
            email,
            passwordHash,
            role: userRole,
        });

        if (userRole === 'Student' && registerNumber) {
            await Student.create({
                user: user._id,
                register_number: registerNumber,
                department: department || 'CSE',
                year: Number(year) || 1,
                semester: Number(semester) || 1,
            });
        }

        res.status(201).json({
            success: true,
            user: {
                _id: user.id,
                name: user.name,
                email: user.email,
                role: user.role,
            },
            token: generateToken(user.id, user.role),
        });
    } catch (error: any) {
        res.status(500).json({ success: false, message: 'Server error', error: error.message });
    }
};

export const loginUser = async (req: Request, res: Response) => {
    const { email, password } = req.body;

    try {
        const user = await User.findOne({ email });

        if (user && (await bcrypt.compare(password, user.passwordHash))) {
            res.json({
                success: true,
                user: {
                    _id: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                },
                token: generateToken(user.id, user.role),
            });
        } else {
            res.status(401).json({ success: false, message: 'Invalid email or password' });
        }
    } catch (error: any) {
        res.status(500).json({ success: false, message: 'Server error', error: error.message });
    }
};

export const logoutUser = async (req: Request, res: Response) => {
    res.json({ success: true, message: 'Logged out successfully' });
};

export const getMe = async (req: any, res: Response) => {
    try {
        const user = await User.findById(req.user.id).select('-passwordHash');
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }
        res.json({ success: true, user });
    } catch (error: any) {
        res.status(500).json({ success: false, message: 'Server error', error: error.message });
    }
};

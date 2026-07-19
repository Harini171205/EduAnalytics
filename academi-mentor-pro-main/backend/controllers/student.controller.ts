import { Request, Response } from 'express';
import Student from '../models/Student';

// Helper to format a student document to match what the frontend expects
const fmt = (s: any) => {
    const obj = s.toObject ? s.toObject() : s;
    return {
        ...obj,
        id: obj._id?.toString(),
        profiles: obj.user ? { full_name: obj.user.name, email: obj.user.email } : null,
    };
};

export const getStudents = async (req: Request, res: Response) => {
    try {
        const students = await Student.find().populate('user', 'name email');
        res.json({ success: true, count: students.length, students: students.map(fmt) });
    } catch (error: any) {
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

export const getStudentById = async (req: Request, res: Response) => {
    try {
        const student = await Student.findById(req.params.id).populate('user', 'name email');
        if (!student) return res.status(404).json({ success: false, message: 'Student not found' });
        res.json({ success: true, student: fmt(student) });
    } catch (error: any) {
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

export const getMyStudent = async (req: Request, res: Response) => {
    try {
        const student = await Student.findOne({ user: (req as any).user.id }).populate('user', 'name email');
        if (!student) return res.status(404).json({ success: false, message: 'Student profile not found' });
        res.json({ success: true, student: fmt(student) });
    } catch (error: any) {
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

export const deleteStudent = async (req: Request, res: Response) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) return res.status(404).json({ success: false, message: 'Student not found' });
        res.json({ success: true, message: 'Student removed successfully' });
    } catch (error: any) {
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

export const updateStudent = async (req: Request, res: Response) => {
    try {
        const { year, semester, previous_gpa, backlogs, study_hours, participation, credits_earned } = req.body;
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { year, semester, previous_gpa, backlogs, study_hours, participation, credits_earned },
            { new: true, runValidators: true }
        ).populate('user', 'name email');
        if (!student) return res.status(404).json({ success: false, message: 'Student not found' });
        res.json({ success: true, student: fmt(student) });
    } catch (error: any) {
        res.status(500).json({ success: false, message: 'Server Error', error: error.message });
    }
};

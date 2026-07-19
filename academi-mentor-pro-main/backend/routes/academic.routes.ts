import { Router } from 'express';
import { authenticateJWT } from '../middleware/auth.middleware';
import Attendance from '../models/Attendance';
import Mark from '../models/Mark';
import CodingScore from '../models/CodingScore';
import McqScore from '../models/McqScore';

const router = Router();

// Attendance
router.get('/attendance/:studentId', authenticateJWT, async (req, res) => {
    try {
        const data = await Attendance.find({ student: req.params.studentId });
        res.json({ success: true, attendance: data });
    } catch (e: any) { res.status(500).json({ success: false, message: e.message }); }
});

// Marks
router.get('/results/marks/:studentId', authenticateJWT, async (req, res) => {
    try {
        const data = await Mark.find({ student: req.params.studentId });
        res.json({ success: true, marks: data });
    } catch (e: any) { res.status(500).json({ success: false, message: e.message }); }
});

// Coding scores
router.get('/results/coding/:studentId', authenticateJWT, async (req, res) => {
    try {
        const data = await CodingScore.find({ student: req.params.studentId });
        res.json({ success: true, scores: data });
    } catch (e: any) { res.status(500).json({ success: false, message: e.message }); }
});

// MCQ scores
router.get('/results/mcq/:studentId', authenticateJWT, async (req, res) => {
    try {
        const data = await McqScore.find({ student: req.params.studentId });
        res.json({ success: true, scores: data });
    } catch (e: any) { res.status(500).json({ success: false, message: e.message }); }
});

export default router;

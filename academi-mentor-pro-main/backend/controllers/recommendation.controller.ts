import { Request, Response } from 'express';
import { predictStudentRisk, generateLearningRecommendations } from '../services/ai.service';
import Recommendation from '../models/Recommendation';
import { AuthRequest } from '../middleware/auth.middleware';

export const getStudentPredictions = async (req: AuthRequest, res: Response) => {
    try {
        const studentId = req.user?.id; // In reality, fetch the actual Student._id associated with the User context
        if (!studentId) return res.status(403).json({ success: false, message: 'Unauthorized' });

        const prediction = await predictStudentRisk(studentId);
        return res.json({ success: true, prediction });
    } catch (error: any) {
        return res.status(500).json({ success: false, message: 'Error predicting performance', error: error.message });
    }
};

export const generateAndFetchRecommendations = async (req: AuthRequest, res: Response) => {
    try {
        const studentId = req.user?.id;
        if (!studentId) return res.status(403).json({ success: false, message: 'Unauthorized' });

        // Trigger AI engine
        await generateLearningRecommendations(studentId);

        // Fetch recent
        const recommendations = await Recommendation.find({ student: studentId }).sort({ createdAt: -1 });

        return res.json({ success: true, count: recommendations.length, recommendations });
    } catch (error: any) {
        return res.status(500).json({ success: false, message: 'Error serving recommendations', error: error.message });
    }
};

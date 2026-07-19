import { Router } from 'express';
import { getStudentPredictions, generateAndFetchRecommendations } from '../controllers/recommendation.controller';
import { authenticateJWT, authorizeRoles } from '../middleware/auth.middleware';

const router = Router();

// Only Student can fetch their recommendations and predictions
router.get('/predict', authenticateJWT, authorizeRoles('Student', 'Faculty'), getStudentPredictions);
router.get('/', authenticateJWT, authorizeRoles('Student'), generateAndFetchRecommendations);

export default router;

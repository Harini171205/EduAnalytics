import { Router } from 'express';
import { getStudents, getStudentById, getMyStudent, deleteStudent, updateStudent } from '../controllers/student.controller';
import { authenticateJWT, authorizeRoles } from '../middleware/auth.middleware';

const router = Router();

router.get('/me', authenticateJWT, getMyStudent);
router.get('/', authenticateJWT, getStudents);
router.get('/:id', authenticateJWT, getStudentById);
router.put('/:id', authenticateJWT, authorizeRoles('Admin', 'Faculty', 'Student'), updateStudent);
router.delete('/:id', authenticateJWT, authorizeRoles('Admin', 'Faculty'), deleteStudent);

export default router;

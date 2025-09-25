import { Router } from 'express';
import { TaskController } from '../controllers/TaskController.js';
import { authMiddleware } from '../middlewares/authMiddleware.js';
import { upload } from '../middlewares/fileUpload.js';
import { getHistory } from '../controllers/ActionLogController.js';
const router = Router();
const taskController = new TaskController();
router.get('/', authMiddleware, (req, res) => taskController.getAllTasks(req, res));
router.get('/history', authMiddleware, getHistory);
// GET BY ID
router.get('/:id', authMiddleware, (req, res) => taskController.getTaskById(req, res));
// CREATE
router.post('/', authMiddleware, upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'file', maxCount: 1 },
    { name: 'vocal', maxCount: 1 }
]), (req, res, next) => {
    console.log('Files:', req.files);
    console.log('Body:', req.body);
    next();
}, (req, res) => taskController.createTask(req, res));
// UPDATE (PUT/PATCH)
router.put('/:id', authMiddleware, upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'file', maxCount: 1 },
    { name: 'vocal', maxCount: 1 }
]), (req, res) => taskController.updateTask(req, res));
router.patch('/:id', authMiddleware, upload.fields([
    { name: 'image', maxCount: 1 },
    { name: 'file', maxCount: 1 },
    { name: 'vocal', maxCount: 1 }
]), (req, res) => taskController.updateTask(req, res));
// DELETE
router.delete('/:id', authMiddleware, (req, res) => taskController.deleteTask(req, res));
// PERMISSIONS
router.post('/:id/permissions', authMiddleware, (req, res) => taskController.grantPermission(req, res));
export default router;

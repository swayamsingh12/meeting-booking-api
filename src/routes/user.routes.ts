import { Router } from 'express';
import { userController } from '../modules/user/index';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

// POST /users - Create user
router.post('/', asyncHandler((req, res) => userController.createUser(req, res)));

// GET /users/:id - Get user by ID
router.get('/:id', asyncHandler((req, res) => userController.getUserById(req, res)));

export default router;


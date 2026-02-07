import { Router } from 'express';
import { meetingController } from '../modules/meeting/index';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

// POST /meetings - Create meeting
router.post('/', asyncHandler((req, res) => meetingController.createMeeting(req, res)));

// GET /meetings - Get all meetings (with optional filters)
router.get('/', asyncHandler((req, res) => meetingController.getMeetings(req, res)));

// GET /meetin - Get meeting by ID
router.get('/:id', asyncHandler((req, res) => meetingController.getMeetingById(req, res)));

// PUT /meetings/id - Update meeting
router.put('/:id', asyncHandler((req, res) => meetingController.updateMeeting(req, res)));

// DELETE /meetings/id - Delete meeting
router.delete('/:id', asyncHandler((req, res) => meetingController.deleteMeeting(req, res)));

export default router;


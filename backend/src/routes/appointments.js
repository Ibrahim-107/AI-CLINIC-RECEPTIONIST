import express from 'express';
import { getAppointments } from '../controllers/appointmentController.js';

const router = express.Router();

// GET /api/appointments - Get all appointments or filter by date
router.get('/', getAppointments);

export default router;

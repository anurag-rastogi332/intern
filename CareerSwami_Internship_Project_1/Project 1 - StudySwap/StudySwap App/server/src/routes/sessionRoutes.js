import { Router } from 'express';
import { listSessions, getSession, bookSession } from '../controllers/sessionController.js';
import { validateBooking } from '../utils/validators.js';
const router = Router();
router.get('/', listSessions);
router.get('/:id', getSession);
router.post('/:id/bookings', (req, res, next) => { const { errors, value } = validateBooking(req.body); if (errors.length) return res.status(400).json({ message: 'Please correct the form.', errors }); req.body = value; next(); }, bookSession);
export default router;

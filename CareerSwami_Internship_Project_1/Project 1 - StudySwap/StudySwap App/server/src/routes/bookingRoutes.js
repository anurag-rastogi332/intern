import { Router } from 'express';
import { listBookings, cancelBooking } from '../controllers/sessionController.js';
const router = Router();
router.get('/', listBookings);
router.delete('/:bookingId', cancelBooking);
export default router;

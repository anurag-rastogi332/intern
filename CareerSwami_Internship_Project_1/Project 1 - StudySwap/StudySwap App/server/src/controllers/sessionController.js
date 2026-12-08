import Session from '../models/Session.js';
import Booking from '../models/Booking.js';

export async function listSessions(req, res, next) {
  try {
    const { search = '', subject = '' } = req.query;
    const filter = {};
    if (subject && subject !== 'All subjects') filter.subject = subject;
    if (search.trim()) { const regex = new RegExp(search.trim().replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i'); filter.$or = [{ title: regex }, { subject: regex }, { description: regex }, { hostName: regex }]; }
    const sessions = await Session.find(filter).sort({ date: 1, startTime: 1 });
    res.json({ sessions: sessions.map(s => ({ ...s.toJSON(), availableSeats: Math.max(0, s.capacity - s.bookedCount) })) });
  } catch (e) { next(e); }
}
export async function getSession(req, res, next) {
  try { const session = await Session.findById(req.params.id); if (!session) return res.status(404).json({ message: 'Session not found.' }); res.json({ session: { ...session.toJSON(), availableSeats: Math.max(0, session.capacity-session.bookedCount) } }); } catch (e) { next(e); }
}
export async function bookSession(req, res, next) {
  try {
    const { studentName, email } = req.body;
    const session = await Session.findById(req.params.id);
    if (!session) return res.status(404).json({ message: 'Session not found.' });
    const existing = await Booking.findOne({ session: session._id, email: email.toLowerCase() });
    if (existing?.status === 'confirmed') return res.status(409).json({ message: 'You already booked this session.' });
    if (existing?.status === 'cancelled') {
      const seat = await Session.findOneAndUpdate({ _id: session._id, $expr: { $lt: ['$bookedCount', '$capacity'] } }, { $inc: { bookedCount: 1 } }, { new: true });
      if (!seat) return res.status(409).json({ message: 'This session is full.' });
      try {
        const reactivated = await Booking.findOneAndUpdate(
          { _id: existing._id, status: 'cancelled' },
          { $set: { studentName, status: 'confirmed', cancelledAt: null } },
          { new: true }
        );
        if (!reactivated) {
          await Session.updateOne({ _id: session._id }, { $inc: { bookedCount: -1 } });
          return res.status(409).json({ message: 'Booking status changed. Please refresh and try again.' });
        }
        return res.status(201).json({ message: 'Booking confirmed.', booking: reactivated, availableSeats: seat.capacity-seat.bookedCount });
      } catch (e) {
        await Session.updateOne({ _id: session._id }, { $inc: { bookedCount: -1 } });
        throw e;
      }
    }
    const seat = await Session.findOneAndUpdate({ _id: session._id, $expr: { $lt: ['$bookedCount', '$capacity'] } }, { $inc: { bookedCount: 1 } }, { new: true });
    if (!seat) return res.status(409).json({ message: 'This session is full.' });
    try {
      const booking = await Booking.create({ session: session._id, studentName, email });
      return res.status(201).json({ message: 'Booking confirmed.', booking, availableSeats: seat.capacity-seat.bookedCount });
    } catch (e) { await Session.updateOne({ _id: session._id }, { $inc: { bookedCount: -1 } }); throw e; }
  } catch (e) { next(e); }
}
export async function listBookings(req, res, next) {
  try { const email = (req.query.email || '').trim().toLowerCase(); if (!email) return res.status(400).json({ message: 'Email query is required.' }); const bookings = await Booking.find({ email, status: 'confirmed' }).populate('session').sort({ createdAt: -1 }); res.json({ bookings }); } catch (e) { next(e); }
}
export async function cancelBooking(req, res, next) {
  try {
    const booking = await Booking.findOneAndUpdate(
      { _id: req.params.bookingId, status: 'confirmed' },
      { $set: { status: 'cancelled', cancelledAt: new Date() } },
      { new: true }
    );
    if (!booking) {
      const existing = await Booking.findById(req.params.bookingId);
      if (!existing) return res.status(404).json({ message: 'Booking not found.' });
      return res.status(409).json({ message: 'This booking is already cancelled or has changed.' });
    }
    await Session.updateOne({ _id: booking.session, bookedCount: { $gt: 0 } }, { $inc: { bookedCount: -1 } });
    res.json({ message: 'Booking cancelled. The seat is available again.' });
  } catch (e) { next(e); }
}

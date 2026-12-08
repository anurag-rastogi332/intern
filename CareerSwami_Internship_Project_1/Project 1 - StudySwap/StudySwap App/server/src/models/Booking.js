import mongoose from 'mongoose';
const bookingSchema = new mongoose.Schema({
  session: { type: mongoose.Schema.Types.ObjectId, ref: 'Session', required: true, index: true },
  studentName: { type: String, required: true, trim: true, maxlength: 80 },
  email: { type: String, required: true, trim: true, lowercase: true },
  status: { type: String, enum: ['confirmed', 'cancelled'], default: 'confirmed' },
  cancelledAt: { type: Date, default: null }
}, { timestamps: true });
bookingSchema.index({ session: 1, email: 1 }, { unique: true });
export default mongoose.model('Booking', bookingSchema);

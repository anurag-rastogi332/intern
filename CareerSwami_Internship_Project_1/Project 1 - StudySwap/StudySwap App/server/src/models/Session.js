import mongoose from 'mongoose';
const sessionSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true, maxlength: 100 },
  subject: { type: String, required: true, trim: true },
  description: { type: String, required: true, trim: true, maxlength: 700 },
  hostName: { type: String, required: true, trim: true },
  date: { type: Date, required: true },
  startTime: { type: String, required: true },
  durationMinutes: { type: Number, required: true, min: 15, max: 360 },
  location: { type: String, required: true, trim: true },
  capacity: { type: Number, required: true, min: 1, max: 100 },
  bookedCount: { type: Number, default: 0, min: 0 },
  level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced', 'All levels'], default: 'All levels' }
}, { timestamps: true });
sessionSchema.virtual('availableSeats').get(function () { return Math.max(0, this.capacity - this.bookedCount); });
sessionSchema.set('toJSON', { virtuals: true });
export default mongoose.model('Session', sessionSchema);

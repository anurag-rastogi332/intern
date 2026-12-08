export function notFound(req, res) { res.status(404).json({ message: `Route not found: ${req.method} ${req.originalUrl}` }); }
export function errorHandler(err, req, res, next) {
  console.error(err);
  if (res.headersSent) return next(err);
  if (err.name === 'CastError') return res.status(400).json({ message: 'Invalid ID format.' });
  if (err.code === 11000) return res.status(409).json({ message: 'You already have a booking for this session.' });
  if (err.name === 'ValidationError') return res.status(400).json({ message: 'Invalid data.', errors: Object.values(err.errors).map(e => e.message) });
  return res.status(err.status || 500).json({ message: err.message || 'Unexpected server error.' });
}

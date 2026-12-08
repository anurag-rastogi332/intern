export function validateBooking(body = {}) {
  const studentName = typeof body.studentName === 'string' ? body.studentName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim().toLowerCase() : '';
  const errors = [];
  if (studentName.length < 2 || studentName.length > 80) errors.push('Name must be between 2 and 80 characters.');
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) errors.push('Enter a valid email address.');
  return { errors, value: { studentName, email } };
}

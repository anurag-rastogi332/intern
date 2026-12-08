import test from 'node:test';
import assert from 'node:assert/strict';
import { validateBooking } from '../src/utils/validators.js';
test('accepts valid booking and normalizes email', () => { const r=validateBooking({studentName:' Student One ',email:' STUDENT@example.com '}); assert.deepEqual(r.errors,[]); assert.equal(r.value.email,'student@example.com'); assert.equal(r.value.studentName,'Student One'); });
test('rejects short name and malformed email', () => { const r=validateBooking({studentName:'A',email:'bad'}); assert.equal(r.errors.length,2); });
test('rejects non-string fields safely', () => { const r=validateBooking({studentName:42,email:null}); assert.equal(r.errors.length,2); });

import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDB } from './config/db.js';
import Session from './models/Session.js';
const sessions = [
 { title:'DSA: Arrays & Two Pointers', subject:'Data Structures', description:'Practice array patterns, two pointers, and common interview questions in a friendly group.', hostName:'Riya Sharma', date:new Date('2027-01-15T00:00:00Z'), startTime:'16:00', durationMinutes:90, location:'Library · Study Room 2', capacity:8, bookedCount:2, level:'Beginner' },
 { title:'React Fundamentals Study Circle', subject:'Web Development', description:'Build a clear mental model of components, props, state, and hooks with small examples.', hostName:'Arjun Mehta', date:new Date('2027-01-16T00:00:00Z'), startTime:'17:30', durationMinutes:75, location:'Campus Lab · B-204', capacity:10, bookedCount:4, level:'Beginner' },
 { title:'Database Design & MongoDB', subject:'Database', description:'Discuss relationships, schema design, indexes, and practical MongoDB queries.', hostName:'Sana Khan', date:new Date('2027-01-17T00:00:00Z'), startTime:'15:00', durationMinutes:60, location:'Online · Meet link shared after booking', capacity:6, bookedCount:1, level:'Intermediate' },
 { title:'Graph Algorithms: BFS and DFS', subject:'Data Structures', description:'Trace graph traversal, visited arrays, and cycle detection with dry runs.', hostName:'Kabir Verma', date:new Date('2027-01-18T00:00:00Z'), startTime:'11:00', durationMinutes:90, location:'Library · Discussion Zone', capacity:7, bookedCount:7, level:'Intermediate' },
 { title:'English Speaking Practice', subject:'Communication', description:'Practice introductions and group discussion in supportive pairs.', hostName:'Neha Gupta', date:new Date('2027-01-19T00:00:00Z'), startTime:'18:00', durationMinutes:45, location:'Student Centre · Room 1', capacity:12, bookedCount:3, level:'All levels' },
 { title:'SQL Query Practice', subject:'Database', description:'Solve SELECT, JOIN, GROUP BY, and subquery exercises together.', hostName:'Dev Patel', date:new Date('2027-01-20T00:00:00Z'), startTime:'16:30', durationMinutes:60, location:'Online · Study room', capacity:5, bookedCount:0, level:'Beginner' }
];
try { await connectDB(); await Session.deleteMany({}); await Session.insertMany(sessions); console.log(`Seeded ${sessions.length} sessions.`); } catch (e) { console.error(e); process.exitCode=1; } finally { await mongoose.disconnect(); }

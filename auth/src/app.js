import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import cookieParser from 'cookie-parser';
import {Strategy as GoogleStrategy } from 'passport-google-oauth20';  
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import passport from 'passport';
dotenv.config();
connectDB();
const app=express();
app.use(cors());
app.use(morgan('dev'));
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cookieParser());
app.use(passport.initialize());
passport.use(new GoogleStrategy({
  clientID: process.env.CLIENT_ID,
  clientSecret: process.env.CLIENT_SECRET,
  callbackURL: 'http://localhost:3000/api/auth/google/callback',
}, (accessToken, refreshToken, profile, done) => {
  return done(null, profile);
}));
app.use('/api/auth',authRoutes);

export default app;
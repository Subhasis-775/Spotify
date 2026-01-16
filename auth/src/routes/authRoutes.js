import express from 'express';
import passport from 'passport';
import { googleAuthCallback, register } from '../controllers/authController.js';
import { registeruserValidationRule } from '../../middlewares/validatorMiddleware.js';
const router=express.Router();
export default router;
router.post('/register',registeruserValidationRule,register);
router.get('/google',
  passport.authenticate('google', { scope: ['profile', 'email'] })
);
router.get('/google/callback',
  passport.authenticate('google', { session: false }),
  googleAuthCallback
);
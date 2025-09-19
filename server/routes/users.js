import express from 'express';
import {
  updateProfile,
  changePassword,
  deleteAccount,
  getUserSettings
} from '../controllers/userController.js';
import {
  validateUpdateProfile,
  handleValidationErrors
} from '../middleware/validation.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Profile management
router.put('/profile', validateUpdateProfile, handleValidationErrors, updateProfile);
router.post('/change-password', changePassword);
router.delete('/account', deleteAccount);
router.get('/settings', getUserSettings);

export default router;
import express from 'express';
import {
  createTransaction,
  getTransactions,
  getTransactionById,
  updateTransaction,
  deleteTransaction,
  getStatistics
} from '../controllers/transactionController.js';
import {
  validateTransaction,
  handleValidationErrors
} from '../middleware/validation.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// All routes require authentication
router.use(authenticate);

// Statistics route (must be before /:id route)
router.get('/statistics', getStatistics);

// CRUD operations
router.post('/', validateTransaction, handleValidationErrors, createTransaction);
router.get('/', getTransactions);
router.get('/:id', getTransactionById);
router.put('/:id', validateTransaction, handleValidationErrors, updateTransaction);
router.delete('/:id', deleteTransaction);

export default router;
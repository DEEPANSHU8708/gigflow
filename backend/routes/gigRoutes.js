import express from 'express';
import {
  getAllGigs,
  getGigById,
  createGig,
  updateGig,
  deleteGig,
  getUserGigs,
} from '../controllers/gigController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.get('/', getAllGigs);
router.get('/:id', getGigById);
router.post('/', authenticate, createGig);
router.put('/:id', authenticate, updateGig);
router.delete('/:id', authenticate, deleteGig);
router.get('/user/my-gigs', authenticate, getUserGigs);

export default router;

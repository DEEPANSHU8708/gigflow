import express from 'express';
import {
  submitBid,
  getBidsForGig,
  getUserBids,
  hireBidder,
  rejectBid,
} from '../controllers/bidController.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

router.post('/', authenticate, submitBid);
router.get('/gig/:gigId', authenticate, getBidsForGig);
router.get('/user/my-bids', authenticate, getUserBids);
router.patch('/:bidId/hire', authenticate, hireBidder);
router.patch('/:bidId/reject', authenticate, rejectBid);

export default router;

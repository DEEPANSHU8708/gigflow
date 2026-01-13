import Bid from '../models/Bid.js';
import Gig from '../models/Gig.js';
import User from '../models/User.js';
import mongoose from 'mongoose';
import { AppError } from '../middleware/errorHandler.js';

export const submitBid = async (req, res, next) => {
  try {
    const { gigId, message, bidAmount } = req.body;

    if (!gigId || !message || !bidAmount) {
      return next(new AppError('Please provide all required fields', 400));
    }

    const gig = await Gig.findById(gigId);
    if (!gig) {
      return next(new AppError('Gig not found', 404));
    }

    // Check if gig is already assigned
    if (gig.status === 'assigned') {
      return next(new AppError('This gig is already assigned', 400));
    }

    // Check if user is the owner of the gig
    if (gig.ownerId.toString() === req.userId) {
      return next(new AppError('You cannot bid on your own gig', 400));
    }

    // Check if bid already exists
    const existingBid = await Bid.findOne({
      gigId,
      freelancerId: req.userId,
    });

    if (existingBid) {
      return next(new AppError('You have already bid on this gig', 400));
    }

    const bid = await Bid.create({
      gigId,
      freelancerId: req.userId,
      message,
      bidAmount,
    });

    const populatedBid = await bid.populate([
      { path: 'freelancerId', select: 'name avatar rating' },
      { path: 'gigId', select: 'title' },
    ]);

    res.status(201).json({
      success: true,
      data: populatedBid,
    });
  } catch (error) {
    next(error);
  }
};

export const getBidsForGig = async (req, res, next) => {
  try {
    const { gigId } = req.params;

    const gig = await Gig.findById(gigId);
    if (!gig) {
      return next(new AppError('Gig not found', 404));
    }

    // Check if user is the owner
    if (gig.ownerId.toString() !== req.userId) {
      return next(new AppError('Not authorized to view bids for this gig', 403));
    }

    const bids = await Bid.find({ gigId })
      .populate('freelancerId', 'name avatar rating email')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bids.length,
      data: bids,
    });
  } catch (error) {
    next(error);
  }
};

export const getUserBids = async (req, res, next) => {
  try {
    const bids = await Bid.find({ freelancerId: req.userId })
      .populate('gigId', 'title budget status ownerId')
      .populate('gigId.ownerId', 'name avatar')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: bids.length,
      data: bids,
    });
  } catch (error) {
    next(error);
  }
};

export const hireBidder = async (req, res, next) => {
  const session = await mongoose.startSession();
  const MAX_RETRIES = 3;

  try {
    const { bidId } = req.params;
    for (let attempt = 1; attempt <= MAX_RETRIES; attempt++) {
      try {
        session.startTransaction();

        // Load bid and gig in the transaction
        const bid = await Bid.findById(bidId).session(session);
        if (!bid) {
          await session.abortTransaction();
          return next(new AppError('Bid not found', 404));
        }

        const gig = await Gig.findById(bid.gigId).session(session);
        if (!gig) {
          await session.abortTransaction();
          return next(new AppError('Gig not found', 404));
        }

        // Authorization: only owner can hire
        if (gig.ownerId.toString() !== req.userId) {
          await session.abortTransaction();
          return next(new AppError('Not authorized to hire for this gig', 403));
        }

        // Atomically mark the bid as hired only if still pending
        const hiredBid = await Bid.findOneAndUpdate(
          { _id: bidId, status: 'pending' },
          { $set: { status: 'hired' } },
          { new: true, session }
        );

        if (!hiredBid) {
          await session.abortTransaction();
          return next(new AppError('This bid has already been decided', 400));
        }

        // Atomically assign the gig only if not already assigned
        const updatedGig = await Gig.findOneAndUpdate(
          { _id: gig._id, status: { $ne: 'assigned' } },
          { $set: { status: 'assigned', hiredBidId: bidId } },
          { new: true, session }
        );

        if (!updatedGig) {
          // Gig was already assigned by another concurrent request
          await session.abortTransaction();
          return next(
            new AppError('This gig is already assigned to another freelancer', 400)
          );
        }

        // Reject all other bids for this gig within the same transaction
        await Bid.updateMany(
          { gigId: gig._id, _id: { $ne: bidId } },
          { $set: { status: 'rejected' } },
          { session }
        );

        await session.commitTransaction();

        const populatedBid = await Bid.findById(hiredBid._id)
          .populate('freelancerId', 'name email avatar')
          .populate('gigId', 'title');

        // Emit real-time notification via Socket.io
        const io = req.app.get('io');
        io.to(`user_${hiredBid.freelancerId._id}`).emit('hired_notification', {
          message: `Congratulations! You have been hired for "${updatedGig.title}"!`,
          gig: updatedGig.title,
          bidId: hiredBid._id,
        });

        return res.status(200).json({
          success: true,
          message: 'Bid accepted and freelancer hired',
          data: populatedBid,
        });
      } catch (error) {
        // Duplicate key from unique partial index => another hire already succeeded
        const isDupKey = error && error.code === 11000;
        const isTransient = error && Array.isArray(error.errorLabels) && error.errorLabels.includes('TransientTransactionError');

        await session.abortTransaction();

        if (isDupKey) {
          return next(new AppError('This gig has already been assigned to another freelancer', 400));
        }

        if (isTransient && attempt < MAX_RETRIES) {
          // Retry the transaction
          continue;
        }

        // Other errors: bubble up
        return next(error);
      }
    }
  } finally {
    await session.endSession();
  }
};

export const rejectBid = async (req, res, next) => {
  try {
    const { bidId } = req.params;

    const bid = await Bid.findById(bidId);
    if (!bid) {
      return next(new AppError('Bid not found', 404));
    }

    const gig = await Gig.findById(bid.gigId);
    if (!gig) {
      return next(new AppError('Gig not found', 404));
    }

    // Check if user is the owner
    if (gig.ownerId.toString() !== req.userId) {
      return next(new AppError('Not authorized to reject this bid', 403));
    }

    // Only allow rejection if bid is pending
    if (bid.status !== 'pending') {
      return next(new AppError('Cannot reject a bid that has already been decided', 400));
    }

    bid.status = 'rejected';
    await bid.save();

    res.status(200).json({
      success: true,
      message: 'Bid rejected',
      data: bid,
    });
  } catch (error) {
    next(error);
  }
};

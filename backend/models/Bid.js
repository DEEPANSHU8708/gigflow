import mongoose from 'mongoose';

const bidSchema = new mongoose.Schema(
  {
    gigId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Gig',
      required: true,
    },
    freelancerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    message: {
      type: String,
      required: [true, 'Please provide a message'],
    },
    bidAmount: {
      type: Number,
      required: [true, 'Please provide a bid amount'],
      min: 0,
    },
    status: {
      type: String,
      enum: ['pending', 'hired', 'rejected'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

// Prevent duplicate bids from same freelancer on same gig
bidSchema.index({ gigId: 1, freelancerId: 1 }, { unique: true });

// Ensure only one hired bid per gig (DB-level guard against races)
// This partial unique index makes (gigId, status) unique only when status === 'hired'.
// Result: at most one document can have status 'hired' for a given gigId.
bidSchema.index(
  { gigId: 1, status: 1 },
  { unique: true, partialFilterExpression: { status: 'hired' } }
);

export default mongoose.model('Bid', bidSchema);

import Gig from '../models/Gig.js';
import User from '../models/User.js';
import { AppError } from '../middleware/errorHandler.js';

export const getAllGigs = async (req, res, next) => {
  try {
    const { search, category, status = 'open' } = req.query;
    let query = { status };

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
      ];
    }

    if (category) {
      query.category = category;
    }

    const gigs = await Gig.find(query)
      .populate('ownerId', 'name avatar rating')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: gigs.length,
      data: gigs,
    });
  } catch (error) {
    next(error);
  }
};

export const getGigById = async (req, res, next) => {
  try {
    const gig = await Gig.findById(req.params.id)
      .populate('ownerId', 'name avatar rating email')
      .populate('hiredBidId');

    if (!gig) {
      return next(new AppError('Gig not found', 404));
    }

    res.status(200).json({
      success: true,
      data: gig,
    });
  } catch (error) {
    next(error);
  }
};

export const createGig = async (req, res, next) => {
  try {
    const { title, description, budget, category, skills, deadline } = req.body;

    // Validation
    if (!title || !description || !budget) {
      return next(new AppError('Please provide title, description, and budget', 400));
    }

    const gig = await Gig.create({
      title,
      description,
      budget,
      category: category || 'General',
      skills: skills || [],
      deadline,
      ownerId: req.userId,
    });

    res.status(201).json({
      success: true,
      data: gig,
    });
  } catch (error) {
    next(error);
  }
};

export const updateGig = async (req, res, next) => {
  try {
    let gig = await Gig.findById(req.params.id);

    if (!gig) {
      return next(new AppError('Gig not found', 404));
    }

    // Check if user is the owner
    if (gig.ownerId.toString() !== req.userId) {
      return next(new AppError('Not authorized to update this gig', 403));
    }

    // Don't allow updates if gig is assigned
    if (gig.status === 'assigned') {
      return next(new AppError('Cannot update an assigned gig', 400));
    }

    gig = await Gig.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    res.status(200).json({
      success: true,
      data: gig,
    });
  } catch (error) {
    next(error);
  }
};

export const deleteGig = async (req, res, next) => {
  try {
    const gig = await Gig.findById(req.params.id);

    if (!gig) {
      return next(new AppError('Gig not found', 404));
    }

    // Check if user is the owner
    if (gig.ownerId.toString() !== req.userId) {
      return next(new AppError('Not authorized to delete this gig', 403));
    }

    await Gig.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Gig deleted successfully',
    });
  } catch (error) {
    next(error);
  }
};

export const getUserGigs = async (req, res, next) => {
  try {
    const gigs = await Gig.find({ ownerId: req.userId })
      .populate('hiredBidId')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: gigs.length,
      data: gigs,
    });
  } catch (error) {
    next(error);
  }
};

const express = require('express');
const prisma = require('../db');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
const { validateRating, validateRequest } = require('../middleware/validation');

const router = express.Router();

// Submit or update rating (Normal users only)
router.post('/', authMiddleware, roleMiddleware(['USER']), validateRating, validateRequest, async (req, res) => {
  try {
    const { storeId, rating } = req.body;
    const userId = req.user.id;

    // Check if store exists
    const store = await prisma.store.findUnique({
      where: { id: storeId },
    });

    if (!store) {
      return res.status(404).json({ error: 'Store not found' });
    }

    // Check if user already rated this store
    const existingRating = await prisma.rating.findUnique({
      where: {
        userId_storeId: {
          userId,
          storeId,
        },
      },
    });

    if (existingRating) {
      // Update existing rating
      const updatedRating = await prisma.rating.update({
        where: {
          userId_storeId: {
            userId,
            storeId,
          },
        },
        data: { rating },
      });

      return res.json({
        message: 'Rating updated successfully',
        rating: updatedRating,
      });
    }

    // Create new rating
    const newRating = await prisma.rating.create({
      data: {
        rating,
        userId,
        storeId,
      },
    });

    res.status(201).json({
      message: 'Rating submitted successfully',
      rating: newRating,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get all ratings for a store (Store owner only)
router.get('/store/:storeId', authMiddleware, roleMiddleware(['OWNER']), async (req, res) => {
  try {
    const { storeId } = req.params;
    const userId = req.user.id;

    // Check if store exists and belongs to the owner
    const store = await prisma.store.findUnique({
      where: { id: storeId },
    });

    if (!store) {
      return res.status(404).json({ error: 'Store not found' });
    }

    if (store.ownerId !== userId) {
      return res.status(403).json({ error: 'Forbidden: You can only view ratings for your own store' });
    }

    // Get all ratings for the store
    const ratings = await prisma.rating.findMany({
      where: { storeId },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    const averageRating = ratings.length > 0
      ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(2)
      : 0;

    res.json({
      store: {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
      },
      ratings,
      averageRating: parseFloat(averageRating),
      totalRatings: ratings.length,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete rating (Normal users only - can delete their own rating)
router.delete('/:ratingId', authMiddleware, roleMiddleware(['USER']), async (req, res) => {
  try {
    const { ratingId } = req.params;
    const userId = req.user.id;

    const rating = await prisma.rating.findUnique({
      where: { id: ratingId },
    });

    if (!rating) {
      return res.status(404).json({ error: 'Rating not found' });
    }

    if (rating.userId !== userId) {
      return res.status(403).json({ error: 'Forbidden: You can only delete your own rating' });
    }

    await prisma.rating.delete({
      where: { id: ratingId },
    });

    res.json({ message: 'Rating deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;

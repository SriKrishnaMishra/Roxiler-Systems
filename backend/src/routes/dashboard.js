const express = require('express');
const prisma = require('../db');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');

const router = express.Router();

// Admin dashboard stats
router.get('/admin/stats', authMiddleware, roleMiddleware(['ADMIN']), async (req, res) => {
  try {
    const totalUsers = await prisma.user.count();
    const totalStores = await prisma.store.count();
    const totalRatings = await prisma.rating.count();

    // Get breakdown by role
    const adminCount = await prisma.user.count({ where: { role: 'ADMIN' } });
    const userCount = await prisma.user.count({ where: { role: 'USER' } });
    const ownerCount = await prisma.user.count({ where: { role: 'OWNER' } });

    // Get average rating across all stores
    const allRatings = await prisma.rating.findMany();
    const averageRating = allRatings.length > 0
      ? (allRatings.reduce((sum, r) => sum + r.rating, 0) / allRatings.length).toFixed(2)
      : 0;

    res.json({
      totalUsers,
      totalStores,
      totalRatings,
      averageRating: parseFloat(averageRating),
      userBreakdown: {
        admins: adminCount,
        users: userCount,
        owners: ownerCount,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Store owner dashboard
router.get('/owner/stats', authMiddleware, roleMiddleware(['OWNER']), async (req, res) => {
  try {
    const userId = req.user.id;

    // Get store for this owner
    const store = await prisma.store.findUnique({
      where: { ownerId: userId },
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
      },
    });

    if (!store) {
      return res.status(404).json({ error: 'Store not found for this owner' });
    }

    // Get all ratings for this store
    const ratings = await prisma.rating.findMany({
      where: { storeId: store.id },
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

    // Get rating distribution
    const ratingDistribution = {
      1: ratings.filter(r => r.rating === 1).length,
      2: ratings.filter(r => r.rating === 2).length,
      3: ratings.filter(r => r.rating === 3).length,
      4: ratings.filter(r => r.rating === 4).length,
      5: ratings.filter(r => r.rating === 5).length,
    };

    res.json({
      store,
      ratings,
      averageRating: parseFloat(averageRating),
      totalRatings: ratings.length,
      ratingDistribution,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;

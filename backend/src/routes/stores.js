const express = require('express');
const prisma = require('../db');
const { authMiddleware, roleMiddleware } = require('../middleware/auth');
const { validateAddStore, validateRequest } = require('../middleware/validation');

const router = express.Router();

// Get all stores (All authenticated users)
router.get('/', authMiddleware, async (req, res) => {
  try {
    const { name, address, sortBy = 'name', sortOrder = 'asc', page = 1, limit = 10 } = req.query;

    const where = {};
    if (name) where.name = { contains: name, mode: 'insensitive' };
    if (address) where.address = { contains: address, mode: 'insensitive' };

    const orderBy = {};
    orderBy[sortBy] = sortOrder === 'desc' ? 'desc' : 'asc';

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const stores = await prisma.store.findMany({
      where,
      orderBy,
      skip,
      take: parseInt(limit),
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        createdAt: true,
      },
    });

    // Calculate average rating for each store
    const storesWithRatings = await Promise.all(
      stores.map(async (store) => {
        const ratings = await prisma.rating.findMany({
          where: { storeId: store.id },
        });

        const averageRating = ratings.length > 0
          ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(2)
          : 0;

        return {
          ...store,
          averageRating: parseFloat(averageRating),
          totalRatings: ratings.length,
        };
      })
    );

    const total = await prisma.store.count({ where });

    res.json({
      stores: storesWithRatings,
      pagination: {
        total,
        page: parseInt(page),
        limit: parseInt(limit),
        pages: Math.ceil(total / parseInt(limit)),
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Get store by ID with user's rating (Normal users)
router.get('/:id', authMiddleware, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user.id;

    const store = await prisma.store.findUnique({
      where: { id },
      select: {
        id: true,
        name: true,
        email: true,
        address: true,
        createdAt: true,
      },
    });

    if (!store) {
      return res.status(404).json({ error: 'Store not found' });
    }

    // Get all ratings for the store
    const ratings = await prisma.rating.findMany({
      where: { storeId: id },
    });

    const averageRating = ratings.length > 0
      ? (ratings.reduce((sum, r) => sum + r.rating, 0) / ratings.length).toFixed(2)
      : 0;

    // Get user's rating if they are a normal user
    let userRating = null;
    if (req.user.role === 'USER') {
      const userRatingRecord = await prisma.rating.findUnique({
        where: {
          userId_storeId: {
            userId,
            storeId: id,
          },
        },
      });
      userRating = userRatingRecord?.rating || null;
    }

    res.json({
      ...store,
      averageRating: parseFloat(averageRating),
      totalRatings: ratings.length,
      userRating,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Add new store (Admin only)
router.post('/', authMiddleware, roleMiddleware(['ADMIN']), validateAddStore, validateRequest, async (req, res) => {
  try {
    const { name, email, address, ownerId } = req.body;

    // Check if owner exists and is an OWNER role
    const owner = await prisma.user.findUnique({
      where: { id: ownerId },
    });

    if (!owner || owner.role !== 'OWNER') {
      return res.status(400).json({ error: 'Invalid owner ID or owner is not assigned the OWNER role' });
    }

    // Check if owner already has a store
    const existingStore = await prisma.store.findUnique({
      where: { ownerId },
    });

    if (existingStore) {
      return res.status(400).json({ error: 'Owner already has a store' });
    }

    // Check if email already exists
    const existingEmail = await prisma.store.findUnique({
      where: { email },
    });

    if (existingEmail) {
      return res.status(400).json({ error: 'Store email already exists' });
    }

    // Create store
    const store = await prisma.store.create({
      data: {
        name,
        email,
        address,
        ownerId,
      },
    });

    res.status(201).json({
      message: 'Store created successfully',
      store: {
        id: store.id,
        name: store.name,
        email: store.email,
        address: store.address,
        ownerId: store.ownerId,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Delete store (Admin only)
router.delete('/:id', authMiddleware, roleMiddleware(['ADMIN']), async (req, res) => {
  try {
    const { id } = req.params;

    const store = await prisma.store.findUnique({
      where: { id },
    });

    if (!store) {
      return res.status(404).json({ error: 'Store not found' });
    }

    await prisma.store.delete({
      where: { id },
    });

    res.json({ message: 'Store deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

module.exports = router;

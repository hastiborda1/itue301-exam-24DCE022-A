const express = require('express');
const NodeCache = require('node-cache');
const Hub = require('../models/Hub');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');

const router = express.Router();
const hubCache = new NodeCache({ stdTTL: 60 });

router.get('/', async (req, res, next) => {
  try {
    const cached = hubCache.get('all-hubs');
    if (cached) {
      res.set('X-Cache', 'HIT');
      return res.json(cached);
    }

    const hubs = await Hub.find().sort({ name: 1 });
    hubCache.set('all-hubs', hubs);
    res.set('X-Cache', 'MISS');
    res.json(hubs);
  } catch (error) {
    next(error);
  }
});

router.patch('/:id', authGuard, authorize('agent', 'admin'), async (req, res, next) => {
  try {
    const hub = await Hub.findByIdAndUpdate(
      req.params.id,
      { $set: req.body },
      { new: true, runValidators: true }
    );
    if (!hub) return res.status(404).json({ error: 'Hub not found' });

    hubCache.del('all-hubs');
    res.json(hub);
  } catch (error) {
    next(error);
  }
});

module.exports = router;

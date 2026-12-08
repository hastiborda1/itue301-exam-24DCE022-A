const express = require('express');
const crypto = require('crypto');
const Parcel = require('../models/Parcel');
const Hub = require('../models/Hub');
const Customer = require('../models/Customer');
const authGuard = require('../middleware/authGuard');
const authorize = require('../middleware/authorize');
const validateParcel = require('../middleware/validateParcel');
const parcelEvents = require('../events/parcelEvents');

const router = express.Router();

function makeTrackingId() {
  const randomPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `SP-${Date.now().toString().slice(-8)}-${randomPart}`;
}

router.post('/', authGuard, validateParcel, async (req, res, next) => {
  try {
    const hub = await Hub.findById(req.body.originHubId);
    if (!hub) return res.status(404).json({ error: 'Origin hub not found' });
    if (!hub.isOperational) return res.status(400).json({ error: 'Origin hub is inactive' });

    const weightKg = Number(req.body.weightKg);
    const charge = Math.round((50 + 20 * weightKg) * (req.body.serviceType === 'express' ? 1.5 : 1));

    const parcel = await Parcel.create({
      trackingId: makeTrackingId(),
      customerId: req.user.id,
      originHubId: hub._id,
      destinationCity: req.body.destinationCity,
      weightKg,
      serviceType: req.body.serviceType,
      charge,
      status: 'booked'
    });

    const customer = await Customer.findById(req.user.id);
    parcelEvents.emit('parcel-booked', {
      trackingId: parcel.trackingId,
      destinationCity: parcel.destinationCity,
      customerEmail: customer ? customer.email : ''
    });

    res.status(201).json(parcel);
  } catch (error) {
    next(error);
  }
});

router.get('/my', authGuard, async (req, res, next) => {
  try {
    const parcels = await Parcel.find({ customerId: req.user.id })
      .populate('originHubId', 'name city')
      .sort({ createdAt: -1 });
    res.json(parcels);
  } catch (error) {
    next(error);
  }
});

router.patch('/:id/cancel', authGuard, async (req, res, next) => {
  try {
    const parcel = await Parcel.findById(req.params.id);
    if (!parcel) return res.status(404).json({ error: 'Parcel not found' });
    if (parcel.customerId.toString() !== req.user.id) {
      return res.status(403).json({ error: 'You can only cancel your own parcels' });
    }
    if (parcel.status !== 'booked') {
      return res.status(400).json({ error: 'Only booked parcels can be cancelled' });
    }

    parcel.status = 'cancelled';
    await parcel.save();
    res.json(parcel);
  } catch (error) {
    next(error);
  }
});

router.patch('/:id/status', authGuard, authorize('agent', 'admin'), async (req, res, next) => {
  try {
    const { status } = req.body;
    const parcel = await Parcel.findById(req.params.id);
    if (!parcel) return res.status(404).json({ error: 'Parcel not found' });

    const order = ['booked', 'in-transit', 'out-for-delivery', 'delivered'];
    const currentIndex = order.indexOf(parcel.status);
    const nextIndex = order.indexOf(status);

    if (nextIndex !== currentIndex + 1) {
      return res.status(400).json({ error: 'Invalid status transition' });
    }

    parcel.status = status;
    await parcel.save();
    res.json(parcel);
  } catch (error) {
    next(error);
  }
});

module.exports = router;

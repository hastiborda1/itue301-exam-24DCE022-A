const parcelEvents = require('../events/parcelEvents');

parcelEvents.on('parcel-booked', async (payload) => {
  try {
    console.log(`[NOTIFY] start ${payload.trackingId} ${payload.customerEmail}`);
    await new Promise((resolve) => setTimeout(resolve, 2000));
    console.log(`[NOTIFY] done ${payload.trackingId} to ${payload.destinationCity}`);
  } catch (error) {
    console.error('[NOTIFY] error', error.message);
  }
});

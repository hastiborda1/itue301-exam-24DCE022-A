module.exports = function validateParcel(req, res, next) {
  const { originHubId, destinationCity, weightKg, serviceType } = req.body;
  if (!originHubId || !destinationCity || !weightKg || !serviceType) {
    return res.status(400).json({ error: 'originHubId, destinationCity, weightKg and serviceType are required' });
  }
  if (Number(weightKg) < 0.1 || Number(weightKg) > 30) {
    return res.status(400).json({ error: 'weightKg must be between 0.1 and 30' });
  }
  if (!['standard', 'express'].includes(serviceType)) {
    return res.status(400).json({ error: 'serviceType must be standard or express' });
  }
  next();
};

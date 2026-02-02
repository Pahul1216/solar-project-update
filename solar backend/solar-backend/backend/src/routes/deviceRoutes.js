const express = require('express');
const { receiveDeviceData, getDevices, getDeviceData, createDevice } = require('../controllers/deviceController');

const router = express.Router();

// Device data endpoint - accepts raw JSON text body for HMAC verification
router.post('/data', express.text({ type: 'application/json', limit: '200kb' }), receiveDeviceData);

// Device management endpoints (these use JSON parsing)
router.get('/', getDevices);
router.post('/', express.json(), createDevice);
router.get('/:id/data', getDeviceData);

module.exports = router;
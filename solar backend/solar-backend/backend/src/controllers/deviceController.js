const crypto = require('crypto');
const Device = require('../models/Device');
const DeviceData = require('../models/DeviceData');

// Load device secret from environment variables
const DEVICE_SECRET = process.env.DEVICE_SECRET || 'g7V3#k9Lq2Z8!pR1s6WfB0xT4uCjYhNq';

// -------- Helper: verify HMAC-SHA256 --------
function verifySignature(deviceSecret, timestamp, body, signatureHex) {
  try {
    // stringToSign is timestamp + "." + body (same as device)
    const stringToSign = `${timestamp}.${body}`;
    console.log('String to sign:', stringToSign);
    
    const hmac = crypto.createHmac('sha256', deviceSecret);
    hmac.update(stringToSign, 'utf8');
    const expected = hmac.digest('hex');
    console.log('Expected signature:', expected);
    console.log('Received signature:', signatureHex);
    
    // constant-time compare
    const isValid = crypto.timingSafeEqual(Buffer.from(expected, 'hex'), Buffer.from(signatureHex, 'hex'));
    console.log('Signature valid:', isValid);
    return isValid;
  } catch (err) {
    console.error('Error verifying signature:', err);
    return false;
  }
}

// -------- Route: device data --------
const receiveDeviceData = async (req, res) => {
  try {
    const signature = req.header('X-Signature');
    const timestamp = req.header('X-Timestamp');
    const deviceIdHeader = req.header('X-Device-Id');

    console.log('Received headers:', { signature, timestamp, deviceIdHeader });
    console.log('Received body:', req.body);

    if (!signature || !timestamp) {
      return res.status(400).json({ error: "Missing signature or timestamp" });
    }

    const bodyText = req.body; // raw text because we used express.text
    console.log('Body text:', bodyText);
    
    // Optionally validate timestamp (prevent replay): require within +/- 5 minutes
    const tsNum = parseInt(timestamp, 10);
    if (isNaN(tsNum)) return res.status(400).json({ error: "Invalid timestamp" });

    const nowSec = Math.floor(Date.now() / 1000);
    console.log('Current timestamp:', nowSec);
    console.log('Difference:', Math.abs(nowSec - tsNum));
    
    if (Math.abs(nowSec - tsNum) > 300) { // 5 min window
      return res.status(400).json({ error: "Timestamp outside allowed window" });
    }

    // Verify HMAC
    const ok = verifySignature(DEVICE_SECRET, timestamp, bodyText, signature);
    if (!ok) {
      return res.status(401).json({ error: "Invalid signature" });
    }

    // Parse JSON now
    const data = JSON.parse(bodyText);

    // optional check: ensure deviceId header matches payload
    if (deviceIdHeader && data.deviceId && deviceIdHeader !== data.deviceId) {
      // log and continue or reject
      console.warn("DeviceId mismatch header vs body");
    }

    // Update device last seen
    await Device.findOneAndUpdate(
      { deviceId: data.deviceId },
      { lastSeen: new Date() },
      { upsert: false, new: true }
    );

    // Save to MongoDB
    const doc = new DeviceData(data);
    await doc.save();

    // Emit real-time data to connected clients via Socket.IO
    const io = req.app.get('io');
    if (io) {
      io.emit('deviceData', {
        deviceId: data.deviceId,
        data: {
          sensors: data.sensors,
          gps: data.gps,
          receivedAt: new Date().toISOString()
        }
      });
    }

    // response
    res.json({ status: "ok", savedId: doc._id });

  } catch (err) {
    console.error("Error in /api/devices/data:", err);
    res.status(500).json({ error: "server error", details: err.message });
  }
};

// Get list of devices
const getDevices = async (req, res) => {
  try {
    const devices = await Device.find({}, 'deviceId firmware lastSeen');
    res.json(devices);
  } catch (err) {
    console.error("Error fetching devices:", err);
    res.status(500).json({ error: "server error", details: err.message });
  }
};

// Get device data with time range
const getDeviceData = async (req, res) => {
  try {
    const { id } = req.params;
    const { from, to } = req.query;
    
    const query = { deviceId: id };
    
    if (from || to) {
      query.receivedAt = {};
      if (from) query.receivedAt.$gte = new Date(from);
      if (to) query.receivedAt.$lte = new Date(to);
    }
    
    const data = await DeviceData.find(query).sort({ receivedAt: -1 }).limit(1000);
    res.json(data);
  } catch (err) {
    console.error("Error fetching device data:", err);
    res.status(500).json({ error: "server error", details: err.message });
  }
};

// Create a new device (admin only)
const createDevice = async (req, res) => {
  try {
    // For JSON requests, req.body is already parsed
    const { deviceId } = req.body;
    
    // Check if device already exists
    const existingDevice = await Device.findOne({ deviceId });
    if (existingDevice) {
      return res.status(400).json({ error: "Device already exists" });
    }
    
    // Create new device with hashed secret
    const secretHash = crypto.createHmac('sha256', DEVICE_SECRET)
      .update(deviceId)
      .digest('hex');
    
    const device = new Device({
      deviceId,
      secretHash
    });
    
    await device.save();
    res.status(201).json({ 
      status: "ok", 
      deviceId: device.deviceId,
      secret: secretHash // In production, this should be sent securely to the device only
    });
  } catch (err) {
    console.error("Error creating device:", err);
    res.status(500).json({ error: "server error", details: err.message });
  }
};

module.exports = {
  receiveDeviceData,
  getDevices,
  getDeviceData,
  createDevice
};
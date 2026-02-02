const axios = require('axios');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// Generate a JWT token for testing (this mimics what would happen during login)
const generateTestToken = (userId, role, organization) => {
  return jwt.sign(
    { 
      userId, 
      role,
      organization
    }, 
    process.env.JWT_SECRET,
    { expiresIn: '1h' }
  );
};

// Test the dashboard trends endpoint
const testDashboardTrends = async () => {
  try {
    // Test as government user (can see all data)
    console.log('--- Testing Trends as Government User ---');
    const govToken = generateTestToken('69356220388d46fdb2dc677b', 'government', null);
    
    const govResponse = await axios.get('http://localhost:5000/api/dashboard/trends?range=week', {
      headers: {
        'Authorization': `Bearer ${govToken}`
      }
    });
    
    console.log('Government user trends response:');
    console.log(JSON.stringify(govResponse.data, null, 2));
    
  } catch (error) {
    console.error('Error testing dashboard trends:', error.response ? error.response.data : error.message);
  }
};

testDashboardTrends();
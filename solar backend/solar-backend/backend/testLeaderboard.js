const axios = require('axios');
const jwt = require('jsonwebtoken');
require('dotenv').config();

// Generate a JWT token for testing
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

// Test the leaderboard endpoint
const testLeaderboard = async () => {
  try {
    // Test as government user (can see all data)
    console.log('--- Testing Leaderboard as Government User ---');
    const govToken = generateTestToken('69356220388d46fdb2dc677b', 'government', null);
    
    const govResponse = await axios.get('http://localhost:5000/api/community/leaderboard', {
      headers: {
        'Authorization': `Bearer ${govToken}`
      }
    });
    
    console.log('Government user leaderboard response:');
    console.log(JSON.stringify(govResponse.data, null, 2));
    
    // Test as school user (can see only their data)
    console.log('\n--- Testing Leaderboard as School User ---');
    const schoolToken = generateTestToken('69356221388d46fdb2dc677f', 'school', '69356220388d46fdb2dc6775');
    
    const schoolResponse = await axios.get('http://localhost:5000/api/community/leaderboard', {
      headers: {
        'Authorization': `Bearer ${schoolToken}`
      }
    });
    
    console.log('School user leaderboard response:');
    console.log(JSON.stringify(schoolResponse.data, null, 2));
    
  } catch (error) {
    console.error('Error testing leaderboard:', error.response ? error.response.data : error.message);
  }
};

testLeaderboard();
const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000';

async function testInvalidLogin() {
  try {
    console.log('Testing invalid login credentials...\n');
    
    // Try to login with invalid credentials
    await axios.post(`${API_BASE_URL}/api/auth/login`, {
      email: 'invalid@powertrack.com',
      password: 'wrongpassword'
    });
    
    console.log('ERROR: Login should have failed with invalid credentials!');
  } catch (error) {
    if (error.response && error.response.status === 401) {
      console.log('Login correctly rejected with invalid credentials');
      console.log('Response:', error.response.data);
    } else {
      console.log('Unexpected error:', error.message);
    }
  }
  
  try {
    console.log('\nTesting login with wrong password...\n');
    
    // Try to login with wrong password
    await axios.post(`${API_BASE_URL}/api/auth/login`, {
      email: 'school@powertrack.com',
      password: 'wrongpassword'
    });
    
    console.log('ERROR: Login should have failed with wrong password!');
  } catch (error) {
    if (error.response && error.response.status === 401) {
      console.log('Login correctly rejected with wrong password');
      console.log('Response:', error.response.data);
    } else {
      console.log('Unexpected error:', error.message);
    }
  }
}

testInvalidLogin();
const axios = require('axios');

const API_BASE_URL = 'http://127.0.0.1:5000';

async function testLogin() {
  try {
    console.log('Testing login for School/SME user...\n');
    
    // Login with School/SME user
    const loginResponse = await axios.post(`${API_BASE_URL}/api/auth/login`, {
      email: 'school@powertrack.com',
      password: 'schoolpassword123'
    });
    
    console.log('Login successful!');
    console.log('User:', loginResponse.data.user);
    console.log('Access token received:', !!loginResponse.data.accessToken);
    
    console.log('\nTesting login for Government user...\n');
    
    // Login with Government user
    const govLoginResponse = await axios.post(`${API_BASE_URL}/api/auth/login`, {
      email: 'gov@powertrack.com',
      password: 'govpassword123'
    });
    
    console.log('Government login successful!');
    console.log('User:', govLoginResponse.data.user);
    console.log('Access token received:', !!govLoginResponse.data.accessToken);
    
    console.log('\nTesting login for Technician user...\n');
    
    // Login with Technician user
    const techLoginResponse = await axios.post(`${API_BASE_URL}/api/auth/login`, {
      email: 'tech@powertrack.com',
      password: 'techpassword123'
    });
    
    console.log('Technician login successful!');
    console.log('User:', techLoginResponse.data.user);
    console.log('Access token received:', !!techLoginResponse.data.accessToken);
    
  } catch (error) {
    console.error('Error:', error.response ? error.response.data : error.message);
  }
}

testLogin();
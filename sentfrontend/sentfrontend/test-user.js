const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000';

async function testUser() {
  try {
    console.log('Registering user...');
    
    // Register user
    const registerResponse = await axios.post(`${API_BASE_URL}/api/auth/register`, {
      name: 'Soumil Gandhi',
      email: 'gandhisoumil@gmail.com',
      password: 'pass and g',
      role: 'school',
      organization: 'Test School'
    });
    
    console.log('Registration successful:', registerResponse.data.user);
    
    // Login user
    console.log('\nLogging in...');
    const loginResponse = await axios.post(`${API_BASE_URL}/api/auth/login`, {
      email: 'gandhisoumil@gmail.com',
      password: 'pass and g'
    });
    
    console.log('Login successful:', loginResponse.data.user);
    console.log('Access token received:', !!loginResponse.data.accessToken);
    
  } catch (error) {
    console.error('Error:', error.response ? error.response.data : error.message);
  }
}

testUser();
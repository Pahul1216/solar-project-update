const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000';

async function createUsers() {
  try {
    console.log('Creating users for all roles...\n');
    
    // Create Government Official
    console.log('1. Creating Government Official...');
    const govResponse = await axios.post(`${API_BASE_URL}/api/auth/register`, {
      name: 'Gov Official',
      email: 'gov@powertrack.com',
      password: 'govpassword123',
      role: 'government'
    });
    console.log('Government Official created:', govResponse.data.user.email);
    
    // Create Technician
    console.log('\n2. Creating Technician...');
    const techResponse = await axios.post(`${API_BASE_URL}/api/auth/register`, {
      name: 'Tech Worker',
      email: 'tech@powertrack.com',
      password: 'techpassword123',
      role: 'technician'
    });
    console.log('Technician created:', techResponse.data.user.email);
    
    // Create School/SME
    console.log('\n3. Creating School/SME...');
    const schoolResponse = await axios.post(`${API_BASE_URL}/api/auth/register`, {
      name: 'Green School',
      email: 'school@powertrack.com',
      password: 'schoolpassword123',
      role: 'school',
      organization: 'Green Valley School'
    });
    console.log('School/SME created:', schoolResponse.data.user.email);
    
    console.log('\nAll users created successfully!');
    console.log('\n--- LOGIN CREDENTIALS ---');
    console.log('Government Official:');
    console.log('  Email: gov@powertrack.com');
    console.log('  Password: govpassword123');
    console.log('\nTechnician:');
    console.log('  Email: tech@powertrack.com');
    console.log('  Password: techpassword123');
    console.log('\nSchool/SME:');
    console.log('  Email: school@powertrack.com');
    console.log('  Password: schoolpassword123');
    console.log('------------------------\n');
    
  } catch (error) {
    console.error('Error creating users:', error.response ? error.response.data : error.message);
  }
}

createUsers();
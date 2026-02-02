// Simple debug script to test authentication flow
console.log('Debug script loaded');

// Check if localStorage is working
try {
  localStorage.setItem('debug_test', 'test_value');
  const value = localStorage.getItem('debug_test');
  console.log('LocalStorage working:', value === 'test_value');
  localStorage.removeItem('debug_test');
} catch (e) {
  console.error('LocalStorage error:', e);
}

// Check if we can access the API
fetch('http://localhost:5000/api/health')
  .then(response => {
    console.log('API health check response:', response.status);
    return response.json();
  })
  .then(data => {
    console.log('API health check data:', data);
  })
  .catch(error => {
    console.error('API health check error:', error);
  });

// Check if we can access the login endpoint
fetch('http://localhost:5000/api/auth/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'school@powertrack.com',
    password: 'schoolpassword123'
  })
})
  .then(response => {
    console.log('Login request response:', response.status);
    return response.json();
  })
  .then(data => {
    console.log('Login response data:', data);
  })
  .catch(error => {
    console.error('Login request error:', error);
  });
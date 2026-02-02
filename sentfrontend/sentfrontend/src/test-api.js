// Simple test to verify frontend-backend communication
const testApiConnection = async () => {
  try {
    const response = await fetch('http://localhost:5000/');
    const data = await response.json();
    console.log('API Connection Test:', data);
    return data;
  } catch (error) {
    console.error('API Connection Test Failed:', error);
    return { error: error.message };
  }
};

// Run the test
testApiConnection();
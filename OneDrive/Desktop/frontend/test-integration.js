// Simple integration test to verify frontend-backend communication
const fetch = require('node-fetch');

async function testIntegration() {
  console.log('Testing frontend-backend integration...');
  
  try {
    // Test health check endpoint
    console.log('\n1. Testing health check endpoint...');
    const healthResponse = await fetch('http://localhost:5000/health');
    const healthData = await healthResponse.json();
    console.log('Health check response:', healthData);
    
    // Test authentication endpoint (with provided token)
    console.log('\n2. Testing authentication with provided token...');
    const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJsYXNpMjJjc0BjbXJpdC5hYy5pbiIsImV4cCI6MTc1NjA5NTExMywiaWF0IjoxNzU2MDk0MjEzLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZjg0M2U5MjUtMjhkMC00Y2M1LTk2NmMtMmI1YTQ1NmEyYTBmIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoibGF2YW55YSBzaW5naCIsInN1YiI6IjE0NDY2Y2FlLTgzYzAtNGYxOS05YjczLWRiNGVhYjFiYTUxYiJ9LCJlbWFpbCI6Imxhc2kyMmNzQGNtcml0LmFjLmluIiwibmFtZSI6ImxhdmFueWEgc2luZ2giLCJyb2xsTm8iOiIxY3IyMmNzMDg4IiwiYWNjZXNzQ29kZSI6InlVVlFYSyIsImNsaWVudElEIjoiMTQ0NjZjYWUtODNjMC00ZjE5LTliNzMt极狐GitLab 让创新发生YiU2VjcmV0IjoibVlkdGRXbWNCYWV1eXRIQiJ9.zypKptkt极狐GitLab 让创新发生fzMfM7ZSogDNQVxsn3d7FFsp7LdD_aN0";
    
    // Test getting all URLs (requires authentication)
    console.log('\n3. Testing GET /shorturls (requires auth)...');
    try {
      const urlsResponse = await fetch('http://localhost:5000/shorturls', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });
      
      if (urlsResponse.ok) {
        const urlsData = await urlsResponse.json();
        console.log('GET /shorturls response:', urlsData);
      } else {
        console.log('GET /shorturls failed with status:', urlsResponse.status);
        const errorText = await urlsResponse.text();
        console.log('Error details:', errorText);
      }
    } catch (error) {
      console.log('GET /shorturls error:', error.message);
    }
    
    console.log('\n✅ Integration test completed!');
    
  } catch (error) {
    console.error('❌ Integration test failed:', error.message);
  }
}

testIntegration();

const fetch = require('node-fetch');

const API_BASE_URL = 'http://localhost:5000';
const TEST_TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJsYXNpMjJjc0BjbXJpdC5hYy5pbiIsImV4cCI6MTc1NjA5NTExMywiaWF0IjoxNzU2MDk0MjEzLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZjg0M2U5MjUtMjhkMC00Y2M1LTk2NmMtMmI1YTQ1NmEyYTBmIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoibGF2YW55YSBzaW5naCIsInN1YiI6IjE0NDY2Y2FlLTgzYzAtNGYxOS05YjczLWRiNGVhYjFiYTUxYiJ9LCJlbWFpbCI6Imxhc2kyMmNzQGNtcml0LmFjLmluIiwibmFtZSI6ImxhdmFueWEgc2luZ2giLCJyb2xsTm8iOiIxY3IyMmNzMDg4IiwiYWNjZXNzQ29kZSI6InlVVlFYSyIsImNsaWVudElEIjoiMTQ0NjZjYWUtODNjMC00ZjE5LTliNzMtZGI0ZWFiMWJhNTFiIiwiY2xpZW50U2VjcmV0IjoibVlkdGRXbWNCYWV1eXRIQiJ9.zypKptktYtJfzMfM7ZSogDNQVxsn3d7FFsp7LdD_aN0";

async function testAuthentication() {
  console.log('🔐 Testing Authentication Integration...\n');

  try {
    // Test 1: Health Check (no auth required)
    console.log('1. Testing Health Check (no auth required)...');
    const healthResponse = await fetch(`${API_BASE_URL}/health`);
    if (healthResponse.ok) {
      const healthData = await healthResponse.json();
      console.log('✅ Health Check Passed:', healthData);
    } else {
      console.log('❌ Health Check Failed');
      return false;
    }

    // Test 2: Try to access protected endpoint without token
    console.log('\n2. Testing Protected Endpoint without Token...');
    const noAuthResponse = await fetch(`${API_BASE_URL}/shorturls`, {
      method: 'GET'
    });
    
    if (noAuthResponse.status === 401) {
      console.log('✅ Authentication Required - Correctly blocked without token');
    } else {
      console.log('❌ Authentication not enforced properly');
      return false;
    }

    // Test 3: Create URL with valid token
    console.log('\n3. Testing URL Creation with Valid Token...');
    const createResponse = await fetch(`${API_BASE_URL}/shorturls`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${TEST_TOKEN}`
      },
      body: JSON.stringify({
        url: 'https://example.com',
        validity: 60,
        shortcode: 'authtest'
      })
    });

    if (createResponse.ok) {
      const createData = await createResponse.json();
      console.log('✅ URL Creation with Auth Passed:', createData);
      
      // Test 4: Get URLs with valid token
      console.log('\n4. Testing Get URLs with Valid Token...');
      const getUrlsResponse = await fetch(`${API_BASE_URL}/shorturls`, {
        method: 'GET',
        headers: {
          'Authorization': `Bearer ${TEST_TOKEN}`
        }
      });
      
      if (getUrlsResponse.ok) {
        const urlsData = await getUrlsResponse.json();
        console.log('✅ Get URLs with Auth Passed:', {
          count: urlsData.length,
          urls: urlsData.map(u => ({ shortcode: u.shortcode, createdBy: u.createdBy }))
        });
      } else {
        console.log('❌ Get URLs with Auth Failed');
      }

    } else {
      const errorData = await createResponse.json();
      console.log('❌ URL Creation with Auth Failed:', errorData);
      return false;
    }

    console.log('\n🎉 All Authentication Tests Passed!');
    console.log('\n📋 Token Information:');
    console.log('   - User: Lavanya Singh');
    console.log('   - Email: lasi22cs@cmit.ac.in');
    console.log('   - Roll No: 1cr22cs088');
    console.log('   - Expires: 2025-08-25');
    
    return true;

  } catch (error) {
    console.log('❌ Authentication Test Failed:', error.message);
    console.log('\n💡 Make sure the backend server is running:');
    console.log('   cd backend && node server.js');
    return false;
  }
}

async function runAuthTests() {
  console.log('🚀 URL Shortener Authentication Test Suite\n');
  console.log('=' .repeat(60));

  const authTest = await testAuthentication();

  console.log('\n' + '=' .repeat(60));
  console.log('📊 Test Results:');
  console.log(`   Authentication: ${authTest ? '✅ PASS' : '❌ FAIL'}`);

  if (authTest) {
    console.log('\n🎉 Authentication integration is working correctly!');
    console.log('\n📋 Next steps:');
    console.log('   1. Start the frontend: npm start');
    console.log('   2. Open http://localhost:3000');
    console.log('   3. Click "Login with Provided Token"');
    console.log('   4. Test URL shortening and statistics');
  } else {
    console.log('\n⚠️  Authentication tests failed. Please check the setup.');
  }
}

// Run tests if this file is executed directly
if (require.main === module) {
  runAuthTests().catch(console.error);
}

module.exports = { testAuthentication };

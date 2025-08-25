const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up URL Shortener Backend...');

// Check if backend directory exists
const backendDir = path.join(__dirname, 'backend');
if (!fs.existsSync(backendDir)) {
  console.error('❌ Backend directory not found!');
  process.exit(1);
}

try {
  // Install backend dependencies
  console.log('📦 Installing backend dependencies...');
  execSync('npm install', { cwd: backendDir, stdio: 'inherit' });
  
  console.log('✅ Backend setup complete!');
  console.log('📋 To start the backend server:');
  console.log('   cd backend');
  console.log('   npm start');
  console.log('   or');
  console.log('   cd backend');
  console.log('   npm run dev (for development)');
  
} catch (error) {
  console.error('❌ Backend setup failed:', error.message);
  process.exit(1);
}

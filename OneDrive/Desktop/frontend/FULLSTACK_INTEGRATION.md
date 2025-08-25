# Full-Stack URL Shortener Integration Guide

This document outlines the complete integration of the React frontend with a Node.js/Express backend microservice.

## 🏗️ Architecture Overview

```
┌─────────────────┐    HTTP Requests    ┌─────────────────┐
│   React Frontend │ ◄─────────────────► │ Express Backend  │
│  (Port 3000)    │                     │  (Port 5000)    │
└─────────────────┘                     └─────────────────┘
         │                                        │
         │                                        │
         ▼                                        ▼
┌─────────────────┐                     ┌─────────────────┐
│  localStorage    │                     │  In-Memory Store│
│   (Fallback)    │                     │  (Primary)      │
└─────────────────┘                     └─────────────────┘
```

## 📁 Project Structure

```
url-shortener/
├── src/                          # React Frontend
│   ├── components/
│   │   ├── URLShortener.js       # URL shortening form
│   │   └── URLStatistics.js      # Statistics display
│   ├── services/
│   │   └── api.js               # API service layer
│   ├── config.js                # Configuration
│   └── App.js                   # Main app with routing
├── backend/                      # Express Backend
│   ├── package.json             # Backend dependencies
│   └── server.js                # Express server
├── setup-backend.js             # Backend setup script
├── start-fullstack.js           # Full-stack startup script
└── package.json                 # Frontend dependencies
```

## 🚀 Quick Start

### 1. Setup Backend
```bash
npm run setup-backend
```

### 2. Start Full-Stack Application
```bash
npm run dev
# or
npm run start-fullstack
```

### 3. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000
- **Health Check**: http://localhost:5000/health

## 🔧 Backend API Endpoints

### POST /shorturls
Creates a new shortened URL.

**Request Body:**
```json
{
  "url": "https://example.com",
  "validity": 60,
  "shortcode": "abc123"
}
```

**Response (201):**
```json
{
  "shortlink": "http://localhost:5000/abc123",
  "expiry": "2024-01-01T12:30:00.000Z",
  "originalURL": "https://example.com",
  "shortcode": "abc123"
}
```

### GET /shorturls
Retrieves all shortened URLs with statistics.

**Response (200):**
```json
[
  {
    "id": "1234567890",
    "originalURL": "https://example.com",
    "shortcode": "abc123",
    "shortenedURL": "http://localhost:5000/abc123",
    "createdAt": "2024-01-01T12:00:00.000Z",
    "expiryDate": "2024-01-01T12:30:00.000Z",
    "clickCount": 5,
    "clicks": [...]
  }
]
```

### GET /shorturls/:shortcode
Retrieves statistics for a specific shortcode.

**Response (200):**
```json
{
  "id": "1234567890",
  "originalURL": "https://example.com",
  "shortcode": "abc123",
  "shortenedURL": "http://localhost:5000/abc123",
  "createdAt": "2024-01-01T12:00:00.000Z",
  "expiryDate": "2024-01-01T12:30:00.000Z",
  "clickCount": 5,
  "clicks": [
    {
      "timestamp": "2024-01-01T12:15:00.000Z",
      "source": "Direct",
      "location": "192.168.1.1",
      "userAgent": "Mozilla/5.0..."
    }
  ]
}
```

### GET /:shortcode
Handles URL redirection and click tracking.

**Response:** Redirects to original URL (302) or error page.

### GET /health
Health check endpoint.

**Response (200):**
```json
{
  "status": "OK",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

## 🔄 Frontend-Backend Integration

### API Service Layer
The frontend uses a centralized API service (`src/services/api.js`) that:

- Handles all HTTP requests to the backend
- Provides error handling and fallback mechanisms
- Manages request/response formatting
- Supports environment-based configuration

### Fallback Mechanism
The application includes a robust fallback system:

1. **Primary**: Backend API for all operations
2. **Fallback**: localStorage for data persistence if backend is unavailable
3. **Graceful Degradation**: Frontend continues to work even if backend is down

### Data Flow

#### URL Creation Flow:
```
1. User submits form → Frontend validation
2. Frontend → POST /shorturls
3. Backend → Validate & store URL
4. Backend → Return shortlink
5. Frontend → Update UI & localStorage (fallback)
```

#### URL Redirection Flow:
```
1. User clicks shortlink → Frontend route handler
2. Frontend → Redirect to backend
3. Backend → Record click & redirect to original URL
4. Backend → Track analytics
```

#### Statistics Flow:
```
1. User visits statistics page → Frontend loads
2. Frontend → GET /shorturls
3. Backend → Return all URLs with stats
4. Frontend → Display statistics
```

## 🛡️ Security Features

### Backend Security:
- **Helmet.js**: Security headers
- **CORS**: Configured for frontend origin
- **Rate Limiting**: 100 requests per 15 minutes
- **Input Validation**: URL and shortcode validation
- **Error Handling**: Comprehensive error responses

### Frontend Security:
- **Input Sanitization**: Client-side validation
- **Error Boundaries**: Graceful error handling
- **Secure Redirects**: Backend handles all redirects

## 🔧 Configuration

### Environment Variables:
```bash
# Frontend (.env)
REACT_APP_API_URL=http://localhost:5000
REACT_APP_FRONTEND_URL=http://localhost:3000

# Backend (server.js)
PORT=5000
```

### Configuration File (`src/config.js`):
```javascript
const config = {
  API_BASE_URL: process.env.REACT_APP_API_URL || 'http://localhost:5000',
  FRONTEND_URL: process.env.REACT_APP_FRONTEND_URL || 'http://localhost:3000',
  DEFAULT_VALIDITY_MINUTES: 30,
  MAX_CONCURRENT_URLS: 5
};
```

## 📊 Data Storage

### Backend Storage:
- **Primary**: In-memory Map objects
- **URL Store**: Maps shortcodes to URL data
- **Stats Store**: Maps shortcodes to click statistics
- **Production**: Should use database (MongoDB, PostgreSQL, etc.)

### Frontend Storage:
- **Fallback**: localStorage for offline functionality
- **State Management**: React hooks (useState, useEffect)
- **Caching**: API responses cached in component state

## 🚀 Deployment Considerations

### Backend Deployment:
1. **Environment**: Node.js runtime
2. **Process Manager**: PM2 or similar
3. **Database**: Replace in-memory storage with database
4. **CORS**: Update origins for production domain
5. **SSL**: HTTPS for secure redirects

### Frontend Deployment:
1. **Build**: `npm run build`
2. **Static Hosting**: Netlify, Vercel, or similar
3. **Environment**: Update API_BASE_URL for production
4. **CDN**: For global performance

### Full-Stack Deployment:
1. **Containerization**: Docker for both services
2. **Orchestration**: Docker Compose or Kubernetes
3. **Load Balancer**: For high availability
4. **Monitoring**: Health checks and logging

## 🔍 Testing

### Backend Testing:
```bash
# Test health endpoint
curl http://localhost:5000/health

# Test URL creation
curl -X POST http://localhost:5000/shorturls \
  -H "Content-Type: application/json" \
  -d '{"url": "https://example.com"}'

# Test redirection
curl -I http://localhost:5000/abc123
```

### Frontend Testing:
```bash
# Start frontend only
npm start

# Test API integration
# Open browser and create URLs
# Check network tab for API calls
```

## 🐛 Troubleshooting

### Common Issues:

1. **CORS Errors**: Ensure backend CORS is configured for frontend origin
2. **Port Conflicts**: Check if ports 3000 and 5000 are available
3. **API Connection**: Verify backend is running and accessible
4. **Environment Variables**: Check .env file and config.js

### Debug Mode:
```bash
# Backend with logging
cd backend && npm run dev

# Frontend with detailed errors
REACT_APP_DEBUG=true npm start
```

## 📈 Performance Optimization

### Backend Optimizations:
- **Caching**: Redis for frequently accessed data
- **Database Indexing**: For shortcode lookups
- **Connection Pooling**: For database connections
- **Compression**: gzip responses

### Frontend Optimizations:
- **Code Splitting**: React.lazy for route-based splitting
- **Memoization**: React.memo for expensive components
- **Bundle Optimization**: Tree shaking and minification
- **CDN**: Static asset delivery

This integration provides a robust, scalable foundation for the URL shortener application with proper separation of concerns, error handling, and deployment readiness.

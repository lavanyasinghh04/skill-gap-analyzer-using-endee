# Logging Middleware

This folder contains the logging middleware implementation for both the backend and frontend of the URL Shortener application.

## Backend Logging Middleware
- **File**: `../backend/middleware/loggingMiddleware.js`
- **Functionality**: 
  - Handles authentication with the evaluation service
  - Sends logs to `http://20.244.56.144/evaluation-service/logs`
  - Includes token management and automatic token refresh

## Frontend Logging Service
- **File**: `../src/services/loggingService.js`
- **Functionality**:
  - Provides logging capabilities for frontend components
  - Integrates with the same evaluation service API
  - Handles authentication and token management

## Usage
Both logging implementations use the same authentication credentials:
- Client ID: `14466cae-83c0-4f19-9b73-db4eab1ba51b`
- Client Secret: `mYdtdWmcBaeuytHB`

Logs are sent with the following structure:
```json
{
  "stack": "backend" | "frontend",
  "level": "debug" | "info" | "warn" | "error" | "fatal",
  "package": "middleware" | "controller" | "service" | "component" | "api",
  "message": "descriptive log message"
}
```

## Integration
The logging middleware is integrated into:
- Backend API endpoints (`../backend/server.js`)
- Frontend components (`../src/components/AuthManager.js`, `../src/components/URLShortener.js`, `../src/components/URLStatistics.js`)

# URL Shortener - Design Document

## Architecture Overview

The URL Shortener is a single-page React application built with a component-based architecture. The application runs entirely on the client-side with data persistence handled through browser localStorage.

## Technology Stack

- **Frontend Framework**: React 18.2.0
- **Routing**: React Router DOM 6.3.0
- **Styling**: Native CSS (no frameworks)
- **State Management**: React Hooks (useState, useEffect)
- **Data Persistence**: Browser localStorage
- **Build Tool**: Create React App

## Component Architecture

### Core Components

1. **App.js** - Main application component with routing setup
2. **URLShortener.js** - URL shortening form and logic
3. **URLStatistics.js** - Statistics display and URL management
4. **URLRedirect** - URL redirection handler (embedded in App.js)

### Component Hierarchy

```
App
├── Navigation (Navbar)
├── Routes
    ├── URLShortener
    │   ├── URL Form (multiple instances)
    │   └── Recently Shortened URLs List
    ├── URLStatistics
    │   ├── Summary Statistics
    │   ├── Search Bar
    │   └── URL List with Details
    └── URLRedirect (dynamic route)
```

## Data Model

### URL Object Structure

```javascript
{
  id: "unique_identifier",           // Unique identifier for the URL
  originalURL: "https://...",        // Original long URL
  shortcode: "abc123",               // 6-character alphanumeric code
  shortenedURL: "http://localhost:3000/abc123", // Full shortened URL
  createdAt: "2024-01-01T00:00:00.000Z", // Creation timestamp
  expiryDate: "2024-02-01T00:00:00.000Z", // Optional expiration date
  clickCount: 5,                     // Total number of clicks
  clicks: [                          // Array of click data
    {
      timestamp: "2024-01-01T12:00:00.000Z",
      source: "Direct",              // Referrer information
      location: "Unknown"            // Geolocation (limited by browser)
    }
  ]
}
```

### Form Data Structure

```javascript
{
  originalURL: "",                   // User input for original URL
  validityPeriod: "",                // Optional validity period in days
  preferredShortcode: "",            // Optional custom shortcode
  errors: {}                         // Validation error messages
}
```

## Routing Strategy

### Route Configuration

- **`/`** - URL Shortener page (default)
- **`/statistics`** - Statistics and URL management page
- **`/:shortcode`** - Dynamic route for URL redirection

### URL Redirection Logic

1. Extract shortcode from URL parameters
2. Search localStorage for matching URL data
3. Validate URL expiration
4. Record click data (timestamp, source, location)
5. Redirect to original URL using `window.location.replace()`

## State Management

### Local State (useState)

- **URLShortener Component**:
  - `urls`: Array of form data for multiple URL inputs
  - `shortenedURLs`: Array of created shortened URLs
  - `isLoading`: Loading state for form submission

- **URLStatistics Component**:
  - `shortenedURLs`: Array of all shortened URLs
  - `selectedURL`: Currently selected URL for detailed view
  - `searchTerm`: Search filter term

### Persistent State (localStorage)

- **Key**: `'shortenedURLs'`
- **Value**: JSON string of URL objects array
- **Operations**: Read on component mount, write on URL creation/deletion

## Validation Strategy

### URL Validation
- **Pattern**: Must start with `http://` or `https://`
- **Regex**: `/^https?:\/\/.+/`

### Shortcode Validation
- **Pattern**: Alphanumeric characters only
- **Regex**: `/^[a-zA-Z0-9]+$/`
- **Uniqueness**: Check against existing shortcodes

### Validity Period Validation
- **Type**: Positive integer (minutes)
- **Range**: 1 to maximum safe integer
- **Default**: 30 minutes if not specified

## Error Handling

### Client-Side Validation
- Real-time validation with immediate feedback
- Error messages displayed below input fields
- Form submission blocked until all errors resolved

### User Experience Errors
- Clear error messages for invalid inputs
- Confirmation dialogs for destructive actions
- Loading states for async operations

## Security Considerations

### Input Sanitization
- URL validation prevents malicious redirects
- Shortcode validation prevents injection attacks
- HTML escaping in display components

### Data Privacy
- All data stored locally in browser
- No external API calls or data transmission
- User controls all data creation and deletion

## Performance Optimizations

### Rendering Optimization
- Conditional rendering for large lists
- Virtual scrolling for click history (future enhancement)
- Memoization of expensive calculations

### Storage Optimization
- Efficient localStorage usage
- Data cleanup for expired URLs (future enhancement)
- Compression of stored data (future enhancement)

## Responsive Design

### Breakpoint Strategy
- **Desktop**: Full grid layout with side-by-side elements
- **Tablet**: Adjusted grid columns and spacing
- **Mobile**: Single-column layout with stacked elements

### CSS Grid/Flexbox Usage
- CSS Grid for form layouts and statistics cards
- Flexbox for navigation and button groups
- Responsive breakpoints at 768px

## Future Enhancements

### Technical Improvements
- Server-side data persistence
- User authentication system
- API endpoints for programmatic access
- Real-time analytics with WebSocket

### Feature Additions
- QR code generation
- Custom domain support
- Advanced analytics and charts
- Bulk URL import/export
- URL categories and tags

### Performance Enhancements
- Service Worker for offline functionality
- Progressive Web App (PWA) features
- Database integration for larger datasets
- Caching strategies for improved performance

## Testing Strategy

### Unit Testing
- Component rendering tests
- Form validation logic tests
- URL generation algorithm tests

### Integration Testing
- End-to-end URL shortening flow
- Statistics calculation accuracy
- localStorage persistence tests

### User Acceptance Testing
- Cross-browser compatibility
- Mobile device testing
- Accessibility compliance

## Deployment Considerations

### Build Process
- Production build optimization
- Asset compression and minification
- Environment-specific configurations

### Hosting Requirements
- Static file hosting capability
- HTTPS support for secure redirects
- CDN integration for global performance

This design document provides a comprehensive overview of the URL Shortener application's architecture, ensuring maintainability, scalability, and user experience excellence.

import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { log } from './middleware/loggingMiddleware.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(helmet());
app.use(cors({
  origin: 'http://localhost:3000', // Allow only this origin
  credentials: true,
  optionsSuccessStatus: 200 // For legacy browser support
}));
app.use(express.json());

// Authentication middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1]; // Bearer TOKEN

  if (!token) {
    return res.status(401).json({ error: 'Access token required' });
  }

  try {
    // For this demo, we'll just verify the token exists
    // In production, you would verify the JWT signature
    const payload = JSON.parse(Buffer.from(token.split('.')[1], 'base64').toString());
    
    // Check if token is expired
    if (payload.exp * 1000 < Date.now()) {
      return res.status(401).json({ error: 'Token expired' });
    }

    // Add user info to request
    req.user = {
      name: payload.name,
      email: payload.email,
      rollNo: payload.rollNo,
      clientId: payload.clientID
    };

    next();
  } catch (error) {
    return res.status(403).json({ error: 'Invalid token' });
  }
};

// Rate limiting
const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // limit each IP to 100 requests per windowMs
});
app.use(limiter);

// In-memory data store (in production, use a database)
const urlStore = new Map();
const statsStore = new Map();

// Utility functions
const generateShortcode = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < 6; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

const validateURL = (url) => {
  try {
    const urlPattern = /^https?:\/\/.+/;
    return urlPattern.test(url);
  } catch (error) {
    return false;
  }
};

const validateShortcode = (shortcode) => {
  return /^[a-zA-Z0-9]+$/.test(shortcode);
};

const getClientInfo = (req) => {
  return {
    timestamp: new Date().toISOString(),
    source: req.get('Referer') || 'Direct',
    location: req.get('X-Forwarded-For') || req.connection.remoteAddress || 'Unknown',
    userAgent: req.get('User-Agent') || 'Unknown'
  };
};

// API Endpoints

// POST /shorturls - Create shortened URL
app.post('/shorturls', authenticateToken, async (req, res) => {
  try {
    const { url, validity, shortcode } = req.body;

    // Log request received
    await log('backend', 'info', 'route', `Received request to shorten URL: ${url}`);

    // Validate required fields
    if (!url) {
      await log('backend', 'warn', 'route', 'URL is required but not provided');
      return res.status(400).json({ error: 'URL is required' });
    }

    // Validate URL format
    if (!validateURL(url)) {
      await log('backend', 'warn', 'route', `Invalid URL format: ${url}`);
      return res.status(400).json({ error: 'Invalid URL format. Must start with http:// or https://' });
    }

    // Validate shortcode if provided
    if (shortcode && !validateShortcode(shortcode)) {
      await log('backend', 'warn', 'route', `Invalid shortcode format: ${shortcode}`);
      return res.status(400).json({ error: 'Shortcode can only contain letters and numbers' });
    }

    // Check if shortcode is already in use
    let finalShortcode = shortcode;
    if (shortcode && urlStore.has(shortcode)) {
      await log('backend', 'warn', 'route', `Shortcode already in use: ${shortcode}`);
      return res.status(409).json({ error: 'Shortcode is already in use' });
    }

    // Generate unique shortcode if not provided
    if (!finalShortcode) {
      do {
        finalShortcode = generateShortcode();
      } while (urlStore.has(finalShortcode));
      await log('backend', 'info', 'route', `Generated new shortcode: ${finalShortcode}`);
    } else {
      await log('backend', 'info', 'route', `Using provided shortcode: ${finalShortcode}`);
    }

    // Set validity period (default 30 minutes)
    const validityMinutes = validity ? parseInt(validity) : 30;
    const expiryDate = new Date(Date.now() + validityMinutes * 60 * 1000).toISOString();

    // Store URL data
    const urlData = {
      id: Date.now() + Math.random(),
      originalURL: url,
      shortcode: finalShortcode,
      shortenedURL: `http://localhost:${PORT}/${finalShortcode}`,
      createdAt: new Date().toISOString(),
      expiryDate,
      clickCount: 0,
      clicks: [],
      createdBy: req.user.name,
      userEmail: req.user.email,
      userRollNo: req.user.rollNo
    };

    urlStore.set(finalShortcode, urlData);
    statsStore.set(finalShortcode, {
      clickCount: 0,
      clicks: []
    });

    await log('backend', 'info', 'route', `Successfully created shortened URL: ${finalShortcode} for ${url}`);

    // Return success response
    res.status(201).json({
      shortlink: urlData.shortenedURL,
      expiry: expiryDate,
      originalURL: url,
      shortcode: finalShortcode
    });

  } catch (error) {
    await log('backend', 'error', 'route', `Error creating shortened URL: ${error.message}`);
    console.error('Error creating shortened URL:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /shorturls/:shortcode - Get statistics for a shortcode
app.get('/shorturls/:shortcode', authenticateToken, async (req, res) => {
  try {
    const { shortcode } = req.params;

    await log('backend', 'info', 'route', `Request received for statistics of shortcode: ${shortcode}`);

    if (!urlStore.has(shortcode)) {
      await log('backend', 'warn', 'route', `Shortened URL not found: ${shortcode}`);
      return res.status(404).json({ error: 'Shortened URL not found' });
    }

    const urlData = urlStore.get(shortcode);
    const stats = statsStore.get(shortcode);

    await log('backend', 'info', 'route', `Successfully retrieved statistics for shortcode: ${shortcode}`);

    res.status(200).json({
      ...urlData,
      clickCount: stats.clickCount,
      clicks: stats.clicks
    });

  } catch (error) {
    await log('backend', 'error', 'route', `Error retrieving statistics for shortcode ${req.params.shortcode}: ${error.message}`);
    console.error('Error retrieving statistics:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// GET /shorturls - Get all shortened URLs (for frontend statistics page)
app.get('/shorturls', authenticateToken, async (req, res) => {
  try {
    await log('backend', 'info', 'route', 'Request received for all shortened URLs');

    const allURLs = Array.from(urlStore.values()).map(urlData => {
      const stats = statsStore.get(urlData.shortcode);
      return {
        ...urlData,
        clickCount: stats.clickCount,
        clicks: stats.clicks
      };
    });

    await log('backend', 'info', 'route', `Successfully retrieved ${allURLs.length} shortened URLs`);

    res.status(200).json(allURLs);

  } catch (error) {
    await log('backend', 'error', 'route', `Error retrieving all URLs: ${error.message}`);
    console.error('Error retrieving all URLs:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK', timestamp: new Date().toISOString() });
});

// GET /:shortcode - Handle redirection
app.get('/:shortcode', async (req, res) => {
  try {
    const { shortcode } = req.params;

    await log('backend', 'info', 'route', `Redirection request received for shortcode: ${shortcode}`);

    if (!urlStore.has(shortcode)) {
      await log('backend', 'warn', 'route', `Shortened URL not found: ${shortcode}`);
      return res.status(404).json({ error: 'Shortened URL not found' });
    }

    const urlData = urlStore.get(shortcode);
    const stats = statsStore.get(shortcode);

    // Check if URL is expired
    if (new Date() > new Date(urlData.expiryDate)) {
      await log('backend', 'warn', 'route', `Shortened URL expired: ${shortcode}`);
      return res.status(410).json({ error: 'This shortened URL has expired' });
    }

    // Record click
    const clickData = getClientInfo(req);
    stats.clicks.push(clickData);
    stats.clickCount = stats.clicks.length;

    // Update stats store
    statsStore.set(shortcode, stats);

    await log('backend', 'info', 'route', `Redirecting shortcode ${shortcode} to ${urlData.originalURL}`);

    // Redirect to original URL
    res.redirect(urlData.originalURL);

  } catch (error) {
    await log('backend', 'error', 'route', `Error handling redirection for shortcode ${req.params.shortcode}: ${error.message}`);
    console.error('Error handling redirection:', error);
    res.status(500).json({ error: 'Internal server error' });
  }
});

// Start server
app.listen(PORT, () => {
  console.log(`URL Shortener Backend running on port ${PORT}`);
  console.log(`Health check: http://localhost:${PORT}/health`);
});

export default app;

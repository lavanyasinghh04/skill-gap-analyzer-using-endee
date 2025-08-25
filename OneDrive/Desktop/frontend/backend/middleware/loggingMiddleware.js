import fetch from 'node-fetch'; // Ensure this is the correct import for ES modules

let accessToken = null;
let tokenExpired = false;

// Function to get a new access token
const getAccessToken = async () => {
    try {
        const response = await fetch('http://20.244.56.144/evaluation-service/auth', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                email: 'lasi22cs@cmrit.ac.in',
                name: 'lavanya singh',
                rollNo: '1cr22cs088',
                accessCode: 'yUVQXK',
                clientID: '14466cae-83c0-4f19-9b73-db4eab1ba51b',
                clientSecret: 'mYdtdWmcBaeuytHB'
            }),
        });

        if (response.ok) {
            const data = await response.json();
            accessToken = data.access_token;
            tokenExpired = false;
            console.log('Successfully obtained new access token');
            return true;
        } else {
            console.error('Failed to obtain access token:', response.status);
            const errorText = await response.text();
            console.error('Auth error details:', errorText);
            return false;
        }
    } catch (error) {
        console.error('Error obtaining access token:', error.message);
        return false;
    }
};

// Logging function with fallback to console
const log = async (stack, level, packageName, message) => {
    const logEntry = {
        stack: stack.toLowerCase(),
        level: level.toLowerCase(),
        package: packageName.toLowerCase(),
        message: message.toLowerCase(),
    };

    // Always log to console for debugging
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] [${level.toUpperCase()}] [${stack}] [${packageName}]: ${message}`);

    // Try to send to remote logging service if we have a valid token
    if (!accessToken || tokenExpired) {
        const tokenObtained = await getAccessToken();
        if (!tokenObtained) {
            console.log('Using console logging only (could not obtain access token)');
            return;
        }
    }

    try {
        const response = await fetch('http://20.244.56.144/evaluation-service/logs', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${accessToken}`,
            },
            body: JSON.stringify(logEntry),
            timeout: 5000 // 5 second timeout
        });

        if (response.status === 401) {
            tokenExpired = true;
            console.log('Access token expired, will try to refresh on next log');
        } else if (!response.ok) {
            console.error(`Remote logging failed with status: ${response.status}`);
        } else {
            console.log('Log successfully sent to remote service');
        }
    } catch (error) {
        console.error('Remote logging error:', error.message);
    }
};

export { log };

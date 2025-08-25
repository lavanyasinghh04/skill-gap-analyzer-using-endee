import fetch from 'node-fetch';

async function testAuth() {
    try {
        console.log('Testing authentication endpoint...');
        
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

        console.log('Auth response status:', response.status);
        console.log('Auth response headers:', Object.fromEntries(response.headers.entries()));
        
        if (response.ok) {
            const data = await response.json();
            console.log('Auth successful! Token:', data.access_token);
        } else {
            const errorText = await response.text();
            console.log('Auth failed:', errorText);
        }
    } catch (error) {
        console.error('Error testing auth:', error.message);
    }
}

testAuth();

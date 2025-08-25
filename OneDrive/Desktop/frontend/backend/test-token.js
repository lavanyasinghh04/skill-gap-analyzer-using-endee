import fetch from 'node-fetch';

const accessToken = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJsYXNpMjJjc0BjbXJpdC5hYy5pbiIsImV4cCI6MTc1NjA5NTExMywiaWF0IjoxNzU2MDk0MjEzLCJpc3MiOiJBZmZvcmQgTWVkaWNhbCBUZWNobm9sb2dpZXMgUHJpdmF0ZSBMaW1pdGVkIiwianRpIjoiZjg0M2U5MjUtMjhkMC00Y2M1LTk2NmMtMmI1YTQ1NmEyYTBmIiwibG9jYWxlIjoiZW4tSU4iLCJuYW1lIjoibGF2YW55YSBzaW5naCIsInN1YiI6IjE0NDY2Y2FlLTgzYzAtNGYxOS05YjczLWRiNGVhYjFiYTUxYiJ9LCJlbWFpbCI6Imxhc2kyMmNzQGNtcml0LmFjLmluIiwibmFtZSI6ImxhdmFueWEgc2luZ2giLCJyb2xsTm8iOiIxY3IyMmNzMDg4IiwiYWNjZXNzQ29kZSI6InlVVlFYSyIsImNsaWVudElEIjoiMTQ0NjZjYWUtODNjMC00ZjE5LTliNzMtZGI0ZWFiMWJhNTFiIiwiY2xpZW50U2VjcmV0IjoibVlkdGRXbWNCYWV1eXRIQiJ9.zypKptktYtJfzMfM7ZSogDNQVxsn3d7FFsp7LdD_aN0";

async function testToken() {
    try {
        console.log('Testing access token...');
        
        const response = await fetch('http://20.244.56.144/evaluation-service/logs', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${accessToken}`,
            },
            body: JSON.stringify({
                stack: 'test',
                level: 'info',
                package: 'test',
                message: 'test message'
            }),
        });

        console.log('Response status:', response.status);
        console.log('Response headers:', Object.fromEntries(response.headers.entries()));
        
        if (response.status === 401) {
            console.log('Token is invalid or expired');
        } else if (response.ok) {
            console.log('Token is valid!');
        } else {
            console.log('Other error:', response.statusText);
        }
    } catch (error) {
        console.error('Error testing token:', error.message);
    }
}

testToken();

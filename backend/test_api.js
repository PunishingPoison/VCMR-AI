require('dotenv').config();
const axios = require('axios');

async function testApi() {
    console.log('Testing NVIDIA API...');
    const apiKey = process.env.NVIDIA_API_KEY ? process.env.NVIDIA_API_KEY.trim() : "";
    console.log('API Key (first 10 chars):', apiKey.substring(0, 10) + '...');

    try {
        const response = await axios.post(
            'https://integrate.api.nvidia.com/v1/chat/completions',
            {
                model: 'moonshotai/kimi-k2-instruct',
                messages: [{ role: 'user', content: 'Hello' }],
                max_tokens: 16384,
                temperature: 1.00,
                top_p: 1.00,
                stream: false
            },
            {
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Accept': 'application/json',
                    'Content-Type': 'application/json',
                },
            }
        );

        console.log('Success!');
        console.log('Data:', JSON.stringify(response.data, null, 2));
    } catch (error) {
        console.error('Error calling NVIDIA API:');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Headers:', JSON.stringify(error.response.headers));
            console.error('Data:', JSON.stringify(error.response.data));
        } else {
            console.error('Message:', error.message);
        }
    }
}

testApi();

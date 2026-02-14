require('dotenv').config();
const axios = require('axios');

async function listModels() {
    console.log('Listing NVIDIA API Models...');
    const apiKey = process.env.NVIDIA_API_KEY ? process.env.NVIDIA_API_KEY.trim() : "";

    try {
        const response = await axios.get(
            'https://integrate.api.nvidia.com/v1/models',
            {
                headers: {
                    'Authorization': `Bearer ${apiKey}`,
                    'Accept': 'application/json',
                },
            }
        );

        console.log('Success! Models found:', response.data.data.length);
        // Log first few models and check for kimi
        const models = response.data.data.map(m => m.id);
        console.log('Available models (first 5):', models.slice(0, 5));

        const kimi = models.find(m => m.includes('kimi'));
        console.log('Kimi model found:', kimi || 'No');

    } catch (error) {
        console.error('Error listing models:');
        if (error.response) {
            console.error('Status:', error.response.status);
            console.error('Data:', JSON.stringify(error.response.data));
        } else {
            console.error('Message:', error.message);
        }
    }
}

listModels();

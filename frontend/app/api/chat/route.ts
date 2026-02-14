import { NextResponse } from 'next/server';
import axios from 'axios';

export async function POST(req: Request) {
    try {
        const body = await req.json();
        const { message } = body;

        if (!message) {
            return NextResponse.json({ error: 'Message is required' }, { status: 400 });
        }

        const apiKey = process.env.NVIDIA_API_KEY ? process.env.NVIDIA_API_KEY.trim() : "";

        // Log for debugging (will appear in Netlify Function logs)
        console.log("Processing chat request...");

        const response = await axios.post(
            'https://integrate.api.nvidia.com/v1/chat/completions',
            {
                model: 'moonshotai/kimi-k2-instruct',
                messages: [{ role: 'user', content: message }],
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

        return NextResponse.json(response.data);

    } catch (error: any) {
        console.error('Error calling VCMR API:', error.response ? error.response.data : error.message);

        // Return detailed error for debugging
        const errorMessage = error.response?.data || error.message || "Internal Server Error";
        return NextResponse.json({ error: errorMessage }, { status: 500 });
    }
}

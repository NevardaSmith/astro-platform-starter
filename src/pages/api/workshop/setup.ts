import type { APIRoute } from 'astro';
import { getStore } from '@netlify/blobs';

export const POST: APIRoute = async ({ request }) => {
    try {
        const data = await request.json();
        
        const workshopId = `workshop-${Date.now()}-${Math.random().toString(36).substring(7)}`;
        
        const store = getStore('ai-strat-workshops');
        
        await store.setJSON(workshopId, {
            ...data,
            workshopId,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
            pillars: {}
        });
        
        return new Response(
            JSON.stringify({ workshopId }),
            {
                status: 200,
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );
    } catch (error) {
        console.error('Error creating workshop:', error);
        return new Response(
            JSON.stringify({ error: 'Failed to create workshop' }),
            {
                status: 500,
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );
    }
};

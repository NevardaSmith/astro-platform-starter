import type { APIRoute } from 'astro';
import { getStore } from '@netlify/blobs';

export const prerender = false;

export const GET: APIRoute = async ({ params }) => {
    try {
        const workshopId = params.workshopId;
        
        if (!workshopId) {
            return new Response(
                JSON.stringify({ error: 'Workshop ID is required' }),
                {
                    status: 400,
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            );
        }
        
        const store = getStore('ai-strat-workshops');
        const workshop = await store.get(workshopId, { type: 'json' });
        
        if (!workshop) {
            return new Response(
                JSON.stringify({ error: 'Workshop not found' }),
                {
                    status: 404,
                    headers: {
                        'Content-Type': 'application/json'
                    }
                }
            );
        }
        
        return new Response(
            JSON.stringify(workshop),
            {
                status: 200,
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );
    } catch (error) {
        console.error('Error fetching workshop:', error);
        return new Response(
            JSON.stringify({ error: 'Failed to fetch workshop' }),
            {
                status: 500,
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );
    }
};

import type { APIRoute } from 'astro';
import { getStore } from '@netlify/blobs';

export const prerender = false;

export const POST: APIRoute = async ({ params, request }) => {
    try {
        const pillarId = params.pillarId;
        const data = await request.json();
        const { workshopId, responses, completedAt } = data;
        
        if (!workshopId || !pillarId) {
            return new Response(
                JSON.stringify({ error: 'Workshop ID and Pillar ID are required' }),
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
        
        workshop.pillars[pillarId] = {
            responses,
            completedAt,
            status: 'completed'
        };
        
        workshop.updatedAt = new Date().toISOString();
        
        await store.setJSON(workshopId, workshop);
        
        return new Response(
            JSON.stringify({ success: true }),
            {
                status: 200,
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );
    } catch (error) {
        console.error('Error saving pillar responses:', error);
        return new Response(
            JSON.stringify({ error: 'Failed to save responses' }),
            {
                status: 500,
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );
    }
};

export const GET: APIRoute = async ({ params, url }) => {
    try {
        const pillarId = params.pillarId;
        const workshopId = url.searchParams.get('workshopId');
        
        if (!workshopId || !pillarId) {
            return new Response(
                JSON.stringify({ error: 'Workshop ID and Pillar ID are required' }),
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
        
        const pillarData = workshop.pillars?.[pillarId] || null;
        
        return new Response(
            JSON.stringify(pillarData),
            {
                status: 200,
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );
    } catch (error) {
        console.error('Error fetching pillar data:', error);
        return new Response(
            JSON.stringify({ error: 'Failed to fetch pillar data' }),
            {
                status: 500,
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );
    }
};

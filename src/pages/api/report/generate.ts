import type { APIRoute } from 'astro';
import { getStore } from '@netlify/blobs';

export const GET: APIRoute = async ({ url }) => {
    try {
        const workshopId = url.searchParams.get('workshopId');
        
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
        
        const report = generateHTMLReport(workshop);
        
        return new Response(report, {
            status: 200,
            headers: {
                'Content-Type': 'text/html',
                'Content-Disposition': `attachment; filename="ai-strategy-${workshopId}.html"`
            }
        });
    } catch (error) {
        console.error('Error generating report:', error);
        return new Response(
            JSON.stringify({ error: 'Failed to generate report' }),
            {
                status: 500,
                headers: {
                    'Content-Type': 'application/json'
                }
            }
        );
    }
};

function generateHTMLReport(workshop: any): string {
    const pillars = workshop.pillars || {};
    const completedPillars = Object.keys(pillars).filter(
        key => pillars[key]?.status === 'completed'
    );
    
    const pillarNames: Record<string, string> = {
        governance: 'Governance & Risk Management',
        security: 'Security & Privacy',
        data: 'Data & Infrastructure',
        maturity: 'AI Maturity Assessment',
        change: 'Change Management & Adoption',
        talent: 'Talent & Culture Development',
        technology: 'Technology Stack & Tools',
        business: 'Business Objectives Alignment',
        innovation: 'Innovation & R&D',
        vendor: 'Vendor & Ecosystem Strategy',
        measurement: 'Measurement & KPIs',
        roadmap: 'Strategic Roadmap & Execution'
    };
    
    const pillarSections = completedPillars.map(pillarId => {
        const pillarData = pillars[pillarId];
        const responses = pillarData.responses;
        
        const responseItems = Object.keys(responses).map(qId => {
            const answer = Array.isArray(responses[qId]) 
                ? responses[qId].join(', ') 
                : responses[qId];
            return `<div style="margin-bottom: 1rem;">
                <strong style="color: #0A84FF;">${qId}:</strong>
                <p style="margin: 0.5rem 0 0 0; color: #F2F2F7;">${answer}</p>
            </div>`;
        }).join('');
        
        return `
            <section style="margin-bottom: 3rem; page-break-inside: avoid;">
                <h2 style="color: #0A84FF; font-size: 1.5rem; margin-bottom: 1rem; border-bottom: 2px solid #3A3A3C; padding-bottom: 0.5rem;">
                    ${pillarNames[pillarId] || pillarId}
                </h2>
                <div style="background: #2C2C2E; padding: 1.5rem; border-radius: 0.5rem; border: 1px solid #3A3A3C;">
                    ${responseItems}
                </div>
            </section>
        `;
    }).join('');
    
    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>AI Strategic Plan - ${workshop.companyName}</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap');
        
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
            background: #1C1C1E;
            color: #FFFFFF;
            margin: 0;
            padding: 2rem;
            line-height: 1.6;
        }
        
        .container {
            max-width: 1000px;
            margin: 0 auto;
        }
        
        .header {
            text-align: center;
            margin-bottom: 3rem;
            padding: 2rem;
            background: linear-gradient(135deg, #0A84FF 0%, #5AC8FA 100%);
            border-radius: 1rem;
        }
        
        .header h1 {
            margin: 0 0 1rem 0;
            font-size: 2.5rem;
            font-weight: 700;
        }
        
        .header p {
            margin: 0.5rem 0;
            font-size: 1.1rem;
            opacity: 0.95;
        }
        
        .summary {
            background: #2C2C2E;
            padding: 2rem;
            border-radius: 1rem;
            border: 1px solid #3A3A3C;
            margin-bottom: 3rem;
        }
        
        .summary h2 {
            margin-top: 0;
            color: #0A84FF;
        }
        
        .stats {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 1rem;
            margin-top: 1.5rem;
        }
        
        .stat-card {
            background: #1C1C1E;
            padding: 1rem;
            border-radius: 0.5rem;
            border: 1px solid #3A3A3C;
        }
        
        .stat-label {
            color: #F2F2F7;
            font-size: 0.875rem;
            margin-bottom: 0.5rem;
        }
        
        .stat-value {
            font-size: 1.5rem;
            font-weight: 700;
            color: #0A84FF;
        }
        
        .footer {
            text-align: center;
            margin-top: 4rem;
            padding-top: 2rem;
            border-top: 1px solid #3A3A3C;
            color: #F2F2F7;
            font-size: 0.875rem;
        }
        
        @media print {
            body {
                background: white;
                color: black;
            }
            
            .header {
                background: linear-gradient(135deg, #0A84FF 0%, #5AC8FA 100%);
                color: white;
            }
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>AI Strategic Plan</h1>
            <p><strong>${workshop.companyName}</strong></p>
            <p>${workshop.industry} | ${workshop.companySize}</p>
            <p>Generated on ${new Date(workshop.createdAt).toLocaleDateString('en-US', { 
                year: 'numeric', 
                month: 'long', 
                day: 'numeric' 
            })}</p>
        </div>
        
        <div class="summary">
            <h2>Executive Summary</h2>
            <p>This strategic plan captures the AI vision and roadmap for ${workshop.companyName}. 
            The workshop facilitated by ${workshop.facilitatorName} has produced comprehensive 
            insights across ${completedPillars.length} strategic pillars.</p>
            
            <div class="stats">
                <div class="stat-card">
                    <div class="stat-label">Current AI Maturity</div>
                    <div class="stat-value">${workshop.currentAiMaturity || 'N/A'}</div>
                </div>
                <div class="stat-card">
                    <div class="stat-label">Completed Pillars</div>
                    <div class="stat-value">${completedPillars.length} / 12</div>
                </div>
                <div class="stat-card">
                    <div class="stat-label">Focus Areas</div>
                    <div class="stat-value">${workshop.focusAreas?.length || 0}</div>
                </div>
                <div class="stat-card">
                    <div class="stat-label">Participants</div>
                    <div class="stat-value">${workshop.participants || 'N/A'}</div>
                </div>
            </div>
        </div>
        
        ${pillarSections}
        
        <div class="footer">
            <p>Generated by AI Strat Pack</p>
            <p>Transform AI Ambition to Actionable Execution</p>
        </div>
    </div>
</body>
</html>
    `;
    
    return html;
}

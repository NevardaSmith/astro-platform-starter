import { useState } from 'react';

interface PillarCardProps {
    title: string;
    description: string;
    icon: string;
    pillarId: string;
    status: 'not-started' | 'in-progress' | 'completed';
    completionPercentage: number;
    onClick: () => void;
}

export default function PillarCard({ 
    title, 
    description, 
    icon, 
    status, 
    completionPercentage,
    onClick 
}: PillarCardProps) {
    const [isHovered, setIsHovered] = useState(false);

    const statusColors = {
        'not-started': 'bg-gray-600',
        'in-progress': 'bg-[#0A84FF]',
        'completed': 'bg-green-500'
    };

    const statusText = {
        'not-started': 'Not Started',
        'in-progress': 'In Progress',
        'completed': 'Completed'
    };

    return (
        <button
            onClick={onClick}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className={`
                w-full p-6 bg-[#2C2C2E] rounded-xl border transition-all text-left
                ${isHovered ? 'border-[#0A84FF] shadow-lg shadow-[#0A84FF]/20' : 'border-[#3A3A3C]'}
            `}
        >
            <div className="flex items-start justify-between mb-4">
                <div className="text-3xl">{icon}</div>
                <div className={`px-3 py-1 rounded-full text-xs font-medium ${statusColors[status]}`}>
                    {statusText[status]}
                </div>
            </div>
            
            <h3 className="text-lg font-semibold mb-2">{title}</h3>
            <p className="text-[#F2F2F7] text-sm mb-4">{description}</p>
            
            <div className="space-y-2">
                <div className="flex justify-between text-xs text-[#F2F2F7]">
                    <span>Progress</span>
                    <span>{completionPercentage}%</span>
                </div>
                <div className="w-full h-2 bg-[#1C1C1E] rounded-full overflow-hidden">
                    <div 
                        className="h-full bg-[#0A84FF] transition-all duration-500"
                        style={{ width: `${completionPercentage}%` }}
                    />
                </div>
            </div>
        </button>
    );
}

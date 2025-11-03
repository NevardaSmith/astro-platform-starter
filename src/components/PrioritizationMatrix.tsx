import { useState, useEffect } from 'react';

interface Priority {
    id: string;
    title: string;
    description: string;
    priority: number;
}

interface PrioritizationMatrixProps {
    items: Priority[];
    onUpdate: (items: Priority[]) => void;
}

export default function PrioritizationMatrix({ items: initialItems, onUpdate }: PrioritizationMatrixProps) {
    const [items, setItems] = useState(initialItems);
    const [draggedItem, setDraggedItem] = useState<string | null>(null);

    const updatePriority = (itemId: string, newPriority: number) => {
        const updatedItems = items.map(item =>
            item.id === itemId ? { ...item, priority: newPriority } : item
        );
        setItems(updatedItems);
        onUpdate(updatedItems);
    };

    const handleDragStart = (itemId: string) => {
        setDraggedItem(itemId);
    };

    const handleDrop = (targetPriority: number) => {
        if (draggedItem) {
            updatePriority(draggedItem, targetPriority);
            setDraggedItem(null);
        }
    };

    const sortedItems = [...items].sort((a, b) => a.priority - b.priority);

    const priorityLabels = ['Critical', 'High', 'Medium', 'Low'];

    return (
        <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {priorityLabels.map((label, index) => (
                    <div
                        key={index}
                        className="p-4 bg-[#2C2C2E] rounded-xl border border-[#3A3A3C] min-h-[200px]"
                        onDragOver={(e) => e.preventDefault()}
                        onDrop={() => handleDrop(index + 1)}
                    >
                        <h3 className="font-semibold mb-4 text-center">
                            {label}
                        </h3>
                        <div className="space-y-2">
                            {sortedItems
                                .filter(item => item.priority === index + 1)
                                .map(item => (
                                    <div
                                        key={item.id}
                                        draggable
                                        onDragStart={() => handleDragStart(item.id)}
                                        className="p-3 bg-[#1C1C1E] rounded-lg border border-[#3A3A3C] cursor-move hover:border-[#0A84FF] transition-colors"
                                    >
                                        <div className="font-medium text-sm mb-1">{item.title}</div>
                                        <div className="text-xs text-[#F2F2F7]">{item.description}</div>
                                    </div>
                                ))}
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-4 bg-[#2C2C2E] rounded-lg border border-[#3A3A3C]">
                <div className="text-sm text-[#F2F2F7]">
                    💡 Drag and drop items between columns to prioritize
                </div>
            </div>
        </div>
    );
}

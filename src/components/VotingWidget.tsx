import { useState } from 'react';

interface VotingWidgetProps {
    itemId: string;
    itemTitle: string;
    initialVotes: number;
    onVote: (itemId: string, votes: number) => void;
}

export default function VotingWidget({ itemId, itemTitle, initialVotes, onVote }: VotingWidgetProps) {
    const [votes, setVotes] = useState(initialVotes);
    const [hasVoted, setHasVoted] = useState(false);

    const handleVote = (increment: number) => {
        const newVotes = Math.max(0, votes + increment);
        setVotes(newVotes);
        setHasVoted(true);
        onVote(itemId, newVotes);
    };

    return (
        <div className="flex items-center gap-3">
            <button
                onClick={() => handleVote(-1)}
                disabled={votes === 0}
                className="w-8 h-8 flex items-center justify-center bg-[#2C2C2E] rounded-lg hover:bg-[#3A3A3C] disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
            >
                −
            </button>
            <div className="min-w-[3rem] text-center">
                <div className="text-2xl font-bold text-[#0A84FF]">{votes}</div>
                <div className="text-xs text-[#F2F2F7]">votes</div>
            </div>
            <button
                onClick={() => handleVote(1)}
                className="w-8 h-8 flex items-center justify-center bg-[#0A84FF] rounded-lg hover:bg-[#5AC8FA] transition-colors"
            >
                +
            </button>
        </div>
    );
}

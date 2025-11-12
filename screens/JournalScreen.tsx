
import React from 'react';
import type { DreamLog } from '../types';

const mockDreamLogs: DreamLog[] = [
    {
        id: '1',
        date: 'May 23, 2024',
        title: 'Flying over a crystal city',
        description: 'I was soaring through the clouds above a city made entirely of shimmering crystal. The feeling was pure exhilaration...',
        mood: 'Wonder',
    },
    {
        id: '2',
        date: 'May 21, 2024',
        title: 'Lost in a whispering forest',
        description: 'The trees were whispering secrets and I was trying to find my way out. It felt both eerie and strangely calming.',
        mood: 'Anxiety',
    },
    {
        id: '3',
        date: 'May 18, 2024',
        title: 'The endless library',
        description: 'A vast, ancient library where the books whispered secrets instead of being read. Every aisle held a different emotion.',
        mood: 'Anticipation',
    },
];

const MoodIndicator: React.FC<{mood: DreamLog['mood']}> = ({mood}) => {
    const colors = {
        'Anticipation': 'text-yellow-400',
        'Joy': 'text-green-400',
        'Anxiety': 'text-purple-400',
        'Wonder': 'text-cyan-400',
        'Fear': 'text-red-400',
    }
    return <span className={`text-sm font-medium ${colors[mood]}`}>{mood}</span>;
}


const JournalScreen: React.FC = () => {
    return (
        <div className="max-w-lg mx-auto space-y-8 animate-fade-in">
            <h1 className="text-3xl font-bold tracking-tight text-center">Dream Journal</h1>
            
            <div className="bg-black/30 p-4 rounded-xl border border-white/10">
                <h2 className="text-lg font-semibold mb-2 text-gray-200">Your Emotional Trends</h2>
                <p className="text-sm text-gray-400 mb-4">Overall Mood</p>
                <div className="text-3xl font-bold text-yellow-300 mb-2">Mostly Anticipation</div>
                <div className="h-24 opacity-50">
                    {/* Placeholder for graph */}
                     <svg width="100%" height="100%" viewBox="0 0 300 100" preserveAspectRatio="none">
                        <path d="M0,50 C50,20 80,80 150,50 C220,20 250,80 300,50" stroke="url(#gradient)" strokeWidth="2" fill="none" />
                        <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                                <stop offset="0%" style={{stopColor: '#facc15', stopOpacity:1}} />
                                <stop offset="100%" style={{stopColor: '#a78bfa', stopOpacity:1}} />
                            </linearGradient>
                        </defs>
                    </svg>
                </div>
            </div>

            <div className="space-y-4">
                {mockDreamLogs.map((log) => (
                    <div key={log.id} className="bg-black/20 p-4 rounded-lg border border-white/10 backdrop-blur-sm hover:border-purple-500/50 transition-colors">
                        <div className="flex justify-between items-start mb-1">
                            <h3 className="font-bold text-lg text-gray-100">{log.title}</h3>
                            <MoodIndicator mood={log.mood} />
                        </div>
                         <p className="text-xs text-gray-400 mb-2">{log.date}</p>
                        <p className="text-sm text-gray-300 line-clamp-2">{log.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default JournalScreen;

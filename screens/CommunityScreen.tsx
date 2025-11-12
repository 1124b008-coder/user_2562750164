
import React from 'react';
import type { CommunityPost } from '../types';

const mockPosts: CommunityPost[] = [
    {
        id: '1',
        author: { name: 'Serena Willow', avatarUrl: 'https://i.pravatar.cc/150?u=serena' },
        dream: {
            title: 'Floating Through the Cloud City',
            description: 'Last night, I found myself soaring through a city made of clouds, with buildings that shimmered like opals...',
            videoUrl: 'https://picsum.photos/seed/cloudcity/500/281'
        },
        likes: 1200,
        comments: 256,
        tags: ['#lucid', '#flying'],
    },
    {
        id: '2',
        author: { name: 'Jasper Kai', avatarUrl: 'https://i.pravatar.cc/150?u=jasper' },
        dream: {
            title: 'The Whispering Library',
            description: 'A dream about a vast, ancient library where the books whispered secrets instead of being read. Every aisle held a different emotion...',
            videoUrl: 'https://picsum.photos/seed/library/500/281'
        },
        likes: 874,
        comments: 198,
        tags: ['#mystery', '#books'],
    }
];

const CommunityScreen: React.FC = () => {
    return (
        <div className="max-w-lg mx-auto space-y-6 animate-fade-in">
            <h1 className="text-3xl font-bold tracking-tight text-center">Dream Community</h1>
            
            <div className="space-y-6">
                {mockPosts.map(post => (
                    <div key={post.id} className="bg-black/30 rounded-xl border border-white/10 overflow-hidden">
                        <div className="p-4">
                            <div className="flex items-center gap-3 mb-4">
                                <img src={post.author.avatarUrl} alt={post.author.name} className="w-10 h-10 rounded-full" />
                                <div>
                                    <p className="font-semibold text-white">{post.author.name}</p>
                                    <p className="text-xs text-gray-400">Dream Sharer</p>
                                </div>
                            </div>
                            <p className="text-gray-300 mb-3">{post.dream.description}</p>
                            <div className="flex gap-2">
                                {post.tags.map(tag => <span key={tag} className="text-xs text-purple-300 bg-purple-500/20 px-2 py-1 rounded-full">{tag}</span>)}
                            </div>
                        </div>
                        <img src={post.dream.videoUrl} alt={post.dream.title} className="w-full h-auto object-cover" />
                         <div className="flex justify-between items-center p-4 text-gray-400">
                             <div className="flex gap-4">
                                <button className="flex items-center gap-1 hover:text-white transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path d="M2 10.5a1.5 1.5 0 113 0v6a1.5 1.5 0 01-3 0v-6zM6 10.333v5.43a2 2 0 001.106 1.79l.05.025A4 4 0 008.943 18h5.416a2 2 0 001.962-1.608l1.2-6A2 2 0 0015.56 8H12V4a2 2 0 00-2-2 1 1 0 00-1 1v.667a4 4 0 01-.8 2.4L6.8 7.933a4 4 0 00-.8 2.4z" /></svg>
                                    <span className="text-sm">{post.likes > 1000 ? `${(post.likes/1000).toFixed(1)}k` : post.likes}</span>
                                </button>
                                <button className="flex items-center gap-1 hover:text-white transition-colors">
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 01-2-2V5a2 2 0 012-2h12a2 2 0 012 2zM7 8H5v2h2V8zm2 0h2v2H9V8zm6 0h-2v2h2V8z" clipRule="evenodd" /></svg>
                                    <span className="text-sm">{post.comments}</span>
                                </button>
                            </div>
                            <button className="bg-gradient-to-r from-purple-600 to-pink-500 text-white text-sm font-bold py-2 px-4 rounded-full hover:opacity-90 transition-opacity">
                                Comment
                            </button>
                         </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CommunityScreen;

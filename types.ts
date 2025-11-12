
export type View = 'generate' | 'journal' | 'community' | 'profile';

export interface DreamLog {
    id: string;
    date: string;
    title: string;
    description: string;
    mood: 'Anticipation' | 'Joy' | 'Anxiety' | 'Wonder' | 'Fear';
    videoUrl?: string;
    analysis?: string;
}

export interface CommunityPost {
    id: string;
    author: {
        name: string;
        avatarUrl: string;
    };
    dream: {
        title: string;
        description: string;
        videoUrl?: string;
    };
    likes: number;
    comments: number;
    tags: string[];
}

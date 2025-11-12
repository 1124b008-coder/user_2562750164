
import React, { useState } from 'react';
import BottomNav from './components/BottomNav';
import GenerateScreen from './screens/GenerateScreen';
import JournalScreen from './screens/JournalScreen';
import CommunityScreen from './screens/CommunityScreen';
import ProfileScreen from './screens/ProfileScreen';
import type { View } from './types';

const App: React.FC = () => {
    const [activeView, setActiveView] = useState<View>('generate');

    const renderView = () => {
        switch (activeView) {
            case 'journal':
                return <JournalScreen />;
            case 'community':
                return <CommunityScreen />;
            case 'profile':
                return <ProfileScreen />;
            case 'generate':
            default:
                return <GenerateScreen />;
        }
    };

    return (
        <div className="bg-gradient-to-b from-gray-900 via-indigo-950 to-black min-h-screen font-sans text-white antialiased">
            <main className="pb-28 px-4 pt-8">
                {renderView()}
            </main>
            <BottomNav activeView={activeView} setActiveView={setActiveView} />
        </div>
    );
};

export default App;

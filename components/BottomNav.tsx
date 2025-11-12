
import React from 'react';
import type { View } from '../types';
import { GenerateIcon, JournalIcon, CommunityIcon, ProfileIcon } from './icons/NavIcons';

interface BottomNavProps {
    activeView: View;
    setActiveView: (view: View) => void;
}

const NavItem: React.FC<{
    label: string;
    icon: React.ReactNode;
    isActive: boolean;
    onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`flex flex-col items-center justify-center w-1/4 h-full transition-all duration-300 ease-in-out ${isActive ? 'text-white' : 'text-gray-400 hover:text-white'}`}
        >
            <div className={`relative transition-all duration-300 ease-in-out ${isActive ? 'scale-110 -translate-y-1' : ''}`}>
                 {isActive && <div className="absolute -inset-2 bg-purple-500/30 blur-lg rounded-full"></div>}
                {icon}
            </div>
            <span className={`text-xs mt-1 transition-opacity duration-300 ${isActive ? 'opacity-100 font-semibold' : 'opacity-80'}`}>{label}</span>
        </button>
    );
};


const BottomNav: React.FC<BottomNavProps> = ({ activeView, setActiveView }) => {
    const navItems: { view: View; label: string; icon: React.ReactNode }[] = [
        { view: 'generate', label: 'Generate', icon: <GenerateIcon /> },
        { view: 'journal', label: 'Journal', icon: <JournalIcon /> },
        { view: 'community', label: 'Community', icon: <CommunityIcon /> },
        { view: 'profile', label: 'Profile', icon: <ProfileIcon /> },
    ];

    return (
        <nav className="fixed bottom-0 left-0 right-0 h-20 bg-black/30 backdrop-blur-xl border-t border-white/10 z-50">
            <div className="flex justify-around items-center h-full max-w-lg mx-auto">
                {navItems.map((item) => (
                    <NavItem
                        key={item.view}
                        label={item.label}
                        icon={item.icon}
                        isActive={activeView === item.view}
                        onClick={() => setActiveView(item.view)}
                    />
                ))}
            </div>
        </nav>
    );
};

export default BottomNav;

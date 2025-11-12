
import React from 'react';

const ProfileLink: React.FC<{ title: string; subtitle: string }> = ({ title, subtitle }) => (
    <button className="w-full text-left p-4 bg-black/30 rounded-lg border border-white/10 hover:border-purple-500/50 transition-colors flex justify-between items-center">
        <div>
            <h3 className="font-semibold text-white">{title}</h3>
            <p className="text-sm text-gray-400">{subtitle}</p>
        </div>
         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-gray-500" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
        </svg>
    </button>
);


const ProfileScreen: React.FC = () => {
    return (
        <div className="max-w-lg mx-auto space-y-8 animate-fade-in">
            <div className="flex flex-col items-center text-center">
                <div className="relative mb-4">
                    <img src="https://i.pravatar.cc/150?u=lunastardust" alt="LunaStardust" className="w-24 h-24 rounded-full border-4 border-purple-500/50" />
                    <div className="absolute -inset-2 rounded-full border-2 border-purple-500/30 animate-pulse"></div>
                </div>
                <h1 className="text-2xl font-bold">LunaStardust</h1>
                <p className="text-gray-400">Dream Weaver & Night Thinker</p>
                <button className="mt-4 text-sm font-semibold bg-white/10 border border-white/20 px-4 py-2 rounded-full hover:bg-white/20 transition-colors">
                    Edit Profile
                </button>
            </div>

            <div className="space-y-4">
                <ProfileLink title="Your Community Shares" subtitle="Explore your dream patterns" />
                <ProfileLink title="Dream Compendium" subtitle="Meet the characters of your subconscious" />
                <ProfileLink title="Creative Extensions" subtitle="Turn dreams into art" />
                <ProfileLink title="Privacy & Security" subtitle="Manage your data and sharing" />
            </div>
        </div>
    );
};

export default ProfileScreen;

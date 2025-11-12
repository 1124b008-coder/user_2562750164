import React, { useState, useCallback } from 'react';
import { analyzeDream } from '../services/geminiService';

type VisualStyle = 'Realistic' | 'Surrealism' | 'Abstract';
type Atmosphere = 'Calm' | 'Eerie' | 'Sad' | 'Romantic' | 'Chaotic';

const GenerateScreen: React.FC = () => {
    const [prompt, setPrompt] = useState('');
    const [style, setStyle] = useState<VisualStyle>('Surrealism');
    const [atmosphere, setAtmosphere] = useState<Atmosphere>('Calm');
    const [length, setLength] = useState(15);
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<{ videoUrl: string; analysis: string } | null>(null);

    const handleGenerate = useCallback(async () => {
        if (!prompt.trim()) return;
        setIsLoading(true);
        setResult(null);

        const analysis = await analyzeDream(prompt);
        // Mock video generation
        const videoUrl = `https://picsum.photos/seed/${encodeURIComponent(prompt)}/1024/576`;

        setResult({ videoUrl, analysis });
        setIsLoading(false);
    }, [prompt]);

    // FIX: Changed from a const arrow function to a function declaration to fix
    // TypeScript type inference issues with generic components and the `key` prop.
    function OptionButton<T>({ value, selectedValue, setSelected, children }: { value: T, selectedValue: T, setSelected: (value: T) => void, children: React.ReactNode }) {
        return (
            <button
                onClick={() => setSelected(value)}
                className={`px-4 py-2 text-sm rounded-full transition-all duration-300 border ${selectedValue === value ? 'bg-gradient-to-r from-purple-500 to-pink-500 border-transparent text-white shadow-lg' : 'bg-white/10 border-white/20 text-gray-300 hover:bg-white/20'}`}
            >
                {children}
            </button>
        );
    }

    return (
        <div className="max-w-lg mx-auto space-y-8 animate-fade-in">
            <h1 className="text-3xl font-bold text-center tracking-tight bg-clip-text text-transparent bg-gradient-to-br from-white to-purple-300">
                AI Dream Video Generation
            </h1>

            {!result && !isLoading && (
                 <div className="space-y-6">
                    <div>
                        <label htmlFor="dream-prompt" className="block text-sm font-medium text-gray-300 mb-2">Enter Your Dream Prompt</label>
                        <textarea
                            id="dream-prompt"
                            rows={4}
                            value={prompt}
                            onChange={(e) => setPrompt(e.target.value)}
                            className="w-full bg-black/30 border border-white/20 rounded-lg p-3 focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all"
                            placeholder="Describe your dream... floating through a neon-lit forest where the trees sing..."
                        />
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Choose a Visual Style</label>
                        <div className="flex gap-2 flex-wrap">
                            {(['Realistic', 'Surrealism', 'Abstract'] as VisualStyle[]).map(s => <OptionButton key={s} value={s} selectedValue={style} setSelected={setStyle}>{s}</OptionButton>)}
                        </div>
                    </div>
                     <div>
                        <label className="block text-sm font-medium text-gray-300 mb-2">Set the Emotional Atmosphere</label>
                        <div className="flex gap-2 flex-wrap">
                            {(['Calm', 'Eerie', 'Sad', 'Romantic', 'Chaotic'] as Atmosphere[]).map(a => <OptionButton key={a} value={a} selectedValue={atmosphere} setSelected={setAtmosphere}>{a}</OptionButton>)}
                        </div>
                    </div>
                    <div>
                         <label htmlFor="video-length" className="block text-sm font-medium text-gray-300 mb-2">Select Video Length ({length}s)</label>
                         <input type="range" id="video-length" min="5" max="60" step="5" value={length} onChange={(e) => setLength(parseInt(e.target.value))} className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-pink-500" />
                    </div>
                     <button onClick={handleGenerate} disabled={!prompt.trim()} className="w-full text-lg font-bold py-4 px-4 rounded-full bg-gradient-to-r from-purple-600 to-pink-500 hover:from-purple-700 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 shadow-lg hover:shadow-pink-500/50 transform hover:scale-105">
                         Generate Dream
                    </button>
                 </div>
            )}
            
            {isLoading && (
                <div className="flex flex-col items-center justify-center text-center p-8 space-y-4">
                    <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-purple-500"></div>
                    <h2 className="text-xl font-semibold text-gray-200">Generating your dreamscape...</h2>
                    <p className="text-gray-400">The subconscious is a vast ocean. We're diving in for you.</p>
                </div>
            )}

            {result && (
                <div className="space-y-6 animate-fade-in">
                    <div>
                         <h2 className="text-2xl font-bold mb-4">Your Dream Video</h2>
                         <div className="aspect-video bg-gray-800 rounded-lg overflow-hidden border border-white/10">
                            <img src={result.videoUrl} alt="Generated dream video placeholder" className="w-full h-full object-cover"/>
                         </div>
                    </div>
                     <div>
                        <h2 className="text-2xl font-bold mb-4">Dream Interpretation</h2>
                         <div className="prose prose-invert max-w-none bg-black/30 p-4 rounded-lg border border-white/10">
                            <p dangerouslySetInnerHTML={{ __html: result.analysis.replace(/\n/g, '<br />') }} />
                         </div>
                    </div>
                    <button onClick={() => setResult(null)} className="w-full text-lg font-bold py-4 px-4 rounded-full bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 transition-all duration-300 shadow-lg">
                         Create Another Dream
                    </button>
                </div>
            )}
        </div>
    );
};

export default GenerateScreen;
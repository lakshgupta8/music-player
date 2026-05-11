import React, { useState } from 'react';
import { ChevronUp, ChevronDown, Library } from 'lucide-react';
import { useMusic } from '../hooks/useMusic';
import { TRACKS } from '../data/tracks.ts';

const Sidebar: React.FC = () => {
  const { state, selectTrack } = useMusic();
  const [isLibraryOpen, setIsLibraryOpen] = useState(true);

  return (
    <aside className="flex flex-col justify-between bg-bg-sidebar p-8 border-border-warm border-r h-full overflow-hidden">
      <div className="flex flex-col gap-12 overflow-hidden">
        <div className="brand shrink-0">
          <h1 className="font-serif font-normal text-[2.2rem] text-accent leading-tight">Music Player</h1>
        </div>

        <div className="flex flex-col overflow-hidden nav-section">
          <button
            className="flex justify-between items-center bg-[#f2e9df] hover:bg-[#ebdccb] mb-8 p-4 rounded-md w-full text-accent transition-colors cursor-pointer shrink-0"
            onClick={() => setIsLibraryOpen(!isLibraryOpen)}
          >
            <div className="flex items-center gap-3">
              <div className="flex justify-center items-center p-2 border border-accent rounded-sm">
                <Library size={18} />
              </div>
              <span className="font-semibold text-[0.85rem] uppercase tracking-wider">Library</span>
            </div>
            {isLibraryOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
          </button>

          <div className={`flex flex-col gap-6 pl-3 overflow-y-auto transition-all duration-300 scrollbar-hide ${isLibraryOpen ? 'max-h-[1000px] opacity-100' : 'max-h-0 opacity-0 pointer-events-none'}`}>
            {TRACKS.map((track, i) => (
              <div
                key={track.id}
                className="group cursor-pointer shrink-0"
                onClick={() => selectTrack(i)}
              >
                <p className={`text-[0.95rem] font-medium transition-colors ${state.currentTrackIndex === i ? 'text-accent' : 'text-text-primary group-hover:text-accent'}`}>
                  {track.title}
                </p>
                <p className="mt-0.5 text-[0.8rem] text-text-secondary line-clamp-1">{track.artist}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;

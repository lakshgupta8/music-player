import React from 'react';
import { MoreVertical } from 'lucide-react';
import { useMusic } from '../hooks/useMusic';
import { TRACKS } from '../data/tracks.ts';

const Queue: React.FC = () => {
  const { state, selectTrack } = useMusic();

  const upcoming = TRACKS.slice(state.currentTrackIndex + 1);

  return (
    <aside className="flex flex-col p-12 h-full overflow-hidden">
      <div className="flex justify-between items-center mb-10">
        <h3 className="font-serif font-normal text-[1.8rem] text-text-primary italic">Up Next</h3>
        <button className="opacity-50 hover:opacity-100 text-text-secondary transition-opacity">
          <MoreVertical size={24} />
        </button>
      </div>

      <div className="flex flex-col flex-1 gap-8 overflow-y-auto scrollbar-hide">
        {upcoming.length > 0 ? (
          upcoming.map((track) => {
            const originalIndex = TRACKS.findIndex(t => t.id === track.id);
            return (
              <div
                key={track.id}
                className="group flex justify-between items-center cursor-pointer"
                onClick={() => selectTrack(originalIndex)}
              >
                <div className="flex items-center gap-4">
                  <img src={track.coverUrl} alt={track.title} className="shadow-sm group-hover:shadow-md rounded-md w-16 h-16 object-cover transition-shadow" />
                  <div>
                    <p className="font-medium text-[1rem] text-text-primary group-hover:text-accent transition-colors">{track.title}</p>
                    <p className="text-[0.85rem] text-text-secondary line-clamp-1">{track.artist}</p>
                  </div>
                </div>
                <span className="opacity-70 text-[0.9rem] text-text-secondary">{track.duration}</span>
              </div>
            );
          })
        ) : (
          <p className="text-text-secondary text-sm italic">No upcoming tracks</p>
        )}
      </div>
    </aside>
  );
};

export default Queue;

import React from 'react';
import { Play, Pause, SkipBack, SkipForward, Shuffle, Repeat, Volume2 } from 'lucide-react';
import { useMusic } from '../hooks/useMusic';

const NowPlaying: React.FC = () => {
  const {
    state,
    currentTrack,
    togglePlay,
    nextTrack,
    prevTrack,
    seek,
    setVolume,
    toggleShuffle,
    toggleRepeat
  } = useMusic();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleProgressChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    seek(Number(e.target.value));
  };

  const handleVolumeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setVolume(Number(e.target.value));
  };

  return (
    <main className="flex flex-col justify-start items-center bg-bg-main p-10 border-border-warm border-r overflow-y-auto scrollbar-hide">
      <div className="flex justify-center items-center mb-8 w-full max-w-[480px] max-h-[480px] shrink-0">
        <img
          src={currentTrack.coverUrl}
          alt={currentTrack.title}
          className="shadow-[0_32px_64px_rgba(0,0,0,0.15)] rounded-lg w-auto max-w-full h-auto max-h-full object-contain"
        />
      </div>

      <div className="mb-8 w-full max-w-[600px] text-center">
        <h2 className="mb-3 font-serif font-normal text-[2.8rem] text-text-primary wrap-break-word italic leading-[1.1]">
          {currentTrack.title}
        </h2>
        <p className="mx-auto max-w-[80%] font-medium text-[0.95rem] text-accent uppercase leading-relaxed tracking-[0.15em]">
          {currentTrack.artist}
        </p>
      </div>

      <div className="w-full max-w-[450px]">
        <div className="mb-8">
          <input 
            type="range"
            className="custom-range mb-3"
            min={0}
            max={state.duration || 100}
            value={state.currentTime}
            onChange={handleProgressChange}
          />
          <div className="flex justify-between font-medium text-[0.8rem] text-text-secondary">
            <span>{formatTime(state.currentTime)}</span>
            <span>{formatTime(state.duration)}</span>
          </div>
        </div>

        <div className="flex justify-between items-center mb-12">
          <button
            className={`transition-colors ${state.isShuffle ? 'text-accent' : 'text-text-secondary opacity-50'}`}
            onClick={toggleShuffle}
          >
            <Shuffle size={20} />
          </button>

          <button className="text-text-primary hover:text-accent transition-colors" onClick={prevTrack}>
            <SkipBack size={28} fill="currentColor" />
          </button>

          <button
            className="flex justify-center items-center bg-accent shadow-[0_16px_32px_rgba(192,108,58,0.3)] pl-1.5 rounded-full w-24 h-24 hover:scale-105 transition-transform"
            onClick={togglePlay}
          >
            {state.isPlaying ? (
              <Pause size={36} fill="white" className="text-white" />
            ) : (
              <Play size={36} fill="white" className="text-white" />
            )}
          </button>

          <button className="text-text-primary hover:text-accent transition-colors" onClick={nextTrack}>
            <SkipForward size={28} fill="currentColor" />
          </button>

          <button
            className={`relative transition-colors ${state.repeatMode !== 'none' ? 'text-accent' : 'text-text-secondary opacity-50'}`}
            onClick={toggleRepeat}
          >
            <Repeat size={20} />
            {state.repeatMode === 'one' && (
              <span className="-top-1 -right-1 absolute flex justify-center items-center bg-accent rounded-full w-3 h-3 font-bold text-[8px] text-white">1</span>
            )}
          </button>
        </div>

        <div className="flex items-center gap-4 mx-auto w-full max-w-[320px]">
          <Volume2 size={16} className="text-text-secondary shrink-0" />
          <input 
            type="range"
            className="custom-range volume-range"
            min={0}
            max={1}
            step={0.01}
            value={state.volume}
            onChange={handleVolumeChange}
          />
        </div>
      </div>
    </main>
  );
};

export default NowPlaying;

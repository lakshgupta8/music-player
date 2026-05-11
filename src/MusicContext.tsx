import React, { useState, useRef, useEffect, useCallback } from 'react';
import type { PlayerState } from './types';
import { TRACKS } from './data/tracks.ts';
import { MusicContext } from './hooks/useMusic';

export const MusicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<PlayerState>({
    isPlaying: false,
    currentTrackIndex: 0,
    progress: 0,
    currentTime: 0,
    duration: 0,
    volume: 0.7,
    isMuted: false,
    repeatMode: 'none',
    isShuffle: false,
  });

  const audioRef = useRef<HTMLAudioElement | null>(null);

  const getAudio = useCallback(() => {
    if (!audioRef.current) {
      audioRef.current = new Audio();
    }
    return audioRef.current;
  }, []);

  const currentTrack = TRACKS[state.currentTrackIndex];

  const play = useCallback(() => {
    const audio = getAudio();
    audio.play().catch(e => console.error('Playback failed:', e));
    setState(prev => ({ ...prev, isPlaying: true }));
  }, [getAudio]);

  const pause = useCallback(() => {
    const audio = getAudio();
    audio.pause();
    setState(prev => ({ ...prev, isPlaying: false }));
  }, [getAudio]);

  const togglePlay = useCallback(() => {
    if (state.isPlaying) pause();
    else play();
  }, [state.isPlaying, play, pause]);

  const nextTrack = useCallback(() => {
    setState(prev => {
      let nextIndex = prev.currentTrackIndex + 1;
      if (prev.isShuffle) {
        nextIndex = Math.floor(Math.random() * TRACKS.length);
      } else if (nextIndex >= TRACKS.length) {
        nextIndex = 0;
      }
      return { ...prev, currentTrackIndex: nextIndex, isPlaying: true };
    });
  }, []);

  const prevTrack = useCallback(() => {
    const audio = getAudio();
    if (audio.currentTime > 3) {
      audio.currentTime = 0;
      setState(prev => ({ ...prev, currentTime: 0, progress: 0 }));
      return;
    }
    setState(prev => {
      let nextIndex = prev.currentTrackIndex - 1;
      if (nextIndex < 0) nextIndex = TRACKS.length - 1;
      return { ...prev, currentTrackIndex: nextIndex, isPlaying: true };
    });
  }, [getAudio]);

  const seek = useCallback((time: number) => {
    const audio = getAudio();
    audio.currentTime = time;
    setState(prev => ({ ...prev, currentTime: time }));
  }, [getAudio]);

  const setVolume = useCallback((v: number) => {
    const audio = getAudio();
    audio.volume = v;
    setState(prev => ({ ...prev, volume: v }));
  }, [getAudio]);

  const selectTrack = useCallback((index: number) => {
    setState(prev => ({ ...prev, currentTrackIndex: index, isPlaying: true }));
  }, []);

  const toggleShuffle = useCallback(() => {
    setState(prev => ({ ...prev, isShuffle: !prev.isShuffle }));
  }, []);

  const toggleRepeat = useCallback(() => {
    setState(prev => {
      const modes: ('none' | 'one' | 'all')[] = ['none', 'one', 'all'];
      const currentIndex = modes.indexOf(prev.repeatMode);
      const nextMode = modes[(currentIndex + 1) % modes.length];
      return { ...prev, repeatMode: nextMode };
    });
  }, []);

  useEffect(() => {
    const audio = getAudio();

    const onTimeUpdate = () => {
      const progress = (audio.currentTime / audio.duration) * 100;
      setState(prev => ({
        ...prev,
        currentTime: audio.currentTime,
        progress: isNaN(progress) ? 0 : progress
      }));
    };

    const onLoadedMetadata = () => {
      setState(prev => ({ ...prev, duration: audio.duration }));
    };

    const onEnded = () => {
      if (state.repeatMode === 'one') {
        audio.currentTime = 0;
        audio.play().catch(e => console.error('Repeat failed:', e));
      } else {
        nextTrack();
      }
    };

    audio.addEventListener('timeupdate', onTimeUpdate);
    audio.addEventListener('loadedmetadata', onLoadedMetadata);
    audio.addEventListener('ended', onEnded);

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate);
      audio.removeEventListener('loadedmetadata', onLoadedMetadata);
      audio.removeEventListener('ended', onEnded);
    };
  }, [getAudio, nextTrack, state.repeatMode]);

  useEffect(() => {
    const audio = getAudio();
    if (audio.src !== currentTrack.audioUrl) {
      audio.src = currentTrack.audioUrl;
      if (state.isPlaying) {
        audio.play().catch(e => console.error('Auto-play failed:', e));
      }
    }
  }, [currentTrack.audioUrl, state.isPlaying, getAudio]);

  useEffect(() => {
    const audio = getAudio();
    audio.volume = state.volume;
  }, [state.volume, getAudio]);

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current = null;
      }
    };
  }, []);

  return (
    <MusicContext.Provider value={{
      state,
      currentTrack,
      play,
      pause,
      togglePlay,
      nextTrack,
      prevTrack,
      seek,
      setVolume,
      selectTrack,
      toggleShuffle,
      toggleRepeat
    }}>
      {children}
    </MusicContext.Provider>
  );
};

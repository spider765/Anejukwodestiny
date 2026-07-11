import { useCallback } from 'react';

export const useSound = (url) => {
  const play = useCallback(() => {
    const audio = new Audio(url);
    audio.play().catch(() => {}); // Browser prevents auto-play without interaction
  }, [url]);
  return [play];
};
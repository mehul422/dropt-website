/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from 'react';

interface SinglePlayerProps {
  src: string;
  fallbackSrc: string;
}

function SingleVideoDevice({ src, fallbackSrc }: SinglePlayerProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play().catch(() => {});
        setIsPlaying(true);
      }
    }
  };

  const handleError = () => {
    console.log(`Video loading failed for ${src}. Loading fallback simulation loop.`);
    setHasError(true);
  };

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }
  };

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="w-full">
      {/* Premium Minimal Smartphone Chassis - autogrowing based on native video limits */}
      <div 
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative w-full rounded-[28px] overflow-hidden bg-black border border-zinc-900 shadow-[0_20px_50px_rgba(0,0,0,0.95)] group/device"
      >
        {/* Anti-glare subtle top reflection overlay */}
        <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-white/15 to-transparent z-15"></div>
        
        <video
          ref={videoRef}
          src={hasError ? fallbackSrc : src}
          muted
          loop
          playsInline
          onError={handleError}
          onClick={togglePlay}
          className="w-full h-auto block cursor-pointer select-none bg-black"
        />
      </div>
    </div>
  );
}

export default function AdVideoPlayer() {
  return (
    <div className="w-full relative p-0 overflow-visible">
      {/* Subtle aesthetic radial mesh light */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-950/10 blur-[120px] pointer-events-none rounded-full"></div>
      
      {/* Centered vertical stack of premium iPhone previews */}
      <div className="flex flex-col space-y-8 relative z-10 w-full max-w-[340px] sm:max-w-[360px] mx-auto">
        
        {/* Player 1: Campaign Main Promo (Full Render Aspect) */}
        <SingleVideoDevice 
          src="/dropt_main_ad.mp4"
          fallbackSrc="https://player.vimeo.com/external/459389137.sd.mp4?s=994191fe405bd4b01e2ecfa7370a24982181518b&profile_id=165&oauth2_token_id=57447761"
        />

        {/* Player 2: Native iMessage Walkthrough Snippet (Full Render Aspect) */}
         <SingleVideoDevice 
          src="/Dropt_Snippet.mp4"
          fallbackSrc="https://player.vimeo.com/external/435674703.sd.mp4?s=7f3deb33cdde9b6b69fa0f074d08a546dae1b2fb&profile_id=165&oauth2_token_id=57447761"
        />

      </div>
    </div>
  );
}

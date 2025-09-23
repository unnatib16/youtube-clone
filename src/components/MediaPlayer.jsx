"use client";
import dynamic from 'next/dynamic';
import React from 'react';

const ReactPlayer = dynamic(() => import('react-player'), { ssr: false });

export default function MediaPlayer() {
  return (
    <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0 }}>
        <ReactPlayer
          url={'https://www.youtube.com/watch?v=M7lc1UVf-VE'}
          width="100%"
          height="100%"
          controls={true}
          config={{ youtube: { playerVars: { playsinline: 1 } } }}
          onError={(e) => console.error('Main YouTube player error:', e)}
        />
      </div>
    </div>
  );
}
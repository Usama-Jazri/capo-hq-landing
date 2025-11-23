import React from 'react';

export function Logo() {
  return (
    <div className="flex items-center gap-2">
      <div className="w-10 h-10 rounded-full bg-black border-2 border-green-500 flex items-center justify-center">
        <span className="text-green-500 text-2xl font-bold">C</span>
      </div>
      <span className="text-green-500 font-mono text-xl">CAPO_HQ</span>
    </div>
  );
}
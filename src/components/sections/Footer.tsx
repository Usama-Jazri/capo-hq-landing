import React from 'react';

export function Footer() {
  return (
    <footer className="py-8 text-center font-mono text-green-500/60">
      <p>© {new Date().getFullYear()} CAPO_HQ - All rights reserved</p>
    </footer>
  );
}
'use client';
import { useTheme } from 'next-themes';
import { useEffect, useState } from 'react';

export default function TestTheme() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  
  useEffect(() => {
    setMounted(true);
  }, []);
  
  // Don't render theme-dependent content until mounted
  if (!mounted) {
    return (
      <div>
        <p>Current theme: Loading...</p>
        <button disabled>Dark</button>
        <button disabled>Light</button>
      </div>
    );
  }
  
  return (
    <div>
      <p>Current theme: {theme}</p>
      <button onClick={() => setTheme('dark')}>Dark</button>
      <button onClick={() => setTheme('light')}>Light</button>
    </div>
  );
}
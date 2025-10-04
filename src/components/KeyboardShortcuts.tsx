'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

interface KeyboardShortcutsProps {
  onSearch: () => void;
}

export default function KeyboardShortcuts({ onSearch }: KeyboardShortcutsProps) {
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Command/Ctrl + / for search
      if ((e.metaKey || e.ctrlKey) && e.key === '/') {
        e.preventDefault();
        onSearch();
      }
      
      // Alt + D for dashboard
      if (e.altKey && e.key === 'd') {
        e.preventDefault();
        router.push('/dashboard');
      }
      
      // Alt + K for knowledge graph
      if (e.altKey && e.key === 'k') {
        e.preventDefault();
        router.push('/knowledge-graph');
      }
      
      // Alt + H for home
      if (e.altKey && e.key === 'h') {
        e.preventDefault();
        router.push('/');
      }
      
      // Alt + A for about
      if (e.altKey && e.key === 'a') {
        e.preventDefault();
        router.push('/about');
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [onSearch, router]);

  return null;
}

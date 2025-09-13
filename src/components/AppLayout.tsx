"use client";
import React from 'react';
import { usePathname } from 'next/navigation';
import Navigation from './Navigation';
import { useVocabApp } from '../hooks/useVocabApp';
import '../styles/main.scss';

interface AppLayoutProps {
  children: React.ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const app = useVocabApp();
  const pathname = usePathname();
  
  // Check if current page is an auth page
  const isAuthPage = pathname?.startsWith('/login') || pathname?.startsWith('/register') || pathname?.startsWith('/forgot-password');
  
  // If it's an auth page, render without navigation
  if (isAuthPage) {
    return (
      <div className="min-h-screen font-sans">
        {children}
      </div>
    );
  }
  
  // For regular pages, render with navigation
  return (
    <div className="min-h-screen flex flex-col lg:flex-row font-sans bg-background">
      <Navigation myWordsCount={app.myWords.length} />
      <main className="flex-grow flex flex-col p-4 sm:p-6 lg:p-8 bg-white lg:rounded-r-xl rounded-b-xl lg:rounded-bl-none shadow-2xl overflow-y-auto">
        <div className="w-full max-w-2xl mx-auto flex-grow flex flex-col">
          {children}
        </div>
      </main>
    </div>
  );
}; 
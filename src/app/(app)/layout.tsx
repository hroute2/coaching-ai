'use client';

import { Suspense } from 'react';
import { Header } from '@/components/app-shell/header';
import { Sidebar } from '@/components/app-shell/sidebar';
import { CommandPalette } from '@/components/app-shell/command-palette';
import { NotificationCenter } from '@/components/app-shell/notifications';
import { useUIStore } from '@/store/ui';
import { cn } from '@/lib/utils';

interface AppLayoutProps {
  children: React.ReactNode;
}

function LoadingSkeleton() {
  return (
    <div className="animate-pulse">
      <div className="h-8 bg-muted rounded mb-4"></div>
      <div className="space-y-3">
        <div className="h-4 bg-muted rounded w-3/4"></div>
        <div className="h-4 bg-muted rounded w-1/2"></div>
        <div className="h-4 bg-muted rounded w-5/6"></div>
      </div>
    </div>
  );
}

export default function AppLayout({ children }: AppLayoutProps) {
  const { sidebarCollapsed } = useUIStore();

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <Header />
      
      {/* Sidebar */}
      <Sidebar />
      
      {/* Main Content */}
      <main
        className={cn(
          "transition-all duration-300 pt-16",
          sidebarCollapsed ? "ml-16" : "ml-64"
        )}
      >
        <div className="container mx-auto p-6">
          <Suspense fallback={<LoadingSkeleton />}>
            {children}
          </Suspense>
        </div>
      </main>
      
      {/* Overlays */}
      <CommandPalette />
      <NotificationCenter />
    </div>
  );
}
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Home, 
  CheckCircle, 
  RotateCcw, 
  BookOpen, 
  Users, 
  BarChart3, 
  Settings, 
  Shield,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  Zap
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useUIStore } from '@/store/ui';
import { cn } from '@/lib/utils';

const navigationItems = [
  {
    title: 'メイン',
    items: [
      { name: 'ダッシュボード', href: '/dashboard', icon: Home, shortcut: 'G D' },
      { name: 'チェックイン', href: '/checkin', icon: CheckCircle, shortcut: 'G C' },
      { name: '振り返り', href: '/reviews', icon: RotateCcw, shortcut: 'G R' },
      { name: 'ナレッジ', href: '/knowledge', icon: BookOpen, shortcut: 'G K' },
    ]
  },
  {
    title: 'チーム',
    items: [
      { name: 'チーム管理', href: '/team', icon: Users, shortcut: 'G T' },
      { name: 'レポート', href: '/reports', icon: BarChart3, shortcut: 'G P' },
    ]
  },
  {
    title: 'AIモジュール',
    items: [
      { name: 'ビリーフ', href: '/belief', icon: Heart, shortcut: 'G B', badge: 'New' },
      { name: 'コーチング', href: '/coach', icon: MessageCircle, shortcut: 'G O', badge: 'Beta' },
    ]
  },
  {
    title: '設定',
    items: [
      { name: '管理', href: '/admin', icon: Shield, shortcut: 'G A' },
      { name: '設定', href: '/settings', icon: Settings, shortcut: 'G S' },
    ]
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, setSidebarCollapsed } = useUIStore();

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return pathname === '/' || pathname === '/dashboard';
    }
    return pathname.startsWith(href);
  };

  return (
    <motion.aside 
      className={cn(
        "fixed left-0 top-16 z-40 h-[calc(100vh-4rem)] glass border-r transition-all duration-300",
        sidebarCollapsed ? "w-16" : "w-64"
      )}
      initial={{ x: -100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.3, delay: 0.1 }}
    >
      {/* Collapse Toggle */}
      <div className="absolute -right-3 top-4 z-50">
        <Button
          variant="outline"
          size="icon"
          className="h-6 w-6 rounded-full bg-background border shadow-md"
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
        >
          {sidebarCollapsed ? (
            <ChevronRight className="h-3 w-3" />
          ) : (
            <ChevronLeft className="h-3 w-3" />
          )}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex flex-col h-full p-4 space-y-6 overflow-y-auto">
        {navigationItems.map((section) => (
          <div key={section.title} className="space-y-2">
            <AnimatePresence>
              {!sidebarCollapsed && (
                <motion.h4 
                  className="text-xs font-semibold text-muted-foreground uppercase tracking-wider px-2"
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {section.title}
                </motion.h4>
              )}
            </AnimatePresence>
            
            <div className="space-y-1">
              {section.items.map((item) => {
                const active = isActive(item.href);
                
                return (
                  <motion.div
                    key={item.name}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Link href={item.href}>
                      <Button
                        variant={active ? "secondary" : "ghost"}
                        className={cn(
                          "w-full justify-start h-10 px-3 transition-all duration-200",
                          active && "bg-primary/10 text-primary font-medium shadow-sm",
                          sidebarCollapsed ? "px-2" : "px-3"
                        )}
                      >
                        <item.icon className={cn(
                          "h-4 w-4 transition-colors",
                          active ? "text-primary" : "text-muted-foreground",
                          sidebarCollapsed ? "mx-auto" : "mr-3"
                        )} />
                        
                        <AnimatePresence>
                          {!sidebarCollapsed && (
                            <motion.div 
                              className="flex items-center justify-between flex-1"
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              exit={{ opacity: 0, x: -10 }}
                              transition={{ duration: 0.2 }}
                            >
                              <span>{item.name}</span>
                              <div className="flex items-center space-x-2">
                                {'badge' in item && item.badge && (
                                  <span className={cn(
                                    "px-1.5 py-0.5 text-xs rounded-full",
                                    item.badge === 'New' ? "bg-green-100 text-green-700 dark:bg-green-900/20 dark:text-green-300" :
                                    "bg-blue-100 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300"
                                  )}>
                                    {item.badge}
                                  </span>
                                )}
                                {item.shortcut && (
                                  <kbd className="hidden group-hover:inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity">
                                    {item.shortcut}
                                  </kbd>
                                )}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </Button>
                    </Link>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}

        {/* Footer */}
        <div className="mt-auto pt-4 border-t">
          <AnimatePresence>
            {!sidebarCollapsed && (
              <motion.div 
                className="px-2 space-y-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="text-xs text-muted-foreground">
                  © 2024 Coaching AI
                </div>
                <div className="flex items-center space-x-1 text-xs text-muted-foreground">
                  <Zap className="h-3 w-3" />
                  <span>Powered by AI</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </nav>
    </motion.aside>
  );
}
'use client';

import { Search, Bell, Command, Moon, Sun, Monitor } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { useUIStore } from '@/store/ui';
import { motion } from 'framer-motion';

export function Header() {
  const { 
    toggleCommandPalette, 
    toggleNotificationCenter, 
    theme, 
    setTheme,
    notificationCenterOpen
  } = useUIStore();

  const handleThemeChange = () => {
    const themes: Array<'light' | 'dark' | 'system'> = ['light', 'dark', 'system'];
    const currentIndex = themes.indexOf(theme);
    const nextTheme = themes[(currentIndex + 1) % themes.length];
    setTheme(nextTheme);
  };

  const getThemeIcon = () => {
    switch (theme) {
      case 'light': return <Sun className="h-4 w-4" />;
      case 'dark': return <Moon className="h-4 w-4" />;
      default: return <Monitor className="h-4 w-4" />;
    }
  };

  return (
    <motion.header 
      className="sticky top-0 z-50 w-full glass border-b"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex h-16 items-center justify-between px-6">
        {/* Logo */}
        <motion.div 
          className="flex items-center space-x-4"
          whileHover={{ scale: 1.02 }}
        >
          <div className="flex items-center space-x-2">
            <div className="h-8 w-8 rounded-lg bg-gradient-to-br from-primary-500 to-primary-600 flex items-center justify-center">
              <span className="text-white font-bold text-sm">WA</span>
            </div>
            <span className="font-semibold text-lg tracking-tight">
              WORK IS AWESOME
            </span>
          </div>
        </motion.div>

        {/* Search */}
        <div className="flex-1 max-w-md mx-8">
          <Button
            variant="outline"
            className="w-full justify-start text-muted-foreground hover:bg-muted/50 transition-colors"
            onClick={toggleCommandPalette}
          >
            <Search className="mr-2 h-4 w-4" />
            <span>検索...</span>
            <div className="ml-auto flex items-center space-x-1">
              <kbd className="pointer-events-none inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium text-muted-foreground">
                <Command className="h-3 w-3" />
                K
              </kbd>
            </div>
          </Button>
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-2">
          {/* Theme Toggle */}
          <Button
            variant="ghost"
            size="icon"
            onClick={handleThemeChange}
            className="h-9 w-9"
          >
            {getThemeIcon()}
            <span className="sr-only">テーマ切り替え</span>
          </Button>

          {/* Notifications */}
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleNotificationCenter}
              className="h-9 w-9 relative"
            >
              <Bell className="h-4 w-4" />
              <Badge 
                variant="destructive" 
                className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs"
              >
                3
              </Badge>
              <span className="sr-only">通知</span>
            </Button>
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-3 pl-3 border-l">
            <div className="text-right">
              <div className="text-sm font-medium">田中 太郎</div>
              <div className="text-xs text-muted-foreground">プロダクトマネージャー</div>
            </div>
            <Avatar className="h-9 w-9">
              <AvatarImage src="/avatars/01.png" alt="田中 太郎" />
              <AvatarFallback className="bg-primary-100 text-primary-600 font-semibold">
                田中
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
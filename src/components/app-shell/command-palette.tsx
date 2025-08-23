'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { Command } from 'cmdk';
import { 
  Search, 
  Home, 
  CheckCircle, 
  RotateCcw, 
  BookOpen, 
  Users, 
  BarChart3, 
  Settings, 
  Shield, 
  Heart, 
  MessageCircle,
  Plus,
  FileText,
  Calendar,
  User
} from 'lucide-react';
import { useUIStore } from '@/store/ui';
import { useHotkeys } from 'react-hotkeys-hook';
import { Badge } from '@/components/ui/badge';

interface CommandItem {
  id: string;
  title: string;
  subtitle?: string;
  icon: React.ElementType;
  action: () => void;
  keywords?: string[];
  group: string;
  badge?: string;
}

export function CommandPalette() {
  const router = useRouter();
  const { commandPaletteOpen, toggleCommandPalette } = useUIStore();
  const [search, setSearch] = useState('');

  // Keyboard shortcuts
  useHotkeys('meta+k,ctrl+k', (e) => {
    e.preventDefault();
    toggleCommandPalette();
  });

  useHotkeys('escape', () => {
    if (commandPaletteOpen) {
      toggleCommandPalette();
    }
  });

  // Navigation shortcuts
  useHotkeys('g d', () => router.push('/dashboard'));
  useHotkeys('g c', () => router.push('/checkin'));
  useHotkeys('g r', () => router.push('/reviews'));
  useHotkeys('g k', () => router.push('/knowledge'));
  useHotkeys('g t', () => router.push('/team'));
  useHotkeys('g p', () => router.push('/reports'));
  useHotkeys('g b', () => router.push('/belief'));
  useHotkeys('g o', () => router.push('/coach'));
  useHotkeys('g a', () => router.push('/admin'));
  useHotkeys('g s', () => router.push('/settings'));

  const commands: CommandItem[] = [
    // Navigation
    {
      id: 'nav-dashboard',
      title: 'ダッシュボード',
      subtitle: 'メインダッシュボードを表示',
      icon: Home,
      action: () => router.push('/dashboard'),
      group: 'ナビゲーション',
    },
    {
      id: 'nav-checkin',
      title: 'チェックイン',
      subtitle: '日次チェックインを作成',
      icon: CheckCircle,
      action: () => router.push('/checkin'),
      group: 'ナビゲーション',
    },
    {
      id: 'nav-reviews',
      title: '振り返り',
      subtitle: '過去のチェックインを確認',
      icon: RotateCcw,
      action: () => router.push('/reviews'),
      group: 'ナビゲーション',
    },
    {
      id: 'nav-knowledge',
      title: 'ナレッジ',
      subtitle: 'ドキュメントを検索',
      icon: BookOpen,
      action: () => router.push('/knowledge'),
      group: 'ナビゲーション',
    },
    {
      id: 'nav-team',
      title: 'チーム管理',
      subtitle: 'チームの状況を確認',
      icon: Users,
      action: () => router.push('/team'),
      group: 'ナビゲーション',
    },
    {
      id: 'nav-reports',
      title: 'レポート',
      subtitle: '分析レポートを生成',
      icon: BarChart3,
      action: () => router.push('/reports'),
      group: 'ナビゲーション',
    },
    {
      id: 'nav-belief',
      title: 'ビリーフ',
      subtitle: '信念の書き換えを実践',
      icon: Heart,
      action: () => router.push('/belief'),
      group: 'AIモジュール',
      badge: 'New',
    },
    {
      id: 'nav-coach',
      title: 'コーチング',
      subtitle: 'AIとの対話セッション',
      icon: MessageCircle,
      action: () => router.push('/coach'),
      group: 'AIモジュール',
      badge: 'Beta',
    },
    {
      id: 'nav-admin',
      title: '管理',
      subtitle: 'システム管理設定',
      icon: Shield,
      action: () => router.push('/admin'),
      group: 'システム',
    },
    {
      id: 'nav-settings',
      title: '設定',
      subtitle: '個人設定を変更',
      icon: Settings,
      action: () => router.push('/settings'),
      group: 'システム',
    },

    // Quick Actions
    {
      id: 'action-new-checkin',
      title: '新しいチェックイン',
      subtitle: '今日のチェックインを作成',
      icon: Plus,
      action: () => {
        router.push('/checkin');
        toggleCommandPalette();
      },
      group: 'クイックアクション',
      keywords: ['新規', '作成', 'チェック'],
    },
    {
      id: 'action-new-belief',
      title: '新しいビリーフジャーナル',
      subtitle: '制限信念の書き換え',
      icon: Heart,
      action: () => {
        router.push('/belief/journal');
        toggleCommandPalette();
      },
      group: 'クイックアクション',
      keywords: ['信念', '書き換え', 'ジャーナル'],
    },
    {
      id: 'action-new-chat',
      title: '新しいコーチングセッション',
      subtitle: 'AIコーチとの対話を開始',
      icon: MessageCircle,
      action: () => {
        router.push('/coach');
        toggleCommandPalette();
      },
      group: 'クイックアクション',
      keywords: ['コーチ', 'AI', '相談', 'チャット'],
    },
  ];

  const filteredCommands = commands.filter((command) => {
    if (!search) return true;
    
    const searchTerm = search.toLowerCase();
    const matchTitle = command.title.toLowerCase().includes(searchTerm);
    const matchSubtitle = command.subtitle?.toLowerCase().includes(searchTerm);
    const matchKeywords = command.keywords?.some(keyword => 
      keyword.toLowerCase().includes(searchTerm)
    );
    
    return matchTitle || matchSubtitle || matchKeywords;
  });

  const groupedCommands = filteredCommands.reduce((groups, command) => {
    if (!groups[command.group]) {
      groups[command.group] = [];
    }
    groups[command.group].push(command);
    return groups;
  }, {} as Record<string, CommandItem[]>);

  return (
    <AnimatePresence>
      {commandPaletteOpen && (
        <motion.div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={toggleCommandPalette}
        >
          <motion.div
            className="fixed top-[20%] left-1/2 w-full max-w-2xl -translate-x-1/2"
            initial={{ opacity: 0, scale: 0.95, y: -10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -10 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
          >
            <Command className="rounded-2xl border shadow-2xl bg-background">
              <div className="flex items-center border-b px-4">
                <Search className="mr-3 h-5 w-5 text-muted-foreground" />
                <Command.Input
                  placeholder="コマンドを検索..."
                  value={search}
                  onValueChange={setSearch}
                  className="flex h-12 w-full bg-transparent text-base placeholder:text-muted-foreground focus:outline-none"
                />
                <kbd className="ml-2 inline-flex h-6 select-none items-center gap-1 rounded border bg-muted px-2 font-mono text-xs font-medium text-muted-foreground">
                  ESC
                </kbd>
              </div>
              
              <Command.List className="max-h-96 overflow-y-auto p-2">
                {Object.keys(groupedCommands).length === 0 ? (
                  <Command.Empty className="py-12 text-center text-sm text-muted-foreground">
                    見つかりませんでした
                  </Command.Empty>
                ) : (
                  Object.entries(groupedCommands).map(([group, items]) => (
                    <Command.Group key={group} heading={group} className="mb-2">
                      {items.map((command) => (
                        <Command.Item
                          key={command.id}
                          onSelect={() => {
                            command.action();
                            toggleCommandPalette();
                          }}
                          className="flex items-center justify-between rounded-lg px-3 py-2 hover:bg-accent cursor-pointer"
                        >
                          <div className="flex items-center space-x-3">
                            <command.icon className="h-4 w-4 text-muted-foreground" />
                            <div>
                              <div className="flex items-center space-x-2">
                                <span className="font-medium">{command.title}</span>
                                {command.badge && (
                                  <Badge 
                                    variant={command.badge === 'New' ? 'success' : 'secondary'}
                                    className="text-xs"
                                  >
                                    {command.badge}
                                  </Badge>
                                )}
                              </div>
                              {command.subtitle && (
                                <div className="text-sm text-muted-foreground">
                                  {command.subtitle}
                                </div>
                              )}
                            </div>
                          </div>
                        </Command.Item>
                      ))}
                    </Command.Group>
                  ))
                )}
              </Command.List>
              
              <div className="border-t p-4 text-xs text-muted-foreground">
                <div className="flex items-center justify-between">
                  <span>ナビゲーション: G + キー</span>
                  <div className="flex items-center space-x-4">
                    <span className="flex items-center space-x-1">
                      <kbd className="inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium">
                        ↑↓
                      </kbd>
                      <span>選択</span>
                    </span>
                    <span className="flex items-center space-x-1">
                      <kbd className="inline-flex h-5 select-none items-center gap-1 rounded border bg-muted px-1.5 font-mono text-[10px] font-medium">
                        Enter
                      </kbd>
                      <span>実行</span>
                    </span>
                  </div>
                </div>
              </div>
            </Command>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
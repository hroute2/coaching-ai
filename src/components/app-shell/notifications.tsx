'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Bell, Check, X, Info, AlertTriangle, CheckCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useUIStore } from '@/store/ui';
import { cn, formatRelativeTime } from '@/lib/utils';

interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  timestamp: Date;
  read: boolean;
  actionable?: boolean;
}

// Mock notifications data
const mockNotifications: Notification[] = [
  {
    id: '1',
    title: '新しいチェックインが完了しました',
    message: '石井さんが今日のチェックインを投稿しました。',
    type: 'success',
    timestamp: new Date(Date.now() - 5 * 60 * 1000),
    read: false,
    actionable: true,
  },
  {
    id: '2',
    title: 'AIからの提案',
    message: '過去1週間のパフォーマンスデータに基づいて、新しい目標設定の提案があります。',
    type: 'info',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
    read: false,
    actionable: true,
  },
  {
    id: '3',
    title: 'チームレポートが更新されました',
    message: '月次チームパフォーマンスレポートが生成されました。',
    type: 'info',
    timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
    read: true,
  },
];

export function NotificationCenter() {
  const { notificationCenterOpen, toggleNotificationCenter } = useUIStore();

  const getNotificationIcon = (type: Notification['type']) => {
    switch (type) {
      case 'success':
        return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'warning':
        return <AlertTriangle className="h-4 w-4 text-yellow-500" />;
      case 'error':
        return <X className="h-4 w-4 text-red-500" />;
      default:
        return <Info className="h-4 w-4 text-blue-500" />;
    }
  };

  return (
    <AnimatePresence>
      {notificationCenterOpen && (
        <motion.div
          className="fixed inset-0 z-50"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
        >
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-black/20 backdrop-blur-sm"
            onClick={toggleNotificationCenter}
          />
          
          {/* Panel */}
          <motion.div
            className="absolute right-0 top-16 h-[calc(100vh-4rem)] w-96 glass border-l shadow-xl"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 20, stiffness: 200 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b">
              <div className="flex items-center space-x-2">
                <Bell className="h-5 w-5" />
                <h2 className="font-semibold">通知</h2>
                <Badge variant="secondary" className="ml-2">
                  {mockNotifications.filter(n => !n.read).length}
                </Badge>
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="ghost"
                  size="sm"
                  className="text-xs"
                >
                  <Check className="h-3 w-3 mr-1" />
                  全て既読
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8"
                  onClick={toggleNotificationCenter}
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Notifications List */}
            <div className="flex-1 overflow-y-auto">
              {mockNotifications.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-64 text-muted-foreground">
                  <Bell className="h-12 w-12 mb-4 opacity-20" />
                  <p className="text-sm">新しい通知はありません</p>
                </div>
              ) : (
                <div className="space-y-1 p-2">
                  {mockNotifications.map((notification, index) => (
                    <motion.div
                      key={notification.id}
                      className={cn(
                        "rounded-lg p-4 cursor-pointer transition-all hover:bg-accent/50",
                        !notification.read && "bg-accent/20 border-l-2 border-primary"
                      )}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                      whileHover={{ scale: 1.01 }}
                    >
                      <div className="flex items-start space-x-3">
                        <div className="flex-shrink-0 mt-1">
                          {getNotificationIcon(notification.type)}
                        </div>
                        
                        <div className="flex-1 space-y-1">
                          <div className="flex items-start justify-between">
                            <h4 className={cn(
                              "text-sm font-medium",
                              !notification.read && "font-semibold"
                            )}>
                              {notification.title}
                            </h4>
                            {!notification.read && (
                              <div className="w-2 h-2 bg-primary rounded-full flex-shrink-0" />
                            )}
                          </div>
                          
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {notification.message}
                          </p>
                          
                          <div className="flex items-center justify-between pt-2">
                            <span className="text-xs text-muted-foreground">
                              {formatRelativeTime(notification.timestamp)}
                            </span>
                            
                            {notification.actionable && (
                              <Button variant="ghost" size="sm" className="text-xs h-6">
                                詳細
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t p-4">
              <Button
                variant="outline"
                className="w-full text-sm"
                onClick={() => {
                  // Navigate to notifications page
                  toggleNotificationCenter();
                }}
              >
                全ての通知を表示
              </Button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
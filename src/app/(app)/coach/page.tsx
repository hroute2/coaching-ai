'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  MessageSquare,
  Send,
  Bot,
  User,
  Lightbulb,
  Target,
  Star,
  Clock,
  MoreVertical,
  Plus,
  FileText,
  Bookmark,
  Share2,
  Copy,
  RefreshCw
} from 'lucide-react';
import { mockChatThreads, mockChatMessages, mockCoachingSuggestions } from '@/lib/coach';

export default function CoachChatPage() {
  const [activeThreadId, setActiveThreadId] = useState(mockChatThreads[0]?.id || '1');
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState(mockChatMessages);
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Handle prefilled content from URL parameters
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const prefill = params.get('prefill');
      const category = params.get('category');
      const context = params.get('context');
      const evidence = params.get('evidence');
      const challenges = params.get('challenges');
      const clarity = params.get('clarity');
      const confidence = params.get('confidence');

      if (prefill) {
        let contextualMessage = '';
        
        if (context === 'belief_journal') {
          contextualMessage = `信念ジャーナルから相談です。\n\n【信念】\n${decodeURIComponent(prefill)}\n\n【カテゴリー】\n${category ? decodeURIComponent(category) : '未分類'}\n\nこの信念について相談したいことがあります。`;
        } else if (context === 'belief_creation') {
          contextualMessage = `新しい信念エントリーを作成中です。AIと相談してから保存したいと思います。\n\n【信念】\n${decodeURIComponent(prefill)}\n\n【カテゴリー】\n${category ? decodeURIComponent(category) : '未分類'}`;
          
          if (evidence) {
            const evidenceList = decodeURIComponent(evidence).split('|||').filter(e => e.trim());
            if (evidenceList.length > 0) {
              contextualMessage += `\n\n【証拠・根拠】\n${evidenceList.map((e, i) => `${i + 1}. ${e}`).join('\n')}`;
            }
          }
          
          if (challenges) {
            const challengesList = decodeURIComponent(challenges).split('|||').filter(c => c.trim());
            if (challengesList.length > 0) {
              contextualMessage += `\n\n【反証・疑問】\n${challengesList.map((c, i) => `${i + 1}. ${c}`).join('\n')}`;
            }
          }
          
          if (clarity && confidence) {
            contextualMessage += `\n\n【評価】\n明確度: ${clarity}/10\n確信度: ${confidence}/10`;
          }
          
          contextualMessage += `\n\nこの信念について、どう思いますか？改善点や気づきがあれば教えてください。`;
        } else if (context === 'checkin') {
          contextualMessage = `チェックインから相談です。\n\n${decodeURIComponent(prefill)}`;
        }

        setMessage(contextualMessage);
      }
    }
  }, []);

  const activeThread = mockChatThreads.find(t => t.id === activeThreadId);
  const threadMessages = messages.filter(m => m.threadId === activeThreadId);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!message.trim()) return;

    const newMessage = {
      id: Date.now().toString(),
      threadId: activeThreadId,
      sender: 'user' as const,
      content: message,
      timestamp: new Date(),
      type: 'text' as const
    };

    setMessages(prev => [...prev, newMessage]);
    setMessage('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = {
        id: (Date.now() + 1).toString(),
        threadId: activeThreadId,
        sender: 'ai' as const,
        content: generateAIResponse(message),
        timestamp: new Date(),
        type: 'text' as const,
        metadata: {
          suggestedActions: ['具体的なアクションを決める', 'より深く掘り下げる', '他の視点を検討する']
        }
      };
      setMessages(prev => [...prev, aiResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userMessage: string): string => {
    const responses = [
      `興味深い視点ですね。「${userMessage.slice(0, 20)}...」について、もう少し具体的に教えていただけますか？特に、その背景にある感情や動機について知りたいです。`,
      `なるほど。その状況での「どのように」という視点で考えてみましょう。どのような小さな一歩から始められそうでしょうか？`,
      `とても重要な気づきですね。過去に似たような経験はありますか？その時はどのように対処されましたか？`,
      `この課題を解決するために、誰に相談したり、どのようなリソースを活用できそうでしょうか？`,
      `素晴らしい洞察です。この気づきを今後どのように活かしていけそうでしょうか？`
    ];
    return responses[Math.floor(Math.random() * responses.length)];
  };

  const getPersonalityColor = (personality: string) => {
    switch (personality) {
      case 'factual': return 'text-blue-600';
      case 'empathetic': return 'text-green-600';
      case 'challenging': return 'text-orange-600';
      case 'collaborative': return 'text-purple-600';
      default: return 'text-gray-600';
    }
  };

  const getPersonalityText = (personality: string) => {
    switch (personality) {
      case 'factual': return '事実重視';
      case 'empathetic': return '共感的';
      case 'challenging': return 'チャレンジング';
      case 'collaborative': return '協調的';
      default: return 'デフォルト';
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex gap-6">
      {/* Sidebar - Thread List */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5 }}
        className="w-80 flex flex-col"
      >
        <Card className="flex-1">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <MessageSquare className="h-5 w-5" />
                チャット履歴
              </CardTitle>
              <Button size="sm" variant="outline">
                <Plus className="h-4 w-4" />
              </Button>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <ScrollArea className="h-[calc(100vh-16rem)]">
              <div className="space-y-2 p-4">
                {mockChatThreads.map((thread) => (
                  <div
                    key={thread.id}
                    className={`p-3 rounded-lg cursor-pointer transition-colors ${
                      thread.id === activeThreadId
                        ? 'bg-primary/10 border border-primary/20'
                        : 'hover:bg-muted/50'
                    }`}
                    onClick={() => setActiveThreadId(thread.id)}
                  >
                    <div className="space-y-2">
                      <div className="flex items-start justify-between">
                        <h4 className="font-medium text-sm line-clamp-2">
                          {thread.title}
                        </h4>
                        <Badge
                          variant={thread.status === 'active' ? 'default' : 'secondary'}
                          className="text-xs"
                        >
                          {thread.status === 'active' ? 'アクティブ' : 
                           thread.status === 'resolved' ? '解決済み' : 
                           thread.status === 'paused' ? '休止中' : 'アーカイブ'}
                        </Badge>
                      </div>
                      <div className="flex items-center justify-between text-xs text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <MessageSquare className="h-3 w-3" />
                          {thread.messageCount}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {thread.lastMessageAt.toLocaleDateString('ja-JP')}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Badge variant="outline" className={`text-xs ${getPersonalityColor(thread.aiPersonality)}`}>
                          {getPersonalityText(thread.aiPersonality)}
                        </Badge>
                        <Badge variant="outline" className="text-xs">
                          {thread.priority === 'high' ? '高' : 
                           thread.priority === 'medium' ? '中' : 
                           thread.priority === 'low' ? '低' : '緊急'}
                        </Badge>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </ScrollArea>
          </CardContent>
        </Card>
      </motion.div>

      {/* Main Chat Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="flex-1 flex flex-col"
      >
        <Card className="flex-1 flex flex-col">
          {/* Chat Header */}
          <CardHeader className="border-b">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="h-5 w-5 text-primary" />
                  {activeThread?.title || 'AIコーチング'}
                </CardTitle>
                <p className="text-sm text-muted-foreground mt-1">
                  {activeThread?.description || 'あなたの成長をサポートします'}
                </p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className={getPersonalityColor(activeThread?.aiPersonality || 'collaborative')}>
                  {getPersonalityText(activeThread?.aiPersonality || 'collaborative')}
                </Badge>
                <Button variant="ghost" size="sm">
                  <MoreVertical className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </CardHeader>

          {/* Messages */}
          <CardContent className="flex-1 p-0">
            <ScrollArea className="h-[calc(100vh-20rem)]">
              <div className="p-4 space-y-4">
                {threadMessages.map((msg) => (
                  <motion.div
                    key={msg.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`flex items-start gap-3 ${
                      msg.sender === 'user' ? 'flex-row-reverse' : 'flex-row'
                    }`}
                  >
                    <Avatar className="w-8 h-8">
                      <AvatarFallback>
                        {msg.sender === 'user' ? (
                          <User className="h-4 w-4" />
                        ) : (
                          <Bot className="h-4 w-4" />
                        )}
                      </AvatarFallback>
                    </Avatar>
                    <div className={`flex-1 max-w-md ${msg.sender === 'user' ? 'text-right' : 'text-left'}`}>
                      <div
                        className={`p-3 rounded-lg ${
                          msg.sender === 'user'
                            ? 'bg-primary text-primary-foreground ml-12'
                            : 'bg-muted mr-12'
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
                      </div>
                      <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                        <span>{msg.timestamp.toLocaleTimeString('ja-JP', { hour: '2-digit', minute: '2-digit' })}</span>
                        {msg.sender === 'ai' && (
                          <>
                            <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                              <Copy className="h-3 w-3" />
                            </Button>
                            <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                              <Bookmark className="h-3 w-3" />
                            </Button>
                          </>
                        )}
                      </div>
                      {msg.metadata?.suggestedActions && (
                        <div className="mt-2 space-y-1">
                          <p className="text-xs text-muted-foreground">提案されたアクション:</p>
                          {msg.metadata.suggestedActions.map((action, index) => (
                            <Button
                              key={index}
                              variant="outline"
                              size="sm"
                              className="text-xs h-6 mr-1 mb-1"
                            >
                              {action}
                            </Button>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                ))}

                {/* Typing Indicator */}
                {isTyping && (
                  <div className="flex items-start gap-3">
                    <Avatar className="w-8 h-8">
                      <AvatarFallback>
                        <Bot className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="bg-muted p-3 rounded-lg mr-12">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>
          </CardContent>

          {/* Message Input */}
          <div className="border-t p-4">
            <div className="flex items-center gap-2">
              <Input
                placeholder="メッセージを入力してください..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
                className="flex-1"
              />
              <Button 
                onClick={handleSendMessage} 
                disabled={!message.trim() || isTyping}
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Right Sidebar - Suggestions */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="w-80 space-y-6"
      >
        {/* AI Suggestions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <Lightbulb className="h-4 w-4" />
              AI提案
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {mockCoachingSuggestions.map((suggestion) => (
              <div
                key={suggestion.id}
                className="p-3 rounded-lg border bg-muted/20 hover:bg-muted/40 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between mb-2">
                  <Badge variant="outline" className="text-xs">
                    {suggestion.type === 'how_question' ? 'HOW質問' :
                     suggestion.type === 'related_knowledge' ? '関連知識' :
                     suggestion.type === 'next_action' ? '次のアクション' : '要約'}
                  </Badge>
                  <span className="text-xs text-muted-foreground">
                    優先度: {suggestion.priority}
                  </span>
                </div>
                <h4 className="font-medium text-sm mb-1">{suggestion.title}</h4>
                <p className="text-xs text-muted-foreground">{suggestion.content}</p>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">クイックアクション</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <Button variant="outline" className="w-full justify-start">
              <Target className="mr-2 h-4 w-4" />
              目標を設定
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <FileText className="mr-2 h-4 w-4" />
              要約を生成
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <Share2 className="mr-2 h-4 w-4" />
              チャットを共有
            </Button>
            <Button variant="outline" className="w-full justify-start">
              <RefreshCw className="mr-2 h-4 w-4" />
              新しいトピック
            </Button>
          </CardContent>
        </Card>

        {/* Thread Stats */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">セッション情報</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex justify-between text-sm">
              <span>メッセージ数</span>
              <span className="font-medium">{threadMessages.length}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span>開始日時</span>
              <span className="font-medium">
                {activeThread?.createdAt.toLocaleDateString('ja-JP')}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span>最終更新</span>
              <span className="font-medium">
                {activeThread?.lastMessageAt.toLocaleDateString('ja-JP')}
              </span>
            </div>
            <div className="flex justify-between text-sm">
              <span>ステータス</span>
              <Badge variant={activeThread?.status === 'active' ? 'default' : 'secondary'} className="text-xs">
                {activeThread?.status === 'active' ? 'アクティブ' : '完了'}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
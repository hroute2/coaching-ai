'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Send,
  Bot,
  User,
  RefreshCw
} from 'lucide-react';
import { sendChatMessage, detectBeliefs, type ChatMessage as APIChatMessage, type BeliefDetectionResult } from '@/lib/api-client';
import { getBeliefAnalysisResults, getBeliefEntries, loadBeliefAnalysisFromStorage, loadBeliefEntriesFromStorage } from '@/lib/belief';
import { currentUser, mockCheckIns, type CheckIn } from '@/lib/data';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  detectedBeliefs?: BeliefDetectionResult;
}

export default function CoachChatPage() {
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [isAiEnabled, setIsAiEnabled] = useState(true);
  const [conversationHistory, setConversationHistory] = useState<APIChatMessage[]>([]);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // ユーザーの包括的なコンテキストを構築する関数
  const buildUserContext = () => {
    // データを最新状態に更新
    loadBeliefAnalysisFromStorage();
    loadBeliefEntriesFromStorage();
    
    // 信念分析結果を取得
    const beliefAnalyses = getBeliefAnalysisResults();
    const beliefEntries = getBeliefEntries();
    
    // 最近のチェックイン（最新5件）
    const recentCheckIns = mockCheckIns.slice(0, 5).map(checkin => ({
      date: checkin.date.toLocaleDateString('ja-JP'),
      productivity: checkin.metrics.productivity,
      satisfaction: checkin.metrics.satisfaction,
      energy: checkin.metrics.energy,
      stress: checkin.metrics.stress,
      completedGoals: checkin.goals.completed.length,
      blockers: checkin.goals.blockers.join(', '),
      notes: checkin.notes.slice(0, 100) // 100文字まで
    }));
    
    // 最近の信念分析結果（最新3件）
    const recentAnalyses = beliefAnalyses.slice(0, 3).map(analysis => ({
      timestamp: analysis.timestamp,
      score: analysis.overallAssessment?.score,
      empoweringBeliefs: (analysis.identifiedBeliefs || []).filter(b => b.category === 'empowering').length,
      limitingBeliefs: (analysis.identifiedBeliefs || []).filter(b => b.category === 'limiting').length,
      keyBeliefs: (analysis.identifiedBeliefs || []).slice(0, 3).map(b => `${b.belief} (${b.category})`)
    }));
    
    // 最近の信念エントリー（最新5件）
    const recentEntries = beliefEntries.slice(0, 5).map(entry => ({
      title: entry.title,
      beforeBelief: entry.beforeBelief,
      afterBelief: entry.afterBelief,
      emotionalImpact: entry.emotionalImpact,
      practiceFrequency: entry.practiceFrequency,
      tags: entry.tags
    }));
    
    return {
      name: currentUser.name,
      goals: currentUser.goals || [],
      challenges: [],
      recentCheckIns: recentCheckIns,
      recentBeliefAnalyses: recentAnalyses,
      recentBeliefEntries: recentEntries,
      totalBeliefAnalyses: beliefAnalyses.length,
      totalBeliefEntries: beliefEntries.length
    };
  };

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
        } else if (context === 'belief_coaching') {
          const beliefData = JSON.parse(decodeURIComponent(prefill));
          contextualMessage = `信念分析から相談です。以下の信念について改善したいと考えています。\n\n【特定された信念】\n"${beliefData.belief}"\n\n【カテゴリー】\n${beliefData.category === 'empowering' ? '効果的な信念' : beliefData.category === 'limiting' ? '制限的な信念' : '中立的な信念'}\n\n【影響度】\n${beliefData.impact === 'high' ? '高' : beliefData.impact === 'medium' ? '中' : '低'}影響\n\n【説明】\n${beliefData.description}\n\n${beliefData.rootCause ? `【根本原因】\n${beliefData.rootCause}\n\n` : ''}この信念について、どのように改善していけば良いでしょうか？具体的なアドバイスやアクションステップを教えてください。`;
        } else if (context === 'checkin') {
          contextualMessage = `チェックインから相談です。\n\n${decodeURIComponent(prefill)}`;
        }

        setMessage(contextualMessage);
      }
    }
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!message.trim()) return;

    const userMessage = message.trim();
    setMessage('');
    setIsTyping(true);

    // Add user message
    const newUserMessage: Message = {
      id: Date.now().toString(),
      content: userMessage,
      sender: 'user',
      timestamp: new Date()
    };
    setMessages(prev => [...prev, newUserMessage]);

    // Update conversation history for API
    const newConversationHistory: APIChatMessage[] = [
      ...conversationHistory,
      { role: 'user', content: userMessage }
    ];

    try {
      if (isAiEnabled) {
        // Call real ChatGPT API with comprehensive user context
        const userContext = buildUserContext();
        const response = await sendChatMessage(userMessage, {
          conversationHistory: newConversationHistory,
          type: 'coaching',
          userProfile: userContext
        });

        const aiMessage: Message = {
          id: (Date.now() + 1).toString(),
          content: response.message,
          sender: 'ai',
          timestamp: new Date()
        };
        setMessages(prev => [...prev, aiMessage]);

        // Update conversation history
        setConversationHistory([
          ...newConversationHistory,
          { role: 'assistant', content: response.message }
        ]);
      }
    } catch (error) {
      console.error('AI response error:', error);
      const errorResponse: Message = {
        id: (Date.now() + 1).toString(),
        content: '申し訳ございません。AI応答の取得中にエラーが発生しました。もう一度お試しください。',
        sender: 'ai',
        timestamp: new Date()
      };
      setMessages(prev => [...prev, errorResponse]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="w-full max-w-4xl flex flex-col"
      >
        <Card className="flex-1">
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="flex items-center gap-2">
                <Bot className="h-5 w-5" />
                AIコーチング
              </CardTitle>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  setMessages([]);
                  setConversationHistory([]);
                }}
              >
                <RefreshCw className="h-4 w-4" />
                リセット
              </Button>
            </div>
          </CardHeader>
          
          <CardContent className="p-0">
            <ScrollArea className="h-[calc(100vh-16rem)]">
              <div className="space-y-4 p-4">
                {messages.length === 0 && (
                  <div className="text-center text-muted-foreground py-8">
                    <Bot className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>AIコーチにご相談ください。</p>
                    <p className="text-sm">どんなことでもお話しください。</p>
                  </div>
                )}
                
                {messages.map((msg) => (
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
                      </div>
                    </div>
                  </motion.div>
                ))}

                {isTyping && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-3"
                  >
                    <Avatar className="w-8 h-8">
                      <AvatarFallback>
                        <Bot className="h-4 w-4" />
                      </AvatarFallback>
                    </Avatar>
                    <div className="bg-muted p-3 rounded-lg max-w-md">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.1s' }} />
                        <div className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
                      </div>
                    </div>
                  </motion.div>
                )}
                <div ref={messagesEndRef} />
              </div>
            </ScrollArea>
          </CardContent>

          {/* Message Input */}
          <div className="p-4 border-t">
            <div className="flex gap-2">
              <Input
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="メッセージを入力..."
                className="flex-1"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault();
                    handleSendMessage();
                  }
                }}
                disabled={isTyping}
              />
              <Button
                onClick={handleSendMessage}
                disabled={!message.trim() || isTyping}
                size="sm"
              >
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
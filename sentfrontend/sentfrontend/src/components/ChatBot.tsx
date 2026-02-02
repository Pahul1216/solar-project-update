import React, { useState, useEffect, useRef } from 'react';
import { Bot, Send, X } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { ScrollArea } from './ui/scroll-area';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { useAuth } from '../contexts/AuthContext';
import { sendMessage, getConversationHistory } from '../services/chatService';

interface Message {
  id: string;
  content: string;
  sender: 'user' | 'ai';
  timestamp: string;
}

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [conversationId, setConversationId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null); // Ref for the input field
  const { user } = useAuth();

  // Only show chatbot for school or sme users
  const shouldShowChatbot = user?.role === 'school' || user?.role === 'sme';

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  // Load conversation history when chat opens
  useEffect(() => {
    if (isOpen && conversationId) {
      loadConversationHistory();
    }
  }, [isOpen, conversationId]);

  // Focus input when chat opens
  useEffect(() => {
    if (isOpen) {
      // Small delay to ensure the input is rendered
      const timer = setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }, 100);
      
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  const loadConversationHistory = async () => {
    if (!conversationId) return;
    
    try {
      const data = await getConversationHistory(conversationId);
      const formattedMessages: Message[] = data.messages.map(msg => ({
        id: msg._id,
        content: msg.content,
        sender: msg.sender as 'user' | 'ai',
        timestamp: msg.timestamp
      }));
      setMessages(formattedMessages);
    } catch (error) {
      console.error('Error loading conversation history:', error);
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      content: inputValue,
      sender: 'user',
      timestamp: new Date().toISOString()
    };

    // Add user message to chat
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Send message to backend
      const response = await sendMessage(inputValue, conversationId || undefined);
      
      // Set conversation ID if it's a new conversation
      if (!conversationId && response.conversationId) {
        setConversationId(response.conversationId);
      }

      // Add AI response to chat
      const aiMessage: Message = {
        id: response.aiMessage._id,
        content: response.aiMessage.content,
        sender: 'ai',
        timestamp: response.aiMessage.timestamp
      };
      
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      
      // Add error message
      const errorMessage: Message = {
        id: 'error-' + Date.now(),
        content: 'Sorry, I encountered an error. Please try again.',
        sender: 'ai',
        timestamp: new Date().toISOString()
      };
      
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
      // Refocus input after sending message
      const timer = setTimeout(() => {
        if (inputRef.current) {
          inputRef.current.focus();
        }
      }, 100);
      
      return () => clearTimeout(timer);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!shouldShowChatbot) {
    return null;
  }

  return (
    <>
      {/* Chatbot Toggle Button - Fixed positioning */}
      {!isOpen && (
        <div 
          className="fixed bottom-6 right-6 z-[9999]"
          style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 9999 }}
        >
          <button
            onClick={() => setIsOpen(true)}
            className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-emerald-600 hover:from-emerald-600 hover:to-emerald-700 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center"
            aria-label="Open AI Assistant"
            style={{
              background: 'linear-gradient(135deg, #10b981, #059669)',
              boxShadow: '0 10px 25px rgba(16, 185, 129, 0.3)',
            }}
          >
            <Bot className="w-6 h-6" />
          </button>
        </div>
      )}

      {/* Chatbot Window - Fixed positioning with fixed size */}
      {isOpen && (
        <div 
          className="fixed bottom-6 right-6 z-[9999]"
          style={{ position: 'fixed', bottom: '24px', right: '24px', zIndex: 9999 }}
        >
          <div className="w-96 h-[500px] flex flex-col shadow-2xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 rounded-2xl overflow-hidden" 
               style={{ 
                 width: '24rem', 
                 height: '500px', 
                 maxWidth: '24rem', 
                 maxHeight: '500px',
                 minWidth: '24rem',
                 minHeight: '500px',
                 display: 'flex',
                 flexDirection: 'column'
               }}>
            {/* Header - Fixed at top */}
            <div 
              className="flex flex-row items-center justify-between space-y-0 p-4 border-b text-white rounded-t-2xl"
              style={{ 
                background: 'linear-gradient(90deg, #10b981, #059669)',
                minHeight: '60px',
                maxHeight: '60px',
                flexShrink: 0,
                position: 'relative',
                zIndex: 10
              }}
            >
              <div className="flex items-center space-x-2">
                <Bot className="w-5 h-5" />
                <div className="text-lg font-medium">AI Assistant</div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsOpen(false)}
                className="h-8 w-8 p-0 text-white hover:bg-white/10 hover:text-white"
                style={{ zIndex: 20 }}
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
            
            {/* Content Area - Fixed height with proper scrolling */}
            <div className="flex-1 flex flex-col bg-white dark:bg-gray-900" 
                 style={{ 
                   height: 'calc(500px - 60px)',
                   maxHeight: 'calc(500px - 60px)',
                   minHeight: 'calc(500px - 60px)',
                   display: 'flex',
                   flexDirection: 'column'
                 }}>
              {/* Messages Area - Fixed height with scrollable content */}
              <ScrollArea className="flex-1 p-4" 
                         style={{ 
                           height: 'calc(100% - 80px)',
                           maxHeight: 'calc(100% - 80px)'
                         }}>
                {messages.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center text-gray-500 dark:text-gray-400">
                    <Bot className="w-12 h-12 mb-4 text-emerald-500" />
                    <p className="mb-2 font-medium">Hello! How can I help you today?</p>
                    <p className="text-sm">Ask me about your solar installation, energy generation, or website navigation.</p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                      >
                        <div
                          className={`max-w-[80%] rounded-xl px-4 py-3 ${
                            message.sender === 'user'
                              ? 'text-white'
                              : 'bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200'
                          }`}
                          style={message.sender === 'user' ? {
                            background: 'linear-gradient(90deg, #10b981, #059669)'
                          } : {}}
                        >
                          <p className="whitespace-pre-wrap text-sm">{message.content}</p>
                          <p className={`text-xs mt-1 ${
                            message.sender === 'user' 
                              ? 'text-emerald-100' 
                              : 'text-gray-500 dark:text-gray-400'
                          }`}>
                            {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                          </p>
                        </div>
                      </div>
                    ))}
                    {isLoading && (
                      <div className="flex justify-start">
                        <div className="bg-gray-100 dark:bg-gray-800 text-gray-800 dark:text-gray-200 rounded-xl px-4 py-3">
                          <div className="flex space-x-1">
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                            <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                          </div>
                        </div>
                      </div>
                    )}
                    <div ref={messagesEndRef} />
                  </div>
                )}
              </ScrollArea>
              
              {/* Input Area - Fixed at bottom */}
              <div className="p-4 border-t border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900" 
                   style={{ 
                     flexShrink: 0,
                     minHeight: '80px',
                     maxHeight: '80px'
                   }}>
                <div className="flex space-x-2">
                  <Input
                    ref={inputRef} // Attach ref to the input field
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyPress}
                    placeholder="Type your message..."
                    disabled={isLoading}
                    className="flex-1 border-gray-300 dark:border-gray-600"
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim() || isLoading}
                    size="sm"
                    className="text-white hover:opacity-90 disabled:opacity-50"
                    style={{ background: 'linear-gradient(90deg, #10b981, #059669)' }}
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-2 text-center">
                  Ask about solar panels, energy generation, or website navigation
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ChatBot;
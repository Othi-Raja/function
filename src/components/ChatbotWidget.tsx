import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { MessageCircle, X, Send, Bot, User, Minimize2, Maximize2 } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hi! I'm your VisioLink AI assistant. I can help you with image analysis, answer questions about our platform, or assist with any technical queries. How can I help you today?",
      sender: 'ai',
      timestamp: new Date(),
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);

  const generateResponse = async (userMessage: string): Promise<string> => {
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 1500));

    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes('help') || lowerMessage.includes('how')) {
      return "I can help you with:\n• Image analysis and object detection\n• Navigating different industry modes\n• Finding services on the map\n• Technical questions about VisioLink\n• General assistance\n\nWhat specific area interests you?";
    }

    if (lowerMessage.includes('feature') || lowerMessage.includes('what can')) {
      return "VisioLink offers:\n• Advanced image analysis with YOLO detection\n• Industry-specific analysis modes (Automotive, Medical, Education)\n• AI-powered conversational assistance\n• Interactive maps for service location\n• Memory of previous interactions\n\nWhich feature would you like to explore?";
    }

    if (lowerMessage.includes('automotive') || lowerMessage.includes('car')) {
      return "Our Automotive mode specializes in vehicle damage assessment! It can:\n• Detect and analyze vehicle damage\n• Estimate repair costs\n• Suggest repair procedures\n• Find nearby repair shops\n\nWould you like to try uploading a vehicle image?";
    }

    if (lowerMessage.includes('medical') || lowerMessage.includes('health')) {
      return "Medical mode helps with medical imaging analysis:\n• Anatomical structure identification\n• Educational explanations\n• Resource recommendations\n• General health guidance\n\nRemember: Always consult healthcare professionals for medical advice!";
    }

    if (lowerMessage.includes('map') || lowerMessage.includes('location')) {
      return "Our interactive map feature helps you find:\n• Repair shops and service centers\n• Medical facilities\n• Educational institutions\n• Industry-specific services\n\nClick 'Locate Services' to access the map!";
    }

    return "I'm here to help with any questions about VisioLink! You can ask me about our features, how to use the platform, or get assistance with image analysis. What would you like to know?";
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isTyping) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputValue,
      sender: 'user',
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    try {
      const aiResponse = await generateResponse(inputValue);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('AI Response Error:', error);
    } finally {
      setIsTyping(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (!isOpen) {
    return (
      <Button
        onClick={() => setIsOpen(true)}
        className="fixed bottom-6 right-6 h-14 w-14 rounded-full shadow-xl z-50 glow-effect"
        variant="cyber"
        size="icon"
      >
        <MessageCircle className="h-6 w-6" />
      </Button>
    );
  }

  return (
    <Card className={`fixed bottom-6 right-6 z-50 bg-card border-border shadow-2xl transition-all duration-300 ${
      isMinimized ? 'w-80 h-16' : 'w-96 h-96'
    }`}>
      <CardHeader className="p-4 pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-cyber-glow flex items-center gap-2 text-sm">
          <Bot className="h-4 w-4" />
          VisioLink Assistant
        </CardTitle>
        <div className="flex gap-1">
          <Button
            onClick={() => setIsMinimized(!isMinimized)}
            variant="ghost"
            size="icon"
            className="h-6 w-6"
          >
            {isMinimized ? <Maximize2 className="h-3 w-3" /> : <Minimize2 className="h-3 w-3" />}
          </Button>
          <Button
            onClick={() => setIsOpen(false)}
            variant="ghost"
            size="icon"
            className="h-6 w-6"
          >
            <X className="h-3 w-3" />
          </Button>
        </div>
      </CardHeader>
      
      {!isMinimized && (
        <CardContent className="p-0 flex flex-col h-80">
          <ScrollArea className="flex-1 p-4">
            <div className="space-y-3">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex items-start gap-2 ${
                    message.sender === 'user' ? 'justify-end' : ''
                  }`}
                >
                  {message.sender === 'ai' && (
                    <div className="flex-shrink-0 w-6 h-6 bg-cyber-glow rounded-full flex items-center justify-center">
                      <Bot className="h-3 w-3 text-primary-foreground" />
                    </div>
                  )}
                  <div
                    className={`max-w-[75%] p-2 rounded-lg text-xs ${
                      message.sender === 'user'
                        ? 'bg-primary text-primary-foreground ml-auto'
                        : 'bg-muted text-muted-foreground'
                    }`}
                  >
                    <p className="leading-relaxed whitespace-pre-line">{message.text}</p>
                  </div>
                  {message.sender === 'user' && (
                    <div className="flex-shrink-0 w-6 h-6 bg-cyber-blue rounded-full flex items-center justify-center">
                      <User className="h-3 w-3 text-primary-foreground" />
                    </div>
                  )}
                </div>
              ))}
              {isTyping && (
                <div className="flex items-start gap-2">
                  <div className="flex-shrink-0 w-6 h-6 bg-cyber-glow rounded-full flex items-center justify-center">
                    <Bot className="h-3 w-3 text-primary-foreground animate-pulse" />
                  </div>
                  <div className="bg-muted text-muted-foreground p-2 rounded-lg">
                    <p className="text-xs">Typing...</p>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>
          
          <div className="p-3 border-t border-border">
            <div className="flex gap-2">
              <Input
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Ask me anything..."
                disabled={isTyping}
                className="flex-1 h-8 text-xs"
              />
              <Button
                onClick={handleSendMessage}
                disabled={!inputValue.trim() || isTyping}
                variant="cyber"
                size="icon"
                className="h-8 w-8"
              >
                <Send className="h-3 w-3" />
              </Button>
            </div>
          </div>
        </CardContent>
      )}
    </Card>
  );
};

export default ChatbotWidget;
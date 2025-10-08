import React, { useState, useRef, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Send, Bot, User, Loader2 } from 'lucide-react';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
}

interface ConversationalAIProps {
  imageAnalysis?: string;
  detectedObjects?: Array<{ label: string; confidence: number }>;
  industryMode: string;
}

const ConversationalAI: React.FC<ConversationalAIProps> = ({ 
  imageAnalysis, 
  detectedObjects, 
  industryMode 
}) => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages]);

  // Initialize conversation when image is analyzed
  useEffect(() => {
    if (imageAnalysis && detectedObjects && messages.length === 0) {
      const welcomeMessage: Message = {
        id: Date.now().toString(),
        text: generateInitialAnalysis(imageAnalysis, detectedObjects, industryMode),
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages([welcomeMessage]);
    }
  }, [imageAnalysis, detectedObjects, industryMode, messages.length]);

  const generateInitialAnalysis = (analysis: string, objects: Array<{ label: string; confidence: number }>, mode: string): string => {
    const objectList = objects.map(obj => obj.label).join(', ');
    
    const modeResponses = {
      automotive: `I can see ${objects.length} objects in this automotive image: ${objectList}. Based on my analysis, this appears to be a vehicle assessment scenario. I can help you understand the damage, estimate repair costs, find nearby repair shops, or guide you through insurance processes. What specific assistance do you need?`,
      medical: `I've detected ${objects.length} elements in this medical image: ${objectList}. As your medical imaging assistant, I can help explain anatomical structures, discuss potential conditions (though I cannot provide diagnosis), or guide you to appropriate medical resources. How can I assist you today?`,
      education: `I can identify ${objects.length} educational elements: ${objectList}. As your learning companion, I can explain these concepts, provide additional context, suggest related topics, or help create study materials. What would you like to explore?`,
      general: `I've analyzed your image and found ${objects.length} objects: ${objectList}. I'm here to help explain what I see, answer questions about the image, or discuss anything else you'd like to know. How can I assist you?`
    };

    return modeResponses[mode as keyof typeof modeResponses] || modeResponses.general;
  };

  const generateResponse = async (userMessage: string): Promise<string> => {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));

    // Generate contextual responses based on user input and current context
    const lowerMessage = userMessage.toLowerCase();
    
    if (lowerMessage.includes('cost') || lowerMessage.includes('price') || lowerMessage.includes('estimate')) {
      if (industryMode === 'automotive') {
        return "Based on the visible damage, I estimate repair costs could range from $800-$2,500 depending on the severity and parts needed. For a precise estimate, I recommend getting quotes from 2-3 certified repair shops. Would you like me to help you find nearby service centers?";
      }
      return "I'd be happy to help with cost-related information. Could you be more specific about what type of cost estimate you're looking for?";
    }

    if (lowerMessage.includes('repair') || lowerMessage.includes('fix')) {
      if (industryMode === 'automotive') {
        return "For the damage I observed, typical repair steps include: 1) Assessment by certified technician, 2) Parts ordering (if needed), 3) Body work and painting, 4) Quality inspection. Timeline is usually 3-7 business days. Would you like recommendations for repair shops in your area?";
      }
      return "I can provide general guidance on repair processes. What specific type of repair are you interested in learning about?";
    }

    if (lowerMessage.includes('insurance') || lowerMessage.includes('claim')) {
      return "For insurance claims, I recommend: 1) Document everything with photos, 2) Contact your insurance provider immediately, 3) Get official repair estimates, 4) Keep all receipts. Most insurers have 24/7 claim hotlines. Do you need help with any specific part of the claims process?";
    }

    if (lowerMessage.includes('find') || lowerMessage.includes('locate') || lowerMessage.includes('near')) {
      return "I can help you locate services! You can use our interactive map feature to find nearby repair shops, medical facilities, or educational resources. Just click on 'Locate Services' in the navigation. What type of service are you looking for?";
    }

    if (lowerMessage.includes('how') || lowerMessage.includes('what') || lowerMessage.includes('explain')) {
      return "I'm designed to analyze images and provide contextual assistance. I can explain what I see, suggest next steps, help with cost estimates, locate services, and answer questions about the analysis. I also remember our conversation to provide better assistance. What specific aspect would you like me to explain?";
    }

    // Default responses based on industry mode
    const defaultResponses = {
      automotive: "I understand you're dealing with vehicle-related concerns. I can help with damage assessment, repair guidance, cost estimates, or finding service providers. What specific assistance do you need?",
      medical: "I'm here to help with medical imaging questions and provide general health information. Please note that I cannot provide medical diagnosis - always consult healthcare professionals for medical advice. How can I assist you?",
      education: "As your educational assistant, I can explain concepts, provide learning resources, and help with study materials. What subject or topic would you like to explore?",
      general: "I'm here to help! I can analyze images, answer questions, provide guidance, and assist with various tasks. What would you like to know or discuss?"
    };

    return defaultResponses[industryMode as keyof typeof defaultResponses] || defaultResponses.general;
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
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: "I apologize, but I'm having trouble processing your request right now. Please try again in a moment.",
        sender: 'ai',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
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

  return (
    <Card className="w-full max-w-4xl mx-auto bg-card border-border glow-effect">
      <CardHeader>
        <CardTitle className="text-cyber-glow flex items-center gap-2">
          <Bot className="h-5 w-5" />
          AI Assistant ({industryMode})
        </CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <ScrollArea className="h-96 p-4">
          <div className="space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex items-start gap-3 ${
                  message.sender === 'user' ? 'justify-end' : ''
                }`}
              >
                {message.sender === 'ai' && (
                  <div className="flex-shrink-0 w-8 h-8 bg-cyber-glow rounded-full flex items-center justify-center">
                    <Bot className="h-4 w-4 text-primary-foreground" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] p-3 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-primary text-primary-foreground ml-auto'
                      : 'bg-muted text-muted-foreground'
                  }`}
                >
                  <p className="text-sm leading-relaxed">{message.text}</p>
                  <span className="text-xs opacity-70 mt-1 block">
                    {message.timestamp.toLocaleTimeString()}
                  </span>
                </div>
                {message.sender === 'user' && (
                  <div className="flex-shrink-0 w-8 h-8 bg-cyber-blue rounded-full flex items-center justify-center">
                    <User className="h-4 w-4 text-primary-foreground" />
                  </div>
                )}
              </div>
            ))}
            {isTyping && (
              <div className="flex items-start gap-3">
                <div className="flex-shrink-0 w-8 h-8 bg-cyber-glow rounded-full flex items-center justify-center">
                  <Loader2 className="h-4 w-4 text-primary-foreground animate-spin" />
                </div>
                <div className="bg-muted text-muted-foreground p-3 rounded-lg">
                  <p className="text-sm">AI is thinking...</p>
                </div>
              </div>
            )}
            <div ref={scrollRef} />
          </div>
        </ScrollArea>
        <div className="p-4 border-t border-border">
          <div className="flex gap-2">
            <Input
              ref={inputRef}
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything about the image or how I can help..."
              disabled={isTyping}
              className="flex-1"
            />
            <Button
              onClick={handleSendMessage}
              disabled={!inputValue.trim() || isTyping}
              variant="cyber"
              size="icon"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default ConversationalAI;
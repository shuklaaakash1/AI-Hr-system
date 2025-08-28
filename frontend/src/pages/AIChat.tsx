import React, { useState, useRef, useEffect } from 'react';
import { 
  PaperAirplaneIcon, 
  SparklesIcon, 
  UserIcon, 
  ChatBubbleLeftRightIcon,
  DocumentTextIcon,
  QuestionMarkCircleIcon,
  LightBulbIcon
} from '@heroicons/react/24/outline';
import { motion, AnimatePresence } from 'framer-motion';

interface Message {
  id: string;
  text: string;
  sender: 'user' | 'ai';
  timestamp: Date;
  type: 'text' | 'suggestion' | 'action';
}

interface Suggestion {
  text: string;
  icon: React.ComponentType<any>;
  category: string;
}

const AIChat: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: '1',
      text: "Hello! I'm your AI HR assistant. I'm here to help you with any questions about policies, benefits, onboarding, or general HR inquiries. How can I assist you today?",
      sender: 'ai',
      timestamp: new Date(),
      type: 'text'
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestions: Suggestion[] = [
    { text: "What are my benefits?", icon: DocumentTextIcon, category: "Benefits" },
    { text: "How do I request time off?", icon: QuestionMarkCircleIcon, category: "Time Off" },
    { text: "What's the dress code policy?", icon: LightBulbIcon, category: "Policies" },
    { text: "How do I update my information?", icon: DocumentTextIcon, category: "Profile" },
    { text: "What training programs are available?", icon: LightBulbIcon, category: "Training" },
    { text: "How do I report an issue?", icon: QuestionMarkCircleIcon, category: "Support" }
  ];

  const categories = ['All', 'Benefits', 'Time Off', 'Policies', 'Profile', 'Training', 'Support'];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputText.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: inputText,
      sender: 'user',
      timestamp: new Date(),
      type: 'text'
    };

    setMessages(prev => [...prev, userMessage]);
    setInputText('');
    setIsTyping(true);

    // Simulate AI response
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputText);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        text: aiResponse,
        sender: 'ai',
        timestamp: new Date(),
        type: 'text'
      };
      setMessages(prev => [...prev, aiMessage]);
      setIsTyping(false);
    }, 1500);
  };

  const generateAIResponse = (userInput: string): string => {
    const input = userInput.toLowerCase();
    
    if (input.includes('benefit') || input.includes('insurance')) {
      return "Our company offers comprehensive health, dental, and vision insurance. We also provide 401(k) matching, flexible spending accounts, and wellness programs. You can view all benefits details in your employee portal under the Benefits section.";
    } else if (input.includes('time off') || input.includes('vacation') || input.includes('pto')) {
      return "You can request time off through the HR portal. Full-time employees get 20 PTO days per year, plus 10 paid holidays. Submit requests at least 2 weeks in advance for approval. You can also check your current PTO balance in the portal.";
    } else if (input.includes('dress code') || input.includes('attire')) {
      return "We have a business casual dress code. This includes collared shirts, slacks or khakis, and closed-toe shoes. Jeans are acceptable on Fridays. Please avoid overly casual clothing like shorts, flip-flops, or revealing attire.";
    } else if (input.includes('update') || input.includes('information') || input.includes('profile')) {
      return "You can update your personal information in the employee portal under 'My Profile'. This includes contact details, emergency contacts, and tax information. For legal name changes, please contact HR directly with supporting documentation.";
    } else if (input.includes('training') || input.includes('program')) {
      return "We offer various training programs including leadership development, technical skills, and compliance training. Check the Learning Management System (LMS) for available courses. You can also request specific training through your manager.";
    } else if (input.includes('report') || input.includes('issue') || input.includes('problem')) {
      return "For urgent issues, contact your manager or HR directly. For non-urgent concerns, use the anonymous reporting system in the portal. We take all reports seriously and will investigate promptly while maintaining confidentiality.";
    } else {
      return "I understand you're asking about that. Let me connect you with the right information. Could you please provide more specific details about what you need help with? I'm here to assist with HR policies, benefits, onboarding, and general workplace questions.";
    }
  };

  const handleSuggestionClick = (suggestion: Suggestion) => {
    setInputText(suggestion.text);
    setSelectedCategory(suggestion.category);
  };

  const filteredSuggestions = selectedCategory && selectedCategory !== 'All' 
    ? suggestions.filter(s => s.category === selectedCategory)
    : suggestions;

  return (
    <div className="flex h-[calc(100vh-200px)] bg-gray-50">
      {/* Chat Interface */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center space-x-3">
            <div className="h-10 w-10 rounded-full bg-purple-100 flex items-center justify-center">
              <SparklesIcon className="h-6 w-6 text-purple-600" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-gray-900">AI HR Assistant</h2>
              <p className="text-sm text-gray-600">Powered by advanced AI to help with all your HR needs</p>
            </div>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          <AnimatePresence>
            {messages.map((message) => (
              <motion.div
                key={message.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex items-start space-x-3 max-w-3xl ${message.sender === 'user' ? 'flex-row-reverse space-x-reverse' : ''}`}>
                  <div className={`h-8 w-8 rounded-full flex items-center justify-center ${
                    message.sender === 'user' 
                      ? 'bg-blue-100' 
                      : 'bg-purple-100'
                  }`}>
                    {message.sender === 'user' ? (
                      <UserIcon className="h-5 w-5 text-blue-600" />
                    ) : (
                      <SparklesIcon className="h-5 w-5 text-purple-600" />
                    )}
                  </div>
                  <div className={`px-4 py-3 rounded-lg ${
                    message.sender === 'user'
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-gray-900 border border-gray-200'
                  }`}>
                    <p className="text-sm">{message.text}</p>
                    <p className={`text-xs mt-2 ${
                      message.sender === 'user' ? 'text-blue-100' : 'text-gray-500'
                    }`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Typing Indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-start"
            >
              <div className="flex items-start space-x-3">
                <div className="h-8 w-8 rounded-full bg-purple-100 flex items-center justify-center">
                  <SparklesIcon className="h-5 w-5 text-purple-600" />
                </div>
                <div className="px-4 py-3 rounded-lg bg-white border border-gray-200">
                  <div className="flex space-x-1">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="bg-white border-t border-gray-200 p-6">
          <div className="flex space-x-4">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSendMessage()}
              placeholder="Ask me anything about HR policies, benefits, or workplace questions..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
            />
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleSendMessage}
              disabled={!inputText.trim()}
              className="px-6 py-3 bg-purple-600 text-white rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <PaperAirplaneIcon className="h-5 w-5" />
            </motion.button>
          </div>
        </div>
      </div>

      {/* Suggestions Sidebar */}
      <div className="w-80 bg-white border-l border-gray-200 p-6">
        <div className="mb-6">
          <h3 className="text-lg font-medium text-gray-900 mb-4">Quick Questions</h3>
          
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-4">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category === 'All' ? null : category)}
                className={`px-3 py-1 text-xs rounded-full transition-colors ${
                  selectedCategory === category || (!selectedCategory && category === 'All')
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* Suggestions List */}
          <div className="space-y-3">
            {filteredSuggestions.map((suggestion, index) => (
              <motion.button
                key={index}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleSuggestionClick(suggestion)}
                className="w-full text-left p-3 rounded-lg border border-gray-200 hover:border-purple-300 hover:bg-purple-50 transition-colors group"
              >
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-purple-100 rounded-lg group-hover:bg-purple-200 transition-colors">
                    <suggestion.icon className="h-4 w-4 text-purple-600" />
                  </div>
                  <span className="text-sm text-gray-700 group-hover:text-purple-700 transition-colors">
                    {suggestion.text}
                  </span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>

        {/* AI Capabilities */}
        <div className="border-t border-gray-200 pt-6">
          <h4 className="text-sm font-medium text-gray-900 mb-3">What I can help with:</h4>
          <div className="space-y-2 text-xs text-gray-600">
            <div className="flex items-center space-x-2">
              <ChatBubbleLeftRightIcon className="h-4 w-4 text-purple-500" />
              <span>HR Policy Questions</span>
            </div>
            <div className="flex items-center space-x-2">
              <DocumentTextIcon className="h-4 w-4 text-purple-500" />
              <span>Benefits & Insurance</span>
            </div>
            <div className="flex items-center space-x-2">
              <QuestionMarkCircleIcon className="h-4 w-4 text-purple-500" />
              <span>Onboarding Support</span>
            </div>
            <div className="flex items-center space-x-2">
              <LightBulbIcon className="h-4 w-4 text-purple-500" />
              <span>Workplace Guidance</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIChat;

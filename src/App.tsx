import React, { useState, useRef, useEffect } from 'react';
import { Sparkles, Stars, Lightbulb, Trash, Sun, Moon } from 'lucide-react';
import { Message, Emotion } from './types';
import EmotionSelector from './components/EmotionSelector';
import ChatMessage from './components/ChatMessage';
import ChatInput from './components/ChatInput';
import { getEmotionByName, getEmotionalResponse, emotions } from './utils/emotions';

function App() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome-1',
      content: "Hello, I'm Gemini. How can I help you today? You can select an emotion from the buttons above to let me know how you're feeling.",
      sender: 'ai',
      timestamp: new Date(),
    },
  ]);
  
  const [currentEmotion, setCurrentEmotion] = useState<Emotion>({
    name: 'Calm',
    color: 'bg-indigo-100',
    textColor: 'text-indigo-800',
  });
  
  const [darkMode, setDarkMode] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const [lastResponseMap] = useState(new Map<string, string>());

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const detectEmotion = (text: string): string | null => {
    // Create a map of all emotion names in lowercase for easier matching
    const emotionMap = emotions.reduce((acc, emotion) => {
      acc[emotion.name.toLowerCase()] = emotion.name;
      return acc;
    }, {} as Record<string, string>);
    
    // Convert text to lowercase for case-insensitive matching
    const lowerText = text.toLowerCase();
    
    // Check for exact emotion names or variations
    for (const [emotionKey, emotionName] of Object.entries(emotionMap)) {
      // Check for exact match ("I am happy") or variations ("feeling happy", "I'm happy", etc.)
      const patterns = [
        new RegExp(`\\b${emotionKey}\\b`, 'i'),  // Word boundary for exact match
        new RegExp(`feel(?:ing)? ${emotionKey}`, 'i'),
        new RegExp(`(?:i am|i'm|im) ${emotionKey}`, 'i'),
        new RegExp(`(?:quite|very|so|really) ${emotionKey}`, 'i'),
        new RegExp(`bit ${emotionKey}`, 'i')
      ];
      
      for (const pattern of patterns) {
        if (pattern.test(lowerText)) {
          return emotionName;
        }
      }
    }
    
    return null;
  };

  const getUniqueEmotionalResponse = (emotion: string): string => {
    const emotionKey = emotion.toLowerCase();
    let response = getEmotionalResponse(emotion);
    
    // If we've seen this response before for this emotion, try again (up to 3 attempts)
    if (lastResponseMap.has(emotionKey) && lastResponseMap.get(emotionKey) === response) {
      for (let i = 0; i < 3; i++) {
        const newResponse = getEmotionalResponse(emotion);
        if (newResponse !== lastResponseMap.get(emotionKey)) {
          response = newResponse;
          break;
        }
      }
    }
    
    // Store this response
    lastResponseMap.set(emotionKey, response);
    return response;
  };

  const handleSendMessage = async (content: string) => {
    // Add user message
    const userMessageId = `user-${Date.now()}`;
    const userMessage: Message = {
      id: userMessageId,
      content,
      sender: 'user',
      timestamp: new Date(),
    };
    
    setMessages((prev) => [...prev, userMessage]);
    
    // Add loading message
    const loadingMessageId = `loading-${Date.now()}`;
    const loadingMessage: Message = {
      id: loadingMessageId,
      content: '',
      sender: 'ai',
      timestamp: new Date(),
      isLoading: true,
    };
    
    setMessages((prev) => [...prev, loadingMessage]);
    
    // Check if message contains emotion keywords
    const detectedEmotion = detectEmotion(content);
    
    if (detectedEmotion) {
      const newEmotion = getEmotionByName(detectedEmotion);
      setCurrentEmotion(newEmotion);
    }
    
    // Simulate AI thinking
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Generate AI response
    let aiResponse = '';
    
    if (detectedEmotion) {
      aiResponse = `I notice you're feeling ${detectedEmotion.toLowerCase()}. ${getUniqueEmotionalResponse(detectedEmotion)}`;
    } else if (content.toLowerCase().includes('color') || content.toLowerCase().includes('theme')) {
      aiResponse = `I've set the theme to match the ${currentEmotion.name.toLowerCase()} emotion. The background color reflects this mood. Would you like to try a different emotion?`;
    } else if (content.toLowerCase().includes('help') || content.toLowerCase().includes('support')) {
      aiResponse = "I'm here to provide emotional support. You can tell me how you're feeling, and I'll respond accordingly. You can also use the emotion buttons above to change the theme. How can I assist you today?";
    } else if (content.toLowerCase().includes('voice') || content.toLowerCase().includes('speak')) {
      aiResponse = "You can use the microphone button to speak to me. Just click it and start talking. I'll listen and respond to what you say.";
    } else if (content.toLowerCase().includes('image') || content.toLowerCase().includes('file') || content.toLowerCase().includes('upload')) {
      aiResponse = "You can upload images or files using the upload button. I'll analyze them and provide insights based on their content.";
    } else if (content.toLowerCase().includes('dark') || content.toLowerCase().includes('light')) {
      const newMode = !darkMode;
      setDarkMode(newMode);
      aiResponse = `I've switched to ${newMode ? 'dark' : 'light'} mode for you. Is this better for your eyes?`;
    } else if (content.toLowerCase().includes('math') || content.toLowerCase().includes('calculate') || content.toLowerCase().includes('solve')) {
      // Handle math problems
      try {
        // Extract numbers and operations
        const mathExpression = content.replace(/[^0-9+\-*/().]/g, '');
        if (mathExpression) {
          // Simple eval for basic math (in a real app, use a safer math parser)
          const result = eval(mathExpression);
          aiResponse = `I've calculated the result: ${mathExpression} = ${result}`;
        } else {
          aiResponse = "I'd be happy to help with math problems. Could you provide the specific calculation you'd like me to solve?";
        }
      } catch (error) {
        aiResponse = "I couldn't solve that math problem. Could you please rephrase it or provide a clearer expression?";
      }
    } else {
      // Generic response
      aiResponse = `Thank you for your message. I'm here to help with any questions or concerns you might have. Is there anything specific you'd like to know about emotional well-being or how I can support you today?`;
    }
    
    // Remove loading message and add real response
    const responseId = `ai-${Date.now()}`;
    setMessages((prev) => 
      prev.filter(msg => msg.id !== loadingMessageId).concat({
        id: responseId,
        content: aiResponse,
        sender: 'ai',
        timestamp: new Date(),
      })
    );
  };

  const handleSelectEmotion = (emotion: Emotion) => {
    setCurrentEmotion(emotion);
    
    // Add loading message
    const loadingMessageId = `loading-emotion-${Date.now()}`;
    const loadingMessage: Message = {
      id: loadingMessageId,
      content: '',
      sender: 'ai',
      timestamp: new Date(),
      isLoading: true,
    };
    
    setMessages((prev) => [...prev, loadingMessage]);
    
    // Simulate AI thinking
    setTimeout(() => {
      // Remove loading message and add real response
      const responseId = `ai-emotion-${Date.now()}`;
      setMessages((prev) => 
        prev.filter(msg => msg.id !== loadingMessageId).concat({
          id: responseId,
          content: getUniqueEmotionalResponse(emotion.name),
          sender: 'ai',
          timestamp: new Date(),
        })
      );
    }, 1000);
  };

  const handleFileAnalysis = (result: string) => {
    // Add loading message
    const loadingMessageId = `loading-file-${Date.now()}`;
    const loadingMessage: Message = {
      id: loadingMessageId,
      content: '',
      sender: 'ai',
      timestamp: new Date(),
      isLoading: true,
    };
    
    setMessages((prev) => [...prev, loadingMessage]);
    
    // Simulate AI thinking
    setTimeout(() => {
      // Remove loading message and add real response
      const responseId = `ai-file-${Date.now()}`;
      setMessages((prev) => 
        prev.filter(msg => msg.id !== loadingMessageId).concat({
          id: responseId,
          content: result,
          sender: 'ai',
          timestamp: new Date(),
        })
      );
    }, 1500);
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'welcome-reset',
        content: "Hello, I'm Gemini. How can I help you today? You can select an emotion from the buttons above to let me know how you're feeling.",
        sender: 'ai',
        timestamp: new Date(),
      },
    ]);
  };

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  return (
    <div className={`min-h-screen transition-colors duration-300 ${darkMode ? 'bg-gray-900 text-white' : `${currentEmotion.color} text-gray-800`}`}>
      <header className={`${darkMode ? 'bg-gray-800' : 'bg-white'} shadow-sm py-4 px-6 transition-colors duration-300`}>
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="bg-blue-600 text-white p-2 rounded-full">
              <Stars size={24} />
            </div>
            <h1 className={`text-xl font-semibold ${darkMode ? 'text-white' : 'text-gray-800'}`}>Gemini AI</h1>
          </div>
          <div className="flex items-center gap-3">
            <button 
              onClick={toggleDarkMode}
              className={`p-2 rounded-full ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700'} hover:opacity-90`}
              title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            >
              {darkMode ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button 
              onClick={clearChat}
              className={`p-2 rounded-full ${darkMode ? 'bg-gray-700 text-gray-300' : 'bg-gray-200 text-gray-700'} hover:opacity-90`}
              title="Clear chat"
            >
              <Trash size={20} />
            </button>
          </div>
        </div>
      </header>
      
      <main className="flex-1 flex flex-col max-w-4xl mx-auto w-full p-4">
        <div className={`${darkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg shadow-lg p-4 mb-4 transition-colors duration-300`}>
          <h2 className={`text-lg font-medium mb-2 ${darkMode ? 'text-white' : 'text-gray-800'}`}>How are you feeling today?</h2>
          <EmotionSelector onSelectEmotion={handleSelectEmotion} />
        </div>
        
        <div className={`flex-1 ${darkMode ? 'bg-gray-800/90' : 'bg-white/80'} rounded-lg shadow-lg p-4 mb-4 overflow-y-auto transition-colors duration-300`}>
          <div className="space-y-2">
            {messages.map((message) => (
              <ChatMessage 
                key={message.id} 
                message={message} 
                bgColor={darkMode ? 'bg-gray-700' : currentEmotion.color}
                textColor={darkMode ? 'text-white' : currentEmotion.textColor}
              />
            ))}
            <div ref={messagesEndRef} />
          </div>
        </div>
        
        <ChatInput 
          onSendMessage={handleSendMessage} 
          onFileAnalysis={handleFileAnalysis}
        />
        
        <div className="text-center text-xs mt-4 text-gray-500">
          Gemini can make mistakes, so double-check its responses.
        </div>
      </main>
    </div>
  );
}

export default App;
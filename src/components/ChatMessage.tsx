import React from 'react';
import { Message } from '../types';
import { Stars } from 'lucide-react';
import LoadingDots from './LoadingDots';

interface ChatMessageProps {
  message: Message;
  bgColor: string;
  textColor: string;
}

const ChatMessage: React.FC<ChatMessageProps> = ({ message, bgColor, textColor }) => {
  const isAi = message.sender === 'ai';
  
  return (
    <div className={`flex ${isAi ? 'justify-start' : 'justify-end'} mb-4`}>
      <div className={`flex max-w-[80%] ${isAi ? 'flex-row' : 'flex-row-reverse'}`}>
        <div className={`flex items-center justify-center h-10 w-10 rounded-full ${isAi ? 'bg-blue-600' : 'bg-gray-700'} text-white`}>
          {isAi ? <Stars size={20} /> : <div className="h-5 w-5 rounded-full bg-white"></div>}
        </div>
        <div className={`mx-2 px-4 py-3 rounded-2xl ${isAi ? `${bgColor} ${textColor}` : 'bg-gray-700 text-white'}`}>
          {message.isLoading ? (
            <LoadingDots />
          ) : (
            <>
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
              <p className="text-xs opacity-70 mt-1">
                {new Date(message.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default ChatMessage;
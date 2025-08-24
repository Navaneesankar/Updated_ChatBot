import React, { useState, useRef, useEffect } from 'react';
import { Send, Paperclip, Mic, MicOff } from 'lucide-react';
import VoiceInput from './VoiceInput';
import FileUpload from './FileUpload';

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  onFileAnalysis: (result: string) => void;
}

const ChatInput: React.FC<ChatInputProps> = ({ onSendMessage, onFileAnalysis }) => {
  const [message, setMessage] = useState('');
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 150)}px`;
    }
  }, [message]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message.trim());
      setMessage('');
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  const handleVoiceInput = (text: string) => {
    if (text.trim()) {
      onSendMessage(text.trim());
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex items-end gap-2 bg-white p-4 rounded-full shadow-lg border border-gray-200 max-w-4xl mx-auto w-full">
      <div className="flex gap-2">
        <VoiceInput onVoiceInput={handleVoiceInput} />
        <FileUpload onFileAnalysis={onFileAnalysis} />
      </div>
      
      <textarea
        ref={textareaRef}
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Ask Gemini..."
        className="flex-1 resize-none border-0 bg-transparent p-2 focus:ring-0 focus:outline-none max-h-[150px] text-gray-700"
        rows={1}
      />
      
      <button
        type="submit"
        disabled={!message.trim()}
        className={`p-2 rounded-full ${message.trim() ? 'bg-blue-600 text-white' : 'bg-gray-200 text-gray-500'} hover:opacity-90 transition-colors`}
      >
        <Send size={20} />
      </button>
    </form>
  );
};

export default ChatInput;
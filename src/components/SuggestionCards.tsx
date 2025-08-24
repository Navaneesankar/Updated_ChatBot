import React from 'react';
import { Lightbulb, Code, Sparkles, Palette } from 'lucide-react';

interface SuggestionCardProps {
  onSelectSuggestion: (suggestion: string) => void;
}

const SuggestionCards: React.FC<SuggestionCardProps> = ({ onSelectSuggestion }) => {
  const suggestions = [
    {
      title: "Design a home office setup for remote work under $500",
      icon: <Palette size={20} className="text-blue-500" />
    },
    {
      title: "How can I level up my web development expertise in 2025?",
      icon: <Code size={20} className="text-green-500" />
    },
    {
      title: "Suggest some useful tools for debugging JavaScript",
      icon: <Lightbulb size={20} className="text-amber-500" />
    },
    {
      title: "Create a React JS component for the simple todo list app.",
      icon: <Sparkles size={20} className="text-purple-500" />
    }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
      {suggestions.map((suggestion, index) => (
        <button
          key={index}
          onClick={() => onSelectSuggestion(suggestion.title)}
          className="bg-blue-50 hover:bg-blue-100 text-left p-4 rounded-xl transition-all duration-200 group relative overflow-hidden"
        >
          <p className="text-gray-800 font-medium">{suggestion.title}</p>
          <div className="absolute bottom-3 right-3 opacity-70 group-hover:opacity-100 transition-opacity">
            {suggestion.icon}
          </div>
        </button>
      ))}
    </div>
  );
};

export default SuggestionCards;
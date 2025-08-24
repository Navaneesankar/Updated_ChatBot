import React from 'react';
import { Emotion } from '../types';
import { emotions } from '../utils/emotions';

interface EmotionSelectorProps {
  onSelectEmotion: (emotion: Emotion) => void;
}

const EmotionSelector: React.FC<EmotionSelectorProps> = ({ onSelectEmotion }) => {
  return (
    <div className="flex flex-wrap gap-2 mb-4">
      {emotions.map((emotion) => (
        <button
          key={emotion.name}
          onClick={() => onSelectEmotion(emotion)}
          className={`${emotion.color} ${emotion.textColor} px-4 py-2 rounded-full transition-transform hover:scale-105 text-sm font-medium shadow-sm hover:shadow-md`}
        >
          {emotion.name}
        </button>
      ))}
    </div>
  );
};

export default EmotionSelector;
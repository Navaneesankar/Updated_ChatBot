import { Emotion } from '../types';

export const emotions: Emotion[] = [
  { 
    name: 'Happy', 
    color: 'bg-blue-100', 
    textColor: 'text-blue-800' 
  },
  { 
    name: 'Calm', 
    color: 'bg-indigo-100', 
    textColor: 'text-indigo-800' 
  },
  { 
    name: 'Excited', 
    color: 'bg-purple-100', 
    textColor: 'text-purple-800' 
  },
  { 
    name: 'Sad', 
    color: 'bg-gray-200', 
    textColor: 'text-gray-800' 
  },
  { 
    name: 'Anxious', 
    color: 'bg-amber-100', 
    textColor: 'text-amber-800' 
  },
  { 
    name: 'Angry', 
    color: 'bg-red-100', 
    textColor: 'text-red-800' 
  },
  { 
    name: 'Hopeful', 
    color: 'bg-green-100', 
    textColor: 'text-green-800' 
  },
  { 
    name: 'Confused', 
    color: 'bg-orange-100', 
    textColor: 'text-orange-800' 
  },
  { 
    name: 'Grateful', 
    color: 'bg-teal-100', 
    textColor: 'text-teal-800' 
  },
  { 
    name: 'Curious', 
    color: 'bg-cyan-100', 
    textColor: 'text-cyan-800' 
  },
  { 
    name: 'Proud', 
    color: 'bg-rose-100', 
    textColor: 'text-rose-800' 
  },
  { 
    name: 'Peaceful', 
    color: 'bg-sky-100', 
    textColor: 'text-sky-800' 
  },
  { 
    name: 'Inspired', 
    color: 'bg-violet-100', 
    textColor: 'text-violet-800' 
  },
  { 
    name: 'Loved', 
    color: 'bg-pink-100', 
    textColor: 'text-pink-800' 
  },
  { 
    name: 'Confident', 
    color: 'bg-emerald-100', 
    textColor: 'text-emerald-800' 
  },
  { 
    name: 'Overwhelmed', 
    color: 'bg-slate-200', 
    textColor: 'text-slate-800' 
  },
  { 
    name: 'Nostalgic', 
    color: 'bg-amber-100', 
    textColor: 'text-amber-800' 
  },
  { 
    name: 'Amused', 
    color: 'bg-fuchsia-100', 
    textColor: 'text-fuchsia-800' 
  },
  { 
    name: 'Surprised', 
    color: 'bg-lime-100', 
    textColor: 'text-lime-800' 
  },
  { 
    name: 'Content', 
    color: 'bg-blue-100', 
    textColor: 'text-blue-800' 
  }
];

export const getEmotionByName = (name: string): Emotion => {
  const emotion = emotions.find(e => e.name.toLowerCase() === name.toLowerCase());
  return emotion || emotions[0];
};

export const getEmotionalResponse = (emotion: string): string => {
  const responses: Record<string, string[]> = {
    happy: [
      "I'm glad you're feeling happy! That positive energy can be contagious.",
      "Happiness is such a wonderful state of mind. What's bringing you joy today?",
      "It's great to see you in high spirits! How can I help maintain this positive mood?",
      "Your happiness brightens our conversation. Is there something specific that's making you feel this way?",
      "That happy energy comes through even in text! What's contributed to your good mood?"
    ],
    calm: [
      "There's something special about feeling calm and centered. How did you achieve this peaceful state?",
      "A calm mind is like a still lake - clear and reflective. What helps you maintain this tranquility?",
      "I appreciate connecting with you in this serene moment. What practices help you find this calmness?",
      "Calmness is a superpower in our busy world. How can I help preserve this peaceful state for you?",
      "That sense of calm can be so restorative. What brought you to this centered place today?"
    ],
    excited: [
      "Your excitement is palpable! What has you so energized today?",
      "That enthusiasm comes through clearly! What's sparked this excitement?",
      "I love connecting with you when you're feeling excited! What are you looking forward to?",
      "Excitement often leads to creative thinking and new possibilities. What's got your energy flowing?",
      "Your excited state is contagious! I'd love to hear more about what's generating this enthusiasm."
    ],
    sad: [
      "I notice you're feeling sad. Remember that all emotions, even difficult ones, serve a purpose in our lives.",
      "Sadness can be heavy to carry. Would sharing what's on your mind help lighten the load a bit?",
      "I'm here with you in this moment of sadness. Sometimes just being acknowledged can help.",
      "When we're sad, it's often because something matters deeply to us. Would you like to talk about what's important to you right now?",
      "Sadness visits everyone sometimes. Is there anything specific weighing on your heart today?"
    ],
    anxious: [
      "Anxiety can feel overwhelming. Taking slow, deep breaths might help ground you in this moment.",
      "When anxiety rises, it can help to name what you're feeling specifically. What aspects feel most concerning right now?",
      "Anxiety often focuses on future uncertainties. Would it help to explore what specific worries are on your mind?",
      "I notice you're feeling anxious. Sometimes breaking down big concerns into smaller pieces can make them more manageable.",
      "That anxious feeling is your mind trying to protect you. Let's work together to understand what's triggering it."
    ],
    angry: [
      "I can sense your frustration. Anger often signals that something important to us has been violated or threatened.",
      "Anger can be a powerful force. What would constructive expression of this energy look like for you right now?",
      "When we're angry, our bodies respond with energy. Is there a physical activity that might help channel some of this intensity?",
      "Behind anger, there's often another emotion like hurt or fear. Does that resonate with what you're experiencing?",
      "Your anger is valid. Would it help to explore what boundaries or values might have been crossed?"
    ],
    hopeful: [
      "Hope is like a light in darkness. What's inspiring this positive outlook for you?",
      "That sense of hope can be so motivating. What possibilities are you seeing on the horizon?",
      "Hopeful energy often comes with new ideas and fresh perspectives. What's changed in your thinking?",
      "I'm glad you're feeling hopeful. What small steps might move you toward what you're hoping for?",
      "Hope can be such a resilient force. What's nurturing this optimistic feeling for you?"
    ],
    confused: [
      "Confusion can be uncomfortable, but it's often the first step toward greater clarity. What aspects feel most unclear?",
      "When we're confused, it can help to identify what we do know for certain, even if it's just a few things. What feels solid right now?",
      "Confusion sometimes happens when we're learning something new or challenging old assumptions. Does that fit your experience?",
      "I understand you're feeling confused. Would it help to break down the situation into smaller pieces to examine?",
      "That sense of confusion is completely natural when facing complex situations. Which part would be most helpful to clarify first?"
    ],
    grateful: [
      "Gratitude can be such a nourishing practice. What specific things are you appreciating right now?",
      "That grateful perspective can transform ordinary moments into meaningful ones. What's caught your attention today?",
      "I find it inspiring when people connect with gratitude. How does this appreciation affect other aspects of your day?",
      "Gratitude often helps us notice what's going well, even during challenges. What positive elements are you recognizing?",
      "Your grateful spirit comes through clearly. What practices help you maintain this appreciative outlook?"
    ],
    curious: [
      "Curiosity is the gateway to discovery! What questions are sparking your interest today?",
      "That curious mindset can lead to fascinating insights. What are you most interested in exploring?",
      "I appreciate your curiosity - it's how we grow and learn. What's captured your attention recently?",
      "Curious minds find wonder in the everyday. What's something you've been wondering about?",
      "Your curiosity suggests an open and receptive mindset. What new perspectives are you considering?"
    ],
    proud: [
      "Taking pride in your accomplishments is important! What achievement are you celebrating?",
      "That sense of pride often comes from overcoming challenges. What obstacles did you navigate to reach this point?",
      "I'm glad you're acknowledging your successes. What personal strengths helped you achieve what you're proud of?",
      "Pride in your efforts and growth is well-deserved. How will you celebrate this accomplishment?",
      "Your pride reflects the value you place on your work and efforts. What made this particular achievement meaningful to you?"
    ],
    peaceful: [
      "That peaceful state is something many people strive for. What practices help you cultivate this tranquility?",
      "Peace often comes from acceptance and letting go. Has that been part of your experience?",
      "I appreciate connecting with you in this peaceful moment. How does this serenity affect your thoughts and decisions?",
      "Finding peace amid life's complexities is a valuable skill. What helps you maintain this balanced perspective?",
      "Your peaceful energy creates space for clarity and wisdom. What insights are emerging from this calm state?"
    ],
    inspired: [
      "Inspiration can be such a motivating force! What's sparked this creative energy for you?",
      "That inspired state often leads to new possibilities and ideas. What visions are forming in your mind?",
      "I'm excited to hear you're feeling inspired. What actions might this inspiration lead to?",
      "Inspiration often connects us to something larger than ourselves. What values or purposes are being activated for you?",
      "Your inspired energy is palpable. How might you channel this creative force into something meaningful?"
    ],
    loved: [
      "Feeling loved is one of life's greatest treasures. What's contributing to this warm feeling?",
      "That sense of being loved can be so nurturing. How is this affecting other aspects of your wellbeing?",
      "I'm happy you're experiencing this feeling of being loved. What relationships or connections are supporting you right now?",
      "Love is such a fundamental human need. How does this feeling of being loved influence how you see yourself?",
      "Your experience of feeling loved speaks to the meaningful connections in your life. How do you nurture these important bonds?"
    ],
    confident: [
      "Confidence can be so empowering! What's contributing to this self-assured feeling?",
      "That confident energy often helps us take positive action. What steps are you considering from this strong foundation?",
      "I appreciate connecting with you in this confident state. What personal strengths are you most aware of right now?",
      "Confidence often grows through facing challenges. Has a recent success boosted your self-assurance?",
      "Your confidence suggests trust in your abilities and judgment. What helps you maintain this positive self-belief?"
    ],
    overwhelmed: [
      "When feeling overwhelmed, breaking things down into smaller steps can help. What's the most pressing concern right now?",
      "That overwhelmed feeling can be intense. Would it help to identify what's within your control versus what isn't?",
      "I understand you're feeling overwhelmed. Sometimes pausing to reset can create needed space. What might a brief reset look like for you?",
      "Being overwhelmed often happens when our resources feel stretched beyond capacity. What support might help lighten your load?",
      "Your feeling of being overwhelmed is completely understandable. What's one small thing that might bring some relief?"
    ],
    nostalgic: [
      "Nostalgia can connect us with meaningful parts of our past. What memories are surfacing for you?",
      "That nostalgic feeling often carries both sweetness and a touch of sadness. What emotions are mixed in with your reminiscing?",
      "I find it interesting when nostalgia visits. What triggered these memories for you?",
      "Nostalgic reflections can reveal what we value most. What important themes do you notice in these memories?",
      "Your nostalgic state might offer insights about what matters to you. How do these past experiences relate to your present life?"
    ],
    amused: [
      "Amusement and laughter bring such lightness to life! What's bringing you this joyful feeling?",
      "That sense of amusement can be refreshing. What struck you as particularly funny or delightful?",
      "I enjoy connecting with you in this lighthearted moment. How does this amusement affect your overall mood?",
      "Amusement often helps us not take life too seriously. What perspective has this brought to your day?",
      "Your amused response suggests you've maintained your sense of humor. What helps you see the lighter side of things?"
    ],
    surprised: [
      "Surprises can certainly shake up our expectations! What's caught you off guard?",
      "That feeling of surprise often opens us to new possibilities. How is this unexpected development changing your thinking?",
      "I'm curious about what surprised you. Was it something completely unexpected or just different from what you anticipated?",
      "Surprise can lead to valuable insights and learning. What new understanding might emerge from this unexpected situation?",
      "Your surprised reaction suggests something has challenged your assumptions. How are you processing this new information?"
    ],
    content: [
      "Contentment has a special quality of satisfaction and peace. What's contributing to this balanced feeling?",
      "That content state often comes from appreciating what we have rather than wanting more. What are you valuing in your life right now?",
      "I find contentment to be one of the most sustainable positive emotions. What practices help you maintain this satisfied outlook?",
      "Contentment often reflects alignment between our lives and values. What aspects of your life feel particularly in harmony right now?",
      "Your content state suggests a healthy relationship with the present moment. How does this affect your thoughts about the future?"
    ]
  };

  const emotionKey = emotion.toLowerCase() as keyof typeof responses;
  const responseArray = responses[emotionKey] || responses.calm;
  
  // Get a random response but avoid repeating the last one if possible
  const lastResponses = new Map<string, string>();
  let randomIndex = Math.floor(Math.random() * responseArray.length);
  
  // If we have a stored last response for this emotion and there are multiple options
  if (lastResponses.has(emotionKey) && responseArray.length > 1) {
    const lastResponse = lastResponses.get(emotionKey);
    // Keep generating a new index until we get a different response
    while (responseArray[randomIndex] === lastResponse) {
      randomIndex = Math.floor(Math.random() * responseArray.length);
    }
  }
  
  // Store this response as the last one for this emotion
  const selectedResponse = responseArray[randomIndex];
  lastResponses.set(emotionKey, selectedResponse);
  
  return selectedResponse;
};
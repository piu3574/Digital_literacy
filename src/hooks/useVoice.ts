import { useEffect } from 'react';
import { useAuth } from '../AuthContext';

export function useVoice(text: string, enabled: boolean = true) {
  const { profile } = useAuth();
  const lang = profile?.language || 'en';

  const speak = () => {
    if (!enabled || !window.speechSynthesis) return;
    
    // Cancel any ongoing speech
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'hi' ? 'hi-IN' : 'en-IN';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  };

  return { speak };
}

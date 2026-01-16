import { useTranslation } from 'react-i18next';
import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppStore } from '@/stores/appStore';
import { 
  ArrowLeft, 
  Sparkles, 
  MessageCircle, 
  CheckCircle2,
  AlertTriangle,
  Leaf,
  Send
} from 'lucide-react';
import { useState } from 'react';

export const AnalysisResultPage = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { id } = useParams();
  const { analysisHistory, user } = useAppStore();
  const [chatOpen, setChatOpen] = useState(false);
  const [chatMessage, setChatMessage] = useState('');
  const [chatHistory, setChatHistory] = useState<{ role: 'user' | 'ai'; message: string }[]>([]);

  const analysis = analysisHistory.find(a => a.id === id);

  // Mock analysis result
  const mockResult = {
    score: 78,
    summary: "Your home shows positive feng shui energy with room for improvement in the eastern sector.",
    details: [
      { type: 'positive', text: "Main entrance faces a favorable direction for prosperity" },
      { type: 'positive', text: "Good natural light in living areas enhances yang energy" },
      { type: 'warning', text: "Bedroom placement may affect sleep quality" },
      { type: 'positive', text: "Kitchen location supports family harmony" },
    ],
    suggestions: [
      "Place a small water fountain in the southeast corner to activate wealth energy",
      "Add a green leafy plant near the main entrance for growth and vitality",
      "Consider repositioning the bed to face the door for better rest",
      "Use warm lighting in the living room to balance yin-yang energy"
    ]
  };

  const handleSendMessage = () => {
    if (!chatMessage.trim()) return;
    
    setChatHistory(prev => [
      ...prev,
      { role: 'user', message: chatMessage },
      { role: 'ai', message: "Based on your property's feng shui analysis, I recommend focusing on the flow of chi through your entrance. Consider adding a mirror or artwork to redirect and enhance the positive energy. Would you like more specific suggestions?" }
    ]);
    setChatMessage('');
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 bg-background/80 backdrop-blur-lg z-40 border-b border-border/50">
        <div className="flex items-center justify-between p-4">
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={() => navigate('/home')}
            className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
          >
            <ArrowLeft className="w-5 h-5" />
          </motion.button>
          
          <h1 className="font-serif text-lg text-foreground">{t('feng_shui_report')}</h1>
          
          <div className="w-10" />
        </div>
      </header>

      <main className="px-4 py-6 max-w-md mx-auto pb-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          {/* Score card */}
          <div className="zen-card text-center">
            <div className="w-24 h-24 mx-auto mb-4 relative">
              <svg className="w-full h-full -rotate-90">
                <circle
                  cx="48"
                  cy="48"
                  r="42"
                  stroke="hsl(var(--muted))"
                  strokeWidth="8"
                  fill="none"
                />
                <motion.circle
                  cx="48"
                  cy="48"
                  r="42"
                  stroke="hsl(var(--primary))"
                  strokeWidth="8"
                  fill="none"
                  strokeLinecap="round"
                  strokeDasharray={2 * Math.PI * 42}
                  initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
                  animate={{ strokeDashoffset: 2 * Math.PI * 42 * (1 - mockResult.score / 100) }}
                  transition={{ duration: 1.5, ease: 'easeOut' }}
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-2xl font-bold text-foreground">{mockResult.score}</span>
              </div>
            </div>
            <h2 className="font-serif text-xl text-foreground mb-2">{t('analysis_complete')}</h2>
            <p className="text-muted-foreground text-sm">{mockResult.summary}</p>
          </div>

          {/* Details */}
          <div className="space-y-3">
            {mockResult.details.map((detail, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`zen-card flex items-start gap-3 
                  ${detail.type === 'positive' ? 'border-secondary/50' : 'border-primary/50'}`}
              >
                {detail.type === 'positive' ? (
                  <CheckCircle2 className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                )}
                <p className="text-sm text-foreground">{detail.text}</p>
              </motion.div>
            ))}
          </div>

          {/* AI Suggestions - The Yellow Box */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="bg-gradient-to-br from-accent to-accent/50 border-2 border-primary/30 
                       rounded-2xl p-5 shadow-soft"
          >
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary/20 rounded-full flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-primary" />
              </div>
              <h3 className="font-serif text-lg text-accent-foreground">{t('ai_suggestion')}</h3>
            </div>
            
            <ul className="space-y-3">
              {mockResult.suggestions.map((suggestion, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  className="flex items-start gap-2"
                >
                  <Leaf className="w-4 h-4 text-secondary flex-shrink-0 mt-1" />
                  <span className="text-sm text-foreground">{suggestion}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Coins info */}
          <div className="flex items-center justify-between p-4 bg-muted/50 rounded-xl">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-primary" />
              <span className="text-sm text-muted-foreground">{t('coins_remaining')}</span>
            </div>
            <span className="font-semibold text-foreground">{user?.coins || 0}</span>
          </div>
        </motion.div>
      </main>

      {/* Ask AI floating button / Chat */}
      <div className="fixed bottom-4 right-4 left-4 z-50">
        {chatOpen ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-card rounded-2xl shadow-elevated border border-border max-w-md mx-auto"
          >
            {/* Chat header */}
            <div className="flex items-center justify-between p-4 border-b border-border">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-5 h-5 text-primary" />
                <span className="font-medium text-foreground">{t('ask_ai')}</span>
              </div>
              <button 
                onClick={() => setChatOpen(false)}
                className="text-muted-foreground hover:text-foreground"
              >
                ✕
              </button>
            </div>
            
            {/* Chat messages */}
            <div className="h-64 overflow-y-auto p-4 space-y-3">
              {chatHistory.length === 0 && (
                <p className="text-center text-muted-foreground text-sm py-8">
                  Ask questions about your feng shui analysis
                </p>
              )}
              {chatHistory.map((msg, index) => (
                <div
                  key={index}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-2 text-sm
                      ${msg.role === 'user' 
                        ? 'bg-primary text-primary-foreground rounded-br-sm' 
                        : 'bg-muted text-foreground rounded-bl-sm'
                      }`}
                  >
                    {msg.message}
                  </div>
                </div>
              ))}
            </div>
            
            {/* Chat input */}
            <div className="p-4 border-t border-border flex gap-2">
              <input
                type="text"
                value={chatMessage}
                onChange={(e) => setChatMessage(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                placeholder="Type your question..."
                className="zen-input flex-1"
              />
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleSendMessage}
                className="w-12 h-12 bg-primary text-primary-foreground rounded-xl flex items-center justify-center"
              >
                <Send className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        ) : (
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setChatOpen(true)}
            className="mx-auto flex items-center gap-3 bg-primary text-primary-foreground 
                       px-6 py-4 rounded-full shadow-soft"
          >
            <MessageCircle className="w-5 h-5" />
            <span className="font-medium">{t('ask_ai')}</span>
            <span className="px-2 py-0.5 bg-white/20 rounded-full text-xs">1 coin</span>
          </motion.button>
        )}
      </div>
    </div>
  );
};

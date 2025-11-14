import { motion, AnimatePresence } from 'motion/react';
import { Bot, X, Send } from 'lucide-react';
import { useState } from 'react';

interface AIAssistantProps {
  isOpen: boolean;
  onClose: () => void;
}

export function AIAssistant({ isOpen, onClose }: AIAssistantProps) {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hi! I\'m Tarun\'s AI assistant. How can I help you today?' },
  ]);
  const [input, setInput] = useState('');

  const responses: Record<string, string> = {
    projects: 'Tarun has built 20+ projects including AI-driven waste management system, COVID-19 prediction model, Invisible Cloak using image processing, and modern web applications with React.',
    experience: 'Tarun has interned at Simpsoft Solution (Web Dev), Edunet (AI-ML), and Vault of Code Society (Python), specializing in frontend and AI/ML development.',
    skills: 'Tarun excels in Frontend: React, JavaScript, TypeScript, Tailwind CSS, HTML/CSS | AI/ML: Python, TensorFlow, PyTorch, Scikit-learn. Also knows some backend (Node.js).',
    contact: 'You can reach Tarun via email at tarun@example.com or connect on LinkedIn and GitHub.',
    frontend: 'Tarun is highly skilled in React, JavaScript, TypeScript, and modern CSS frameworks like Tailwind. He builds responsive, performant web applications.',
    ai: 'Tarun works with TensorFlow, PyTorch, and Python to build machine learning models for waste management, COVID-19 prediction, and image processing projects.',
    backend: 'While primarily a frontend and AI/ML developer, Tarun has basic knowledge of Node.js and can work with REST APIs and simple backend tasks.',
  };

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { role: 'user', content: input };
    setMessages((prev) => [...prev, userMessage]);

    setTimeout(() => {
      const lowerInput = input.toLowerCase();
      let response = 'Thanks for your question! Feel free to explore the portfolio or use the contact form to reach out directly.';

      Object.keys(responses).forEach((key) => {
        if (lowerInput.includes(key)) {
          response = responses[key];
        }
      });

      setMessages((prev) => [...prev, { role: 'assistant', content: response }]);
    }, 500);

    setInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.9 }}
          className="fixed bottom-24 right-4 md:right-8 w-80 md:w-96 max-w-[calc(100vw-2rem)] z-40"
        >
          <div className="backdrop-blur-2xl bg-gradient-to-br from-blue-900/40 to-purple-900/40 border border-blue-500/30 rounded-3xl shadow-2xl overflow-hidden">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600/30 to-purple-600/30 border-b border-white/10 px-4 py-3 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                  <Bot className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-sm text-white">AI Assistant</div>
                  <div className="text-xs text-green-400 flex items-center gap-1">
                    <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                    Online
                  </div>
                </div>
              </div>
              <button
                onClick={onClose}
                className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
              >
                <X className="w-4 h-4 text-white" />
              </button>
            </div>

            {/* Messages */}
            <div className="p-4 h-80 overflow-y-auto space-y-3">
              {messages.map((message, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm ${
                      message.role === 'user'
                        ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white'
                        : 'bg-white/10 text-white/90 backdrop-blur-xl'
                    }`}
                  >
                    {message.content}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Input */}
            <div className="border-t border-white/10 p-3">
              <div className="flex gap-2">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                  placeholder="Ask me anything..."
                  className="flex-1 px-4 py-2 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-sm"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSend}
                  className="w-10 h-10 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center shadow-lg"
                >
                  <Send className="w-4 h-4 text-white" />
                </motion.button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

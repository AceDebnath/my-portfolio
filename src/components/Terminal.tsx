import { motion, AnimatePresence } from 'motion/react';
import { X, Terminal as TerminalIcon } from 'lucide-react';
import { useEffect, useState } from 'react';

interface TerminalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function Terminal({ isOpen, onClose }: TerminalProps) {
  const [lines, setLines] = useState<string[]>([]);
  const [input, setInput] = useState('');

  const commands = {
    help: 'Available commands: help, about, skills, projects, contact, clear, exit',
    about: 'Tarun Debnath - Frontend & AI/ML Developer | 1.5 years experience | 20+ projects',
    skills: 'Frontend: React, JavaScript, TypeScript, Tailwind CSS, HTML/CSS | AI/ML: Python, TensorFlow, PyTorch, Scikit-learn',
    projects: 'Featured: AI Waste Management System, COVID-19 Prediction Model, Invisible Cloak (Image Processing), Expense Tracker Dashboard',
    contact: 'Email: tarun@example.com | GitHub: @tarundebnath | LinkedIn: tarun-debnath',
    clear: 'CLEAR',
    exit: 'EXIT',
  };

  useEffect(() => {
    if (isOpen && lines.length === 0) {
      setLines([
        'Tarun OS Terminal v2.0',
        'Type "help" for available commands',
        '',
      ]);
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const cmd = input.toLowerCase().trim();
    const newLines = [...lines, `> ${input}`];

    if (cmd === 'clear') {
      setLines([]);
      setInput('');
      return;
    }

    if (cmd === 'exit') {
      onClose();
      setInput('');
      return;
    }

    if (cmd in commands) {
      newLines.push(commands[cmd as keyof typeof commands]);
    } else {
      newLines.push(`Command not found: ${cmd}. Type "help" for available commands.`);
    }

    newLines.push('');
    setLines(newLines);
    setInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />

          {/* Terminal window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[90vw] max-w-2xl z-50"
          >
            <div className="backdrop-blur-2xl bg-black/80 border border-blue-500/30 rounded-2xl shadow-2xl overflow-hidden">
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 border-b border-white/10 px-4 py-3 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <TerminalIcon className="w-4 h-4 text-blue-400" />
                  <span className="text-sm text-white/90">terminal.tarun-os</span>
                </div>
                <button
                  onClick={onClose}
                  className="w-6 h-6 rounded-full bg-red-500/20 hover:bg-red-500/30 flex items-center justify-center transition-colors"
                >
                  <X className="w-4 h-4 text-red-400" />
                </button>
              </div>

              {/* Content */}
              <div className="p-4 h-96 overflow-y-auto font-mono text-sm">
                {lines.map((line, index) => (
                  <div
                    key={index}
                    className={`${
                      line.startsWith('>') ? 'text-green-400' : 'text-white/80'
                    } mb-1`}
                  >
                    {line}
                  </div>
                ))}
                
                {/* Input */}
                <form onSubmit={handleSubmit} className="flex items-center gap-2 mt-2">
                  <span className="text-green-400">{'>'}</span>
                  <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    autoFocus
                    className="flex-1 bg-transparent text-white outline-none"
                    placeholder="Type a command..."
                  />
                </form>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home } from './components/Home';
import { Projects } from './components/Projects';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
import { BootScreen } from './components/BootScreen';
import { ParticleBackground } from './components/ParticleBackground';
import { Terminal } from './components/Terminal';
import { AIAssistant } from './components/AIAssistant';
import { CustomCursor } from './components/CustomCursor';
import { Home as HomeIcon, Award, Briefcase, Code2, Mail, Bot, Terminal as TerminalIcon, Download, Sun, Moon } from 'lucide-react';
import { toast, Toaster } from 'sonner@2.0.3';

export default function App() {
  const [isBooting, setIsBooting] = useState(true);
  const [activeTab, setActiveTab] = useState('home');
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [isAIOpen, setIsAIOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [isDownloading, setIsDownloading] = useState(false);

  const tabs = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'experience', label: 'Experience', icon: Award },
    { id: 'projects', label: 'Projects', icon: Briefcase },
    { id: 'skills', label: 'Skills', icon: Code2 },
    { id: 'contact', label: 'Contact', icon: Mail },
  ];

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyPress = (e: KeyboardEvent) => {
      // Ctrl+T for terminal
      if (e.ctrlKey && e.key === 't') {
        e.preventDefault();
        setIsTerminalOpen((prev) => !prev);
        toast.success('Terminal ' + (isTerminalOpen ? 'closed' : 'opened'));
      }
      // Escape to close modals
      if (e.key === 'Escape') {
        setIsTerminalOpen(false);
        setIsAIOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyPress);
    return () => window.removeEventListener('keydown', handleKeyPress);
  }, [isTerminalOpen]);

  const handleDownloadResume = () => {
    setIsDownloading(true);
    setDownloadProgress(0);

    const interval = setInterval(() => {
      setDownloadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDownloading(false);
            // Direct download link from Google Drive
            const resumeUrl = 'https://docs.google.com/document/d/1n6TG9oJLLvTx7m92k-ubZXiNqOBQVB_z/export?format=pdf';
            window.open(resumeUrl, '_blank');
            toast.success('Resume downloaded successfully!');
          }, 200);
          return 100;
        }
        return prev + 20;
      });
    }, 50);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Home onNavigate={setActiveTab} />;
      case 'experience':
        return <Experience />;
      case 'projects':
        return <Projects />;
      case 'skills':
        return <Skills />;
      case 'contact':
        return <Contact />;
      default:
        return <Home onNavigate={setActiveTab} />;
    }
  };

  const bgColor = theme === 'dark' ? 'from-[#0A0F1F] via-[#1a1f3a] to-[#0A0F1F]' : 'from-blue-50 via-purple-50 to-pink-50';
  const textColor = theme === 'dark' ? 'text-white' : 'text-gray-900';

  return (
    <>
      <Toaster position="top-center" theme={theme} />
      <CustomCursor />
      
      <AnimatePresence>
        {isBooting && <BootScreen onComplete={() => setIsBooting(false)} />}
      </AnimatePresence>

      {!isBooting && (
        <div className={`min-h-screen bg-gradient-to-br ${bgColor} ${textColor} transition-colors duration-500`}>
          {/* Particle background */}
          {theme === 'dark' && <ParticleBackground />}
          
          {/* Background decoration */}
          <div className="fixed inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse"></div>
            <div className="absolute top-0 -right-4 w-72 h-72 bg-blue-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse delay-1000"></div>
            <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse delay-500"></div>
          </div>

          {/* Main content */}
          <div className="relative z-10 flex flex-col min-h-screen max-w-md mx-auto px-4 py-6">
            {/* Header */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6"
            >
              <div className={`backdrop-blur-xl ${theme === 'dark' ? 'bg-white/5' : 'bg-white/40'} border ${theme === 'dark' ? 'border-white/10' : 'border-white/40'} rounded-3xl p-4 shadow-2xl`}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <motion.div
                      className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center border-2 border-blue-400/30"
                      whileHover={{ scale: 1.1, rotate: 180 }}
                      transition={{ duration: 0.3 }}
                    >
                      <span className="text-xl text-white">TD</span>
                    </motion.div>
                    <div>
                      <h1 className={`text-transparent bg-clip-text bg-gradient-to-r ${theme === 'dark' ? 'from-blue-400 to-purple-400' : 'from-blue-600 to-purple-600'}`}>
                        Tarun OS
                      </h1>
                      <p className={`text-sm ${theme === 'dark' ? 'text-blue-300/80' : 'text-blue-600/80'} mt-0.5`}>Frontend • AI/ML Developer</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    {/* Theme toggle */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => {
                        setTheme(theme === 'dark' ? 'light' : 'dark');
                        toast.success(theme === 'dark' ? 'Designer Mode activated' : 'Developer Mode activated');
                      }}
                      className={`w-9 h-9 rounded-full ${theme === 'dark' ? 'bg-gradient-to-br from-blue-500 to-purple-600' : 'bg-gradient-to-br from-yellow-400 to-orange-500'} flex items-center justify-center shadow-lg`}
                      title={theme === 'dark' ? 'Designer Mode' : 'Developer Mode'}
                    >
                      {theme === 'dark' ? <Sun className="w-4 h-4 text-white" /> : <Moon className="w-4 h-4 text-white" />}
                    </motion.button>

                    {/* Terminal button */}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => setIsTerminalOpen(true)}
                      className={`w-9 h-9 rounded-full ${theme === 'dark' ? 'bg-white/10' : 'bg-white/60'} border ${theme === 'dark' ? 'border-white/20' : 'border-white'} flex items-center justify-center`}
                      title="Terminal (Ctrl+T)"
                    >
                      <TerminalIcon className={`w-4 h-4 ${theme === 'dark' ? 'text-green-400' : 'text-green-600'}`} />
                    </motion.button>
                  </div>
                </div>

                {/* Download Resume Button */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={handleDownloadResume}
                  disabled={isDownloading}
                  className={`w-full mt-4 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 text-white flex items-center justify-center gap-2 shadow-lg relative overflow-hidden ${isDownloading ? 'opacity-70' : ''}`}
                >
                  {isDownloading ? (
                    <>
                      <motion.div
                        className="absolute inset-0 bg-white/20"
                        initial={{ width: '0%' }}
                        animate={{ width: `${downloadProgress}%` }}
                        transition={{ duration: 0.1 }}
                      />
                      <span className="relative z-10 text-sm">Downloading... {downloadProgress}%</span>
                    </>
                  ) : (
                    <>
                      <Download className="w-4 h-4" />
                      <span className="text-sm">Download Resume</span>
                    </>
                  )}
                </motion.button>
              </div>
            </motion.div>

            {/* Content area */}
            <div className="flex-1 mb-6 overflow-y-auto">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.15 }}
                >
                  {renderContent()}
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Bottom navigation */}
            <motion.nav
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="sticky bottom-6"
            >
              <div className={`backdrop-blur-xl ${theme === 'dark' ? 'bg-white/5' : 'bg-white/40'} border ${theme === 'dark' ? 'border-white/10' : 'border-white/40'} rounded-3xl p-2 shadow-2xl`}>
                <div className="flex justify-around items-center gap-1">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = activeTab === tab.id;
                    return (
                      <motion.button
                        key={tab.id}
                        onClick={() => {
                          setActiveTab(tab.id);
                          toast.success(`Navigated to ${tab.label}`);
                        }}
                        className={`flex-1 relative rounded-2xl p-3 transition-all duration-300 ${
                          isActive
                            ? theme === 'dark' 
                              ? 'bg-gradient-to-br from-blue-500/30 to-purple-500/30'
                              : 'bg-gradient-to-br from-blue-200/50 to-purple-200/50'
                            : theme === 'dark'
                            ? 'hover:bg-white/5'
                            : 'hover:bg-white/30'
                        }`}
                        whileTap={{ scale: 0.95 }}
                      >
                        {isActive && (
                          <motion.div
                            layoutId="activeTab"
                            className={`absolute inset-0 ${theme === 'dark' ? 'bg-gradient-to-br from-blue-500/20 to-purple-500/20 border-blue-400/30' : 'bg-gradient-to-br from-blue-300/30 to-purple-300/30 border-blue-500/30'} rounded-2xl border`}
                            transition={{ type: 'spring', bounce: 0.2, duration: 0.3 }}
                          />
                        )}
                        <div className="relative flex flex-col items-center gap-1">
                          <Icon
                            className={`w-5 h-5 transition-colors ${
                              isActive 
                                ? theme === 'dark' ? 'text-blue-400' : 'text-blue-600' 
                                : theme === 'dark' ? 'text-white/60' : 'text-gray-600'
                            }`}
                          />
                          <span
                            className={`text-xs transition-colors ${
                              isActive 
                                ? theme === 'dark' ? 'text-blue-300' : 'text-blue-600'
                                : theme === 'dark' ? 'text-white/60' : 'text-gray-600'
                            }`}
                          >
                            {tab.label}
                          </span>
                        </div>
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            </motion.nav>
          </div>

          {/* AI Assistant FAB */}
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => setIsAIOpen(!isAIOpen)}
            className="fixed bottom-6 right-6 md:right-8 w-14 h-14 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 shadow-2xl flex items-center justify-center z-30 border-2 border-blue-400/30"
          >
            <Bot className="w-7 h-7 text-white" />
            <motion.div
              className="absolute inset-0 rounded-full bg-blue-400"
              animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </motion.button>

          {/* Terminal */}
          <Terminal isOpen={isTerminalOpen} onClose={() => setIsTerminalOpen(false)} />

          {/* AI Assistant */}
          <AIAssistant isOpen={isAIOpen} onClose={() => setIsAIOpen(false)} />
        </div>
      )}
    </>
  );
}
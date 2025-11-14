import { motion } from 'motion/react';
import { Sparkles, Zap, Rocket, Code, Brain, Layers } from 'lucide-react';

interface HomeProps {
  onNavigate: (tab: string) => void;
}

export function Home({ onNavigate }: HomeProps) {
  const highlights = [
    { icon: Brain, label: 'AI & ML', color: 'from-blue-500 to-cyan-500' },
    { icon: Code, label: 'Frontend', color: 'from-purple-500 to-pink-500' },
    { icon: Layers, label: 'UI/UX', color: 'from-indigo-500 to-blue-500' },
  ];

  const quickAccess = [
    { id: 'projects', label: 'Projects', icon: Rocket, color: 'from-blue-500 to-cyan-500' },
    { id: 'experience', label: 'Experience', icon: Sparkles, color: 'from-purple-500 to-pink-500' },
    { id: 'skills', label: 'Skills', icon: Zap, color: 'from-indigo-500 to-purple-500' },
    { id: 'contact', label: 'Contact', icon: Code, color: 'from-green-500 to-emerald-500' },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="backdrop-blur-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-white/10 rounded-3xl p-6 shadow-2xl relative overflow-hidden"
      >
        {/* Animated background */}
        <motion.div
          className="absolute inset-0 opacity-30"
          animate={{
            background: [
              'radial-gradient(circle at 0% 0%, rgba(59, 130, 246, 0.2) 0%, transparent 50%)',
              'radial-gradient(circle at 100% 100%, rgba(147, 51, 234, 0.2) 0%, transparent 50%)',
              'radial-gradient(circle at 0% 0%, rgba(59, 130, 246, 0.2) 0%, transparent 50%)',
            ],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="relative z-10"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/20 border border-blue-400/30 mb-4">
            <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse"></div>
            <span className="text-sm text-blue-300">Building AI with Creativity</span>
          </div>
          
          <h2 className="text-3xl mb-3 text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-purple-200">
            Welcome to Tarun OS
          </h2>
          
          <p className="text-white/70 leading-relaxed mb-6">
            A futuristic portfolio showcasing expertise in frontend development and AI/ML, 
            crafting intelligent web experiences with modern technologies.
          </p>

          <div className="grid grid-cols-3 gap-3">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + index * 0.05, duration: 0.2 }}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl p-4 flex flex-col items-center gap-2 cursor-pointer relative overflow-hidden group"
                >
                  <motion.div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                    style={{
                      background: `radial-gradient(circle at 50% 50%, rgba(59, 130, 246, 0.1), transparent 70%)`,
                    }}
                  />
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.color} flex items-center justify-center relative z-10`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <span className="text-xs text-white/80 text-center relative z-10">{item.label}</span>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </motion.div>

      {/* Quick Access Dashboard */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        <h3 className="text-sm text-white/60 mb-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4" />
          Quick Access
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {quickAccess.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.05 + index * 0.05, duration: 0.2 }}
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onNavigate(item.id)}
                className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-4 shadow-2xl hover:border-white/20 transition-all group relative overflow-hidden"
              >
                <motion.div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
                  style={{
                    background: `linear-gradient(135deg, rgba(59, 130, 246, 0.1), rgba(147, 51, 234, 0.1))`,
                  }}
                />
                <div className="relative z-10">
                  <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-3 mx-auto`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <div className="text-sm text-white/90">{item.label}</div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </motion.div>

      {/* Stats Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-6 shadow-2xl"
      >
        <h3 className="text-sm text-white/60 mb-4">Quick Stats</h3>
        <div className="grid grid-cols-3 gap-4">
          {[
            { value: '20+', label: 'Projects' },
            { value: '13+', label: 'Skills' },
            { value: '1.5+', label: 'Years' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.05 + index * 0.05, duration: 0.2 }}
              className="text-center"
            >
              <div className="text-2xl bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text mb-1">
                {stat.value}
              </div>
              <div className="text-xs text-white/60">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* CTA Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className="backdrop-blur-xl bg-gradient-to-r from-blue-600/20 to-purple-600/20 border border-blue-400/30 rounded-3xl p-6 shadow-2xl cursor-pointer"
      >
        <div className="flex items-center justify-between">
          <div>
            <h3 className="mb-2 text-blue-300">Let's collaborate</h3>
            <p className="text-sm text-white/70">Turn ideas into reality</p>
          </div>
          <motion.div
            animate={{ x: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 1.5 }}
          >
            <Rocket className="w-8 h-8 text-purple-400" />
          </motion.div>
        </div>
      </motion.div>
    </div>
  );
}

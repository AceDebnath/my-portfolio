import { motion } from 'motion/react';
import { Calendar, TrendingUp, Award, Brain, Code, Layers } from 'lucide-react';

export function Experience() {
  const experiences = [
    {
      id: 1,
      company: 'Simpsoft Solution',
      role: 'Web Dev Intern',
      timeline: 'Aug 2024 - Sep 2024',
      logo: 'S',
      gradient: 'from-blue-500 to-cyan-500',
      achievements: [
        'Developed the frontend of a real-world web project using React and integrated basic AI features',
        'Prepared an SRS document and learned how projects and workflows operate within a company environment',
      ],
      tags: ['Web Dev', 'AI'],
    },
    {
      id: 2,
      company: 'Edunet',
      role: 'AI-ML Intern',
      timeline: 'Jun 2024 - Aug 2024',
      logo: 'E',
      gradient: 'from-purple-500 to-pink-500',
      achievements: [
        'Worked on an AI-driven waste management system to optimize sorting, recycling, and reduce operational costs efficiently',
        'Developed COVID-19 case prediction model using machine learning algorithms to forecast outbreak trends and assist planning',
      ],
      tags: ['AI', 'ML'],
    },
    {
      id: 3,
      company: 'Vault of Code Society',
      role: 'Python Intern',
      timeline: 'Jun 2024 - Jul 2024',
      logo: 'V',
      gradient: 'from-indigo-500 to-blue-500',
      achievements: [
        'Developed mini project Invisible Cloak, inspired by Harry Potter, utilizing image processing to render selected objects invisible in real-time',
        'Built a GUI dashboard for expense tracking using Python, enabling users to monitor and analyze financial data easily',
      ],
      tags: ['AI', 'Python'],
    },
  ];

  const tagIcons = {
    AI: Brain,
    ML: Layers,
    Python: Code,
    'Web Dev': Code,
  };

  const tagColors = {
    AI: 'from-purple-500 to-pink-500',
    ML: 'from-blue-500 to-cyan-500',
    Python: 'from-yellow-500 to-green-500',
    'Web Dev': 'from-green-500 to-emerald-500',
  };

  return (
    <div className="space-y-6 pb-4">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h2 className="mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
          Professional Journey
        </h2>
        <p className="text-sm text-white/60">Building expertise through hands-on experience</p>
      </motion.div>

      {/* Career Stats */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="backdrop-blur-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-white/10 rounded-3xl p-5 shadow-2xl"
      >
        <div className="flex items-center gap-4">
          <div className="flex-1 text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <TrendingUp className="w-4 h-4 text-blue-400" />
              <span className="text-2xl text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400">3</span>
            </div>
            <div className="text-xs text-white/60">Companies</div>
          </div>
          <div className="w-px h-12 bg-white/10"></div>
          <div className="flex-1 text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Calendar className="w-4 h-4 text-purple-400" />
              <span className="text-2xl text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-400">1.5</span>
            </div>
            <div className="text-xs text-white/60">Years</div>
          </div>
          <div className="w-px h-12 bg-white/10"></div>
          <div className="flex-1 text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <Award className="w-4 h-4 text-green-400" />
              <span className="text-2xl text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-400">20+</span>
            </div>
            <div className="text-xs text-white/60">Projects</div>
          </div>
        </div>
      </motion.div>

      {/* Timeline */}
      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-gradient-to-b from-blue-500 via-purple-500 to-pink-500 opacity-30"></div>

        {/* Experience cards */}
        <div className="space-y-4">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05, duration: 0.2 }}
              whileHover={{ scale: 1.02, x: 4 }}
              className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-5 shadow-2xl cursor-pointer group hover:border-white/20 transition-all"
            >
              {/* Timeline dot */}
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: index * 0.05, duration: 0.2 }}
                className="absolute left-[-38px] top-6 w-4 h-4 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 border-2 border-slate-950 group-hover:scale-125 transition-transform"
              >
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-blue-400 to-purple-400 animate-ping opacity-20"></div>
              </motion.div>

              {/* Card header */}
              <div className="flex items-start gap-4 mb-4">
                <motion.div
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${exp.gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}
                >
                  <span className="text-xl text-white">{exp.logo}</span>
                </motion.div>
                <div className="flex-1 min-w-0">
                  <h3 className="text-white mb-1">{exp.company}</h3>
                  <p className="text-sm text-blue-300 mb-2">{exp.role}</p>
                  <div className="flex items-center gap-2 text-xs text-white/50">
                    <Calendar className="w-3 h-3" />
                    <span>{exp.timeline}</span>
                  </div>
                </div>
                <div className="flex gap-1.5">
                  {exp.tags.map((tag) => {
                    const Icon = tagIcons[tag as keyof typeof tagIcons];
                    const color = tagColors[tag as keyof typeof tagColors];
                    return (
                      <motion.div
                        key={tag}
                        whileHover={{ scale: 1.1, rotate: 5 }}
                        className={`w-8 h-8 rounded-xl bg-gradient-to-br ${color} flex items-center justify-center shadow-lg`}
                        title={tag}
                      >
                        <Icon className="w-4 h-4 text-white" />
                      </motion.div>
                    );
                  })}
                </div>
              </div>

              {/* Achievements */}
              <div className="space-y-2.5 pl-1">
                {exp.achievements.map((achievement, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 + i * 0.03, duration: 0.2 }}
                    className="flex items-start gap-3"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 mt-2 flex-shrink-0"></div>
                    <p className="text-sm text-white/70 leading-relaxed">{achievement}</p>
                  </motion.div>
                ))}
              </div>

              {/* Hover glow effect */}
              <motion.div
                className="absolute inset-0 rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none"
                style={{
                  background: `radial-gradient(circle at 50% 0%, rgba(59, 130, 246, 0.1), transparent 70%)`,
                }}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Career Growth Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-5 shadow-2xl"
      >
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm text-blue-300">Career Growth</h3>
          <TrendingUp className="w-5 h-5 text-green-400" />
        </div>
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs text-white/60 mb-1">
            <span>Junior Developer</span>
            <span>Senior Developer</span>
          </div>
          <div className="relative h-3 bg-white/5 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: '75%' }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
            </motion.div>
          </div>
          <p className="text-xs text-white/50 text-center mt-2">
            Continuously evolving through diverse experiences
          </p>
        </div>
      </motion.div>
    </div>
  );
}

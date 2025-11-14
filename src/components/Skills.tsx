import { motion } from 'motion/react';
import { Brain, Code, Database, Cpu, Layers, GitBranch, Palette, Zap } from 'lucide-react';

export function Skills() {
  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: [
        { name: 'React', icon: Code, level: 95, color: 'from-cyan-500 to-blue-500' },
        { name: 'JavaScript', icon: Code, level: 92, color: 'from-yellow-500 to-orange-500' },
        { name: 'TypeScript', icon: Code, level: 88, color: 'from-blue-500 to-indigo-500' },
        { name: 'Tailwind CSS', icon: Palette, level: 93, color: 'from-teal-500 to-cyan-500' },
        { name: 'HTML/CSS', icon: Palette, level: 95, color: 'from-pink-500 to-rose-500' },
      ],
    },
    {
      title: 'AI & Machine Learning',
      skills: [
        { name: 'TensorFlow', icon: Brain, level: 85, color: 'from-orange-500 to-red-500' },
        { name: 'PyTorch', icon: Cpu, level: 82, color: 'from-red-500 to-pink-500' },
        { name: 'Python', icon: Code, level: 90, color: 'from-green-500 to-emerald-500' },
        { name: 'Scikit-learn', icon: Brain, level: 80, color: 'from-blue-500 to-purple-500' },
      ],
    },
    {
      title: 'Tools & Others',
      skills: [
        { name: 'Git/GitHub', icon: GitBranch, level: 90, color: 'from-gray-600 to-gray-800' },
        { name: 'Node.js', icon: Zap, level: 70, color: 'from-green-500 to-emerald-500' },
        { name: 'Figma', icon: Palette, level: 85, color: 'from-purple-500 to-pink-500' },
      ],
    },
  ];

  const techIcons = [
    { icon: Code, label: 'React', gradient: 'from-blue-500 to-cyan-500' },
    { icon: Brain, label: 'AI/ML', gradient: 'from-purple-500 to-pink-500' },
    { icon: Palette, label: 'Design', gradient: 'from-pink-500 to-rose-500' },
    { icon: Cpu, label: 'Python', gradient: 'from-green-500 to-emerald-500' },
    { icon: Zap, label: 'Fast', gradient: 'from-yellow-500 to-orange-500' },
    { icon: GitBranch, label: 'Git', gradient: 'from-gray-600 to-gray-800' },
  ];

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h2 className="mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
          Tech Stack
        </h2>
        <p className="text-sm text-white/60">Tools and technologies I work with</p>
      </motion.div>

      {/* Icon Grid */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-5 shadow-2xl"
      >
        <div className="grid grid-cols-3 gap-3">
          {techIcons.map((item, index) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.03, duration: 0.2 }}
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
                className="aspect-square backdrop-blur-lg bg-white/5 border border-white/10 rounded-2xl flex flex-col items-center justify-center gap-2 cursor-pointer"
              >
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center`}>
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <span className="text-xs text-white/70">{item.label}</span>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Skill Categories */}
      <div className="space-y-4">
        {skillCategories.map((category, categoryIndex) => (
          <motion.div
            key={category.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: categoryIndex * 0.05, duration: 0.2 }}
            className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-5 shadow-2xl"
          >
            <h3 className="text-sm text-blue-300 mb-4">{category.title}</h3>
            <div className="space-y-4">
              {category.skills.map((skill, skillIndex) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={skill.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: categoryIndex * 0.05 + skillIndex * 0.03, duration: 0.2 }}
                  >
                    <div className="flex items-center gap-3 mb-2">
                      <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${skill.color} flex items-center justify-center flex-shrink-0`}>
                        <Icon className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-sm text-white/90 flex-1">{skill.name}</span>
                      <span className="text-xs text-white/60">{skill.level}%</span>
                    </div>
                    <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${skill.level}%` }}
                        transition={{ delay: categoryIndex * 0.05 + skillIndex * 0.03, duration: 0.4, ease: 'easeOut' }}
                        className={`h-full bg-gradient-to-r ${skill.color} rounded-full`}
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

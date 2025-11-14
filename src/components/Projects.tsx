import { motion } from 'motion/react';
import { ExternalLink, Github, Sparkles } from 'lucide-react';

export function Projects() {
  const projects = [
    {
      id: 1,
      title: 'Deep Fake Detection Engine',
      description: 'AI-powered system to detect manipulated media using CNNs',
      tags: ['ML', 'Python', 'TensorFlow'],
      gradient: 'from-blue-500 to-cyan-500',
      status: 'Live',
      githubUrl: '', // No link yet
    },
    {
      id: 2,
      title: 'Diabetic Prediction Model',
      description: 'Machine learning model for early diabetes detection',
      tags: ['AI', 'Scikit-learn', 'Python'],
      gradient: 'from-purple-500 to-pink-500',
      status: 'Live',
      githubUrl: 'https://github.com/AceDebnath/DibeticPrediction-Ai-ml-',
    },
    {
      id: 3,
      title: 'Rock vs Mine Prediction',
      description: 'Neural network classifier using sonar data analysis',
      tags: ['ML', 'TensorFlow', 'NumPy'],
      gradient: 'from-indigo-500 to-blue-500',
      status: 'Live',
      githubUrl: 'https://github.com/AceDebnath/Sonar-rock-vs-mine-prediction',
    },
    {
      id: 4,
      title: 'Smart Scheduler',
      description: 'Real-time scheduling system with intelligent automation',
      tags: ['React', 'TypeScript', 'Node.js'],
      gradient: 'from-violet-500 to-purple-500',
      status: 'Beta',
      githubUrl: '', // No link yet
    },
    {
      id: 5,
      title: 'Water Quality Prediction',
      description: 'ML model for analyzing and predicting water quality metrics',
      tags: ['ML', 'Python', 'Scikit-learn'],
      gradient: 'from-cyan-500 to-blue-500',
      status: 'Live',
      githubUrl: 'https://github.com/AceDebnath/WaterQualityPrediction',
    },
    {
      id: 6,
      title: 'Fake News Detection',
      description: 'NLP-based system to identify and classify fake news articles',
      tags: ['NLP', 'Python', 'ML'],
      gradient: 'from-orange-500 to-red-500',
      status: 'Live',
      githubUrl: 'https://github.com/AceDebnath/Fake_news_prediction',
    },
    {
      id: 7,
      title: 'House Price Prediction',
      description: 'XGBoost-based regression model for real estate pricing',
      tags: ['ML', 'XGBoost', 'Python'],
      gradient: 'from-green-500 to-emerald-500',
      status: 'Live',
      githubUrl: 'https://github.com/AceDebnath/house-prediction-using-xgboost-',
    },
  ];

  return (
    <div className="space-y-4">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h2 className="mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
          Featured Projects
        </h2>
        <p className="text-sm text-white/60">Building the future, one project at a time</p>
      </motion.div>

      <div className="space-y-4">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05, duration: 0.2 }}
            whileHover={{ scale: 1.02, y: -4 }}
            className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-5 shadow-2xl cursor-pointer group relative overflow-hidden"
          >
            {/* Hover glow */}
            <motion.div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity"
              style={{
                background: `radial-gradient(circle at 50% 0%, rgba(59, 130, 246, 0.15), transparent 70%)`,
              }}
            />
            
            {/* Header */}
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-white">{project.title}</h3>
                  <div className={`px-2 py-0.5 rounded-full text-xs bg-gradient-to-r ${project.gradient} text-white`}>
                    {project.status}
                  </div>
                </div>
                <p className="text-sm text-white/60 leading-relaxed">{project.description}</p>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-4">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-xs text-blue-300"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 relative z-10">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => project.githubUrl && window.open(project.githubUrl, '_blank')}
                disabled={!project.githubUrl}
                className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r ${project.gradient} text-white shadow-lg relative overflow-hidden group/btn ${!project.githubUrl ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <motion.div
                  className="absolute inset-0 bg-white opacity-0 group-hover/btn:opacity-20 transition-opacity"
                />
                <ExternalLink className="w-4 h-4 relative z-10" />
                <span className="text-sm relative z-10">Explore Project</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => project.githubUrl && window.open(project.githubUrl, '_blank')}
                disabled={!project.githubUrl}
                className={`px-4 py-2.5 rounded-2xl backdrop-blur-lg bg-white/5 border border-white/10 text-white/80 hover:text-white hover:border-white/20 transition-all ${!project.githubUrl ? 'opacity-50 cursor-not-allowed' : ''}`}
              >
                <Github className="w-4 h-4" />
              </motion.button>
            </div>

            {/* Sparkle decoration on hover */}
            <motion.div
              className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity"
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
            >
              <Sparkles className="w-4 h-4 text-yellow-400" />
            </motion.div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
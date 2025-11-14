import { motion } from 'motion/react';
import { Mail, Linkedin, Github, Instagram, MapPin, Send } from 'lucide-react';
import { useState } from 'react';
import { toast } from 'sonner';

export function Contact() {
  const [formData, setFormData] = useState({ name: '', message: '' });
  const [isSending, setIsSending] = useState(false);

  const socialLinks = [
    { icon: Github, label: 'GitHub', handle: '@AceDebnath', gradient: 'from-gray-500 to-gray-700', url: 'https://github.com/AceDebnath' },
    { icon: Linkedin, label: 'LinkedIn', handle: 'tarun-debnath', gradient: 'from-blue-500 to-blue-700', url: 'https://www.linkedin.com/in/tarun-debnath' },
    { icon: Instagram, label: 'Instagram', handle: '@tarun_debnath_', gradient: 'from-pink-500 to-purple-500', url: 'https://www.instagram.com/tarun_debnath_?igsh=MWN3bTk1NWFoNHZ3OQ==' },
    { icon: Mail, label: 'Email', handle: 'tarundebnath102@gmail.com', gradient: 'from-purple-500 to-pink-500', url: 'mailto:tarundebnath102@gmail.com' },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.message) {
      toast.error('Please fill in all fields');
      return;
    }

    setIsSending(true);

    try {
      // Using Web3Forms service - free email forwarding service
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          access_key: 'YOUR_WEB3FORMS_ACCESS_KEY', // Get free key from https://web3forms.com
          name: formData.name,
          email: 'contact@tarunos.dev', // Sender email (can be anything)
          message: formData.message,
          to: 'tarundebnath102@gmail.com',
          subject: `New message from ${formData.name} - Tarun OS Portfolio`,
        }),
      });

      const result = await response.json();

      if (result.success) {
        toast.success('Message sent successfully!');
        setFormData({ name: '', message: '' });
      } else {
        throw new Error('Failed to send message');
      }
    } catch (error) {
      console.error('Error sending message:', error);
      toast.error('Failed to send message. Please try email directly.');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div className="space-y-6">
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-6"
      >
        <h2 className="mb-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
          Get In Touch
        </h2>
        <p className="text-sm text-white/60">Let's build something amazing together</p>
      </motion.div>

      {/* Location Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="backdrop-blur-xl bg-gradient-to-br from-blue-500/10 to-purple-500/10 border border-white/10 rounded-3xl p-6 shadow-2xl"
      >
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
            <MapPin className="w-7 h-7 text-white" />
          </div>
          <div>
            <h3 className="text-white mb-1">Based in India</h3>
            <p className="text-sm text-white/60">Open to remote opportunities worldwide</p>
          </div>
        </div>
      </motion.div>

      {/* Social Links */}
      <div className="space-y-3">
        {socialLinks.map((link, index) => {
          const Icon = link.icon;
          return (
            <motion.div
              key={link.label}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05, duration: 0.2 }}
              whileHover={{ scale: 1.02, x: 4 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => link.url && window.open(link.url, '_blank')}
              className={`backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-4 shadow-2xl group ${link.url ? 'cursor-pointer' : ''}`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${link.gradient} flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-white/60 mb-0.5">{link.label}</div>
                  <div className="text-white truncate">{link.handle}</div>
                </div>
                <motion.div
                  className="opacity-0 group-hover:opacity-100 transition-opacity"
                  animate={{ x: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5 }}
                >
                  <Send className="w-5 h-5 text-blue-400" />
                </motion.div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Quick Message Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.2 }}
        className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-3xl p-5 shadow-2xl"
      >
        <h3 className="text-sm text-blue-300 mb-4">Send a quick message</h3>
        <form onSubmit={handleSubmit} className="space-y-3">
          <input
            type="text"
            placeholder="Your name"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
          />
          <textarea
            placeholder="Your message"
            rows={3}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full px-4 py-3 rounded-2xl bg-white/5 border border-white/10 text-white placeholder:text-white/40 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all resize-none"
          />
          <motion.button
            type="submit"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            disabled={isSending}
            className={`w-full px-4 py-3 rounded-2xl bg-gradient-to-r from-blue-500 to-purple-600 text-white flex items-center justify-center gap-2 shadow-lg shadow-blue-500/25 ${isSending ? 'opacity-70 cursor-not-allowed' : ''}`}
          >
            <Send className="w-4 h-4" />
            <span>{isSending ? 'Sending...' : 'Send Message'}</span>
          </motion.button>
        </form>
      </motion.div>

      {/* Footer note */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
        className="text-center text-sm text-white/40 pt-4"
      >
        <p>Usually responds within 24 hours</p>
      </motion.div>
    </div>
  );
}
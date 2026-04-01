import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Mic, Users, Search, Menu, X, User, LogOut, HelpCircle, Mail } from 'lucide-react';

export default function Home() {
  const navigate = useNavigate();
  // State to control the side menu
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const features = [
    { 
      title: 'Magic Profile', 
      icon: <Mic size={48} />, 
      path: '/profile', 
      desc: 'Speak your story, AI writes your bio.',
      color: 'from-pink-500 to-amber-400',
      glow: 'group-hover:shadow-[0_0_50px_rgba(236,72,153,0.5)]',
      borderHover: 'hover:border-pink-400/50'
    },
    { 
      title: 'Smart Match', 
      icon: <Search size={48} />, 
      path: '/match', 
      desc: 'Find younger minds seeking your skills.',
      color: 'from-blue-600 to-cyan-400',
      glow: 'group-hover:shadow-[0_0_50px_rgba(6,182,212,0.5)]',
      borderHover: 'hover:border-cyan-400/50'
    },
    { 
      title: 'Wisdom Circles', 
      icon: <Users size={48} />, 
      path: '/community', 
      desc: 'Join groups of like-minded peers.',
      color: 'from-violet-600 to-fuchsia-500',
      glow: 'group-hover:shadow-[0_0_50px_rgba(168,85,247,0.5)]',
      borderHover: 'hover:border-violet-400/50'
    },
  ];

  // Links for the new Side Menu
  const menuLinks = [
    { name: 'My Profile', icon: <User size={20} />, path: '/my-settings' },
    { name: 'Help & Support', icon: <HelpCircle size={20} />, path: '/help' },
    { name: 'Contact Us', icon: <Mail size={20} />, path: '/contact' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.8, y: 40 },
    visible: { 
      opacity: 1, 
      scale: 1, 
      y: 0, 
      transition: { type: 'spring', stiffness: 200, damping: 20 } 
    },
  };

  // Helper to handle menu clicks
  const handleMenuNavigation = (path) => {
    setIsMenuOpen(false);
    navigate(path);
  };

  return (
    <div className="h-screen w-screen overflow-hidden bg-[#0B0F19] flex flex-col p-6 md:p-10 relative">
      
      {/* Background Aurora Animations */}
      <motion.div 
        animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        style={{ background: 'radial-gradient(circle, rgba(219,39,119,0.2) 0%, transparent 70%)', willChange: 'transform, opacity' }}
        className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] z-0 pointer-events-none"
      />
      <motion.div 
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        style={{ background: 'radial-gradient(circle, rgba(8,145,178,0.2) 0%, transparent 70%)', willChange: 'transform, opacity' }}
        className="absolute top-[20%] -right-[10%] w-[50vw] h-[50vw] z-0 pointer-events-none"
      />
      <motion.div 
        animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut", delay: 2 }}
        style={{ background: 'radial-gradient(circle, rgba(124,58,237,0.2) 0%, transparent 70%)', willChange: 'transform, opacity' }}
        className="absolute -bottom-[20%] left-[20%] w-[60vw] h-[60vw] z-0 pointer-events-none"
      />

      {/* --- SIDE MENU OVERLAY --- */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            {/* Dark Backdrop (Clicking this closes the menu) */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />
            
            {/* Sliding Menu Drawer */}
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed top-0 left-0 h-full w-80 bg-[#0B0F19]/95 backdrop-blur-3xl border-r border-white/10 z-50 p-8 flex flex-col shadow-2xl"
            >
              <div className="flex justify-between items-center mb-12">
                <h2 className="text-2xl font-bold text-white tracking-tight">Menu</h2>
                <button 
                  onClick={() => setIsMenuOpen(false)}
                  className="p-2 text-gray-400 hover:text-white hover:bg-white/10 rounded-full transition-colors"
                >
                  <X size={24} />
                </button>
              </div>

              {/* Navigation Links */}
              <nav className="flex-1 flex flex-col gap-4">
                {menuLinks.map((link, index) => (
                  <button
                    key={index}
                    onClick={() => handleMenuNavigation(link.path)}
                    className="flex items-center text-left px-4 py-4 text-gray-300 hover:text-white hover:bg-white/5 rounded-2xl transition-all duration-300 border border-transparent hover:border-white/10"
                  >
                    <span className="text-cyan-400 mr-4">{link.icon}</span>
                    <span className="font-medium text-lg">{link.name}</span>
                  </button>
                ))}
              </nav>

              {/* Logout Button pushed to the bottom */}
              <button 
                onClick={() => handleMenuNavigation('/')}
                className="flex items-center justify-center w-full py-4 mt-auto text-pink-400 bg-pink-500/10 hover:bg-pink-500/20 rounded-2xl transition-colors border border-pink-500/20"
              >
                <LogOut size={20} className="mr-3" />
                <span className="font-bold">Log Out</span>
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      {/* ------------------------- */}

      {/* Header - Updated with Hamburger Icon */}
      <header className="flex items-center mb-6 z-20 relative">
        <motion.button 
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsMenuOpen(true)}
          className="p-3 mr-6 text-white bg-white/5 hover:bg-white/10 rounded-full backdrop-blur-md border border-white/10 shadow-lg transition-colors"
        >
          <Menu size={28} />
        </motion.button>
        <div>
          <h1 className="text-5xl font-extrabold tracking-tighter text-white drop-shadow-lg">
            Mentor Mosaic
          </h1>
          <p className="text-gray-300 text-lg mt-1 font-medium">Transforming wisdom into digital legacy.</p>
        </div>
      </header>

      {/* Features Area (Unchanged) */}
      <motion.div 
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex-1 flex flex-col md:flex-row items-center justify-around gap-6 md:gap-10 z-10 relative"
      >
        {features.map((feature, index) => (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ scale: 1.03, y: -10 }} 
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            onClick={() => navigate(feature.path)}
            style={{ transform: 'translateZ(0)', willChange: 'transform' }}
            className="w-full md:w-[30%] aspect-square md:aspect-auto md:h-[85%] cursor-pointer"
          >
            <motion.div
              animate={{ y: [-6, 6, -6] }}
              transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: index * 0.3 }}
              className={`group relative w-full h-full rounded-[60px] flex flex-col items-center justify-center text-center p-10
                bg-white/5 backdrop-blur-xl border border-white/10 ${feature.borderHover}
                transition-colors duration-300 overflow-hidden ${feature.glow} shadow-2xl`}
            >
              <div className="absolute inset-0 rounded-[60px] bg-gradient-to-br from-white/10 via-transparent to-transparent z-0 pointer-events-none"></div>
              <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/10 to-transparent rounded-t-[60px] z-0 pointer-events-none"></div>

              <div className="z-10 flex flex-col items-center gap-6 relative">
                <motion.div 
                  className={`p-1.5 rounded-full bg-gradient-to-br ${feature.color} shadow-lg`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                >
                  <div className="text-white p-6 bg-[#0B0F19]/90 rounded-full">
                    {feature.icon}
                  </div>
                </motion.div>
                
                <div>
                  <h2 className="text-3xl font-bold text-white mb-3 tracking-tight drop-shadow-md">
                    {feature.title}
                  </h2>
                  <p className="text-gray-300 text-lg leading-relaxed max-w-[260px]">
                    {feature.desc}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
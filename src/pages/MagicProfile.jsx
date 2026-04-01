import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Mic, Keyboard, Square, Wand2, UserCheck } from 'lucide-react';

export default function MagicProfile() {
  const navigate = useNavigate();
  
  // States to handle interactions
  const [isRecording, setIsRecording] = useState(false);
  const [textInput, setTextInput] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);

  // Simulated functions for the prototype
  const toggleRecording = () => setIsRecording(!isRecording);
  
  const handleGenerate = () => {
    setIsGenerating(true);
    // Simulate an API call taking 3 seconds, then navigate or show success
    setTimeout(() => {
      setIsGenerating(false);
      alert("Profile Successfully Crafted! (This will route to your dashboard later)");
    }, 3000);
  };

  return (
    // Midnight Blue background to keep theme consistency
    <div className="min-h-screen w-screen bg-[#0B0F19] flex flex-col relative overflow-x-hidden text-white font-sans">
      
      {/* --- Aurora Background Orbs --- */}
      <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          style={{ background: 'radial-gradient(circle, rgba(236,72,153,0.15) 0%, transparent 70%)' }}
          className="absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw]"
        />
        <motion.div 
          animate={{ scale: [1, 1.2, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          style={{ background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)' }}
          className="absolute top-[20%] -right-[10%] w-[60vw] h-[60vw]"
        />
      </div>

      {/* --- Header & Navigation --- */}
      <header className="relative z-20 p-6 md:p-10 flex items-center justify-between">
        <motion.button 
          whileHover={{ x: -5 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/home')}
          className="flex items-center text-gray-400 hover:text-white transition-colors group px-4 py-2 bg-white/5 rounded-full backdrop-blur-md border border-white/10"
        >
          <ArrowLeft size={20} className="mr-2 group-hover:-translate-x-1 transition-transform" /> 
          <span className="font-medium">Back to Home</span>
        </motion.button>
      </header>

      {/* --- Main Content --- */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pb-12 w-full max-w-7xl mx-auto">
        
        {/* Page Titles */}
        <div className="text-center mb-12">
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center justify-center px-4 py-1.5 mb-6 rounded-full bg-pink-500/10 border border-pink-500/20 text-pink-400 font-semibold tracking-wide text-sm uppercase"
          >
            <UserCheck size={16} className="mr-2" /> AI Profile Generator
          </motion.div>
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4 drop-shadow-lg">
            Tell Us Your Story
          </h1>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto font-medium">
            Don't worry about formatting. Speak naturally or type your experiences, and our AI will craft a dignified, professional legacy profile.
          </p>
        </div>

        {/* --- Dual Input Grid --- */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full">
          
          {/* 1. THE VOICE SECTION */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20 }}
            className="relative flex flex-col items-center justify-center p-10 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] shadow-2xl overflow-hidden group hover:border-pink-500/30 transition-colors duration-500 min-h-[400px]"
          >
            <div className="absolute top-6 left-8 flex items-center text-pink-400 font-semibold">
              <Mic size={20} className="mr-2" /> Voice Input
            </div>

            {/* Interactive Mic Button */}
            <div className="relative mt-4">
              {/* Outer pulsing rings (only visible when recording) */}
              {isRecording && (
                <>
                  <motion.div animate={{ scale: [1, 1.5], opacity: [0.5, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="absolute inset-0 bg-pink-500 rounded-full" />
                  <motion.div animate={{ scale: [1, 2], opacity: [0.3, 0] }} transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }} className="absolute inset-0 bg-pink-500 rounded-full" />
                </>
              )}
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={toggleRecording}
                className={`relative z-10 p-8 rounded-full shadow-2xl transition-all duration-300 ${
                  isRecording 
                    ? 'bg-pink-500 text-white shadow-[0_0_40px_rgba(236,72,153,0.6)]' 
                    : 'bg-white/10 text-pink-400 hover:bg-white/20 border border-white/10 group-hover:shadow-[0_0_40px_rgba(236,72,153,0.2)]'
                }`}
              >
                {isRecording ? <Square size={48} fill="currentColor" /> : <Mic size={48} />}
              </motion.button>
            </div>

            {/* --- NEW: Dynamic Audio Equalizer Animation --- */}
            <div className="mt-10 h-16 flex items-end justify-center gap-1.5 w-full">
              {isRecording ? (
                // 15-Bar Equalizer Waveform
                [...Array(15)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      height: ["20%", "100%", "30%", "80%", "20%"]
                    }}
                    transition={{
                      duration: 1.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.08, // The delay creates the sweeping "wave" effect left-to-right
                    }}
                    className="w-2.5 rounded-t-full bg-gradient-to-t from-pink-600 to-pink-300 shadow-[0_0_10px_rgba(236,72,153,0.5)]"
                  />
                ))
              ) : (
                // Idle state text
                <div className="flex flex-col items-center justify-center h-full">
                  <p className="text-gray-400 text-center font-medium">
                    Tap the microphone.<br/>We are listening.
                  </p>
                </div>
              )}
            </div>
          </motion.div>

          {/* 2. THE TEXT SECTION */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.1 }}
            className="relative flex flex-col p-8 bg-white/5 backdrop-blur-xl border border-white/10 rounded-[40px] shadow-2xl group hover:border-cyan-500/30 transition-colors duration-500 min-h-[400px]"
          >
            <div className="flex items-center text-cyan-400 font-semibold mb-6">
              <Keyboard size={20} className="mr-2" /> Text Input
            </div>

            {/* Premium Text Area */}
            <textarea
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              placeholder="e.g., I worked as a mechanical engineer at Ford for 30 years. I love woodworking and want to help young students understand manufacturing..."
              className="flex-1 w-full bg-transparent text-white placeholder-gray-500 text-lg md:text-xl font-medium leading-relaxed resize-none focus:outline-none scrollbar-hide"
            />

            {/* Generate Button Container - Renamed to Craft Profile */}
            <div className="mt-6 flex justify-end">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleGenerate}
                disabled={!textInput.trim() && !isRecording} // Disable if empty
                className={`flex items-center px-8 py-4 rounded-full font-bold text-lg transition-all duration-300 shadow-lg
                  ${(textInput.trim() || isRecording) 
                    ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white hover:shadow-[0_0_30px_rgba(6,182,212,0.4)] cursor-pointer' 
                    : 'bg-white/10 text-gray-500 cursor-not-allowed border border-white/5'
                  }`}
              >
                {isGenerating ? (
                  <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                    <Wand2 size={24} />
                  </motion.div>
                ) : (
                  <>
                    <Wand2 size={20} className="mr-2" /> Craft Profile
                  </>
                )}
              </motion.button>
            </div>
          </motion.div>

        </div>
      </main>
    </div>
  );
}
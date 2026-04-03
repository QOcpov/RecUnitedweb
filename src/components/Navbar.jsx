import { motion } from 'framer-motion';

const Navbar = () => {
  return (
    <nav className="flex flex-col sm:flex-row items-center justify-between py-8 px-6 md:px-12 w-full max-w-5xl mx-auto border-b border-slate-100">
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-2xl font-black tracking-tighter text-slate-900 mb-4 sm:mb-0"
      >
        Rec United.
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="flex items-center gap-6"
      >
        <a href="#" className="font-medium text-slate-500 hover:text-slate-900 transition-colors">Home</a>
        <a href="#" className="font-medium text-slate-500 hover:text-slate-900 transition-colors">Dev Logs</a>
        <a 
          href="https://discord.gg/ZQ9APpxaY" 
          target="_blank" 
          rel="noreferrer"
          className="bg-accent px-5 py-2.5 rounded-full text-white font-medium hover:bg-purple-800 transition-colors shadow-sm text-sm"
        >
          Join Discord
        </a>
      </motion.div>
    </nav>
  );
};

export default Navbar;

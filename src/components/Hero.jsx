import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <article className="px-6 md:px-12 py-16 md:py-24 w-full max-w-5xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="flex items-center gap-3 mb-6 text-sm font-semibold text-accent uppercase tracking-wider">
          <span>Featured Update</span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent"></span>
          <span className="text-slate-400">April 2, 2026</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-[1.1] mb-8 tracking-tight text-balance">
          Bringing back the classic era of Rec Room.
        </h1>
        
        <div className="max-w-3xl text-slate-600 mb-10 text-xl leading-relaxed font-medium">
          <p>
            Welcome to Rec United. We are building a high-performance, community-driven private server. 
            Our mission is to preserve the classic elements of the game we all love, while providing 
            unprecedented freedom to creators and players alike. Here is what we've been working on, 
            and how you can get involved.
          </p>
        </div>

        <div className="flex items-center gap-4">
          <img 
            src="https://api.dicebear.com/7.x/avataaars/svg?seed=Rec" 
            alt="Author" 
            className="w-12 h-12 rounded-full border-2 border-slate-100 bg-slate-50"
          />
          <div>
            <div className="font-bold text-slate-900">The Dev Team</div>
            <div className="text-sm text-slate-500 font-medium">Project Maintainers</div>
          </div>
        </div>

      </motion.div>
    </article>
  );
};

export default Hero;

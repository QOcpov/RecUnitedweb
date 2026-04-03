const Footer = () => {
  return (
    <footer className="px-6 md:px-12 py-16 w-full max-w-5xl mx-auto border-t border-slate-100 mt-10">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <div className="text-xl font-black tracking-tighter text-slate-900 mb-2">Rec United.</div>
          <p className="text-slate-500 font-medium text-sm max-w-sm">
            A community-driven fan revival project. Not affiliated with Against Gravity or Rec Room Inc.
          </p>
        </div>
        
        <div className="flex gap-4">
          <a href="#" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-slate-200 transition-colors">
            X
          </a>
          <a href="https://discord.gg/ZQ9APpxaY" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-accent hover:text-white transition-colors">
            D
          </a>
        </div>
      </div>
      
      <div className="mt-12 text-center text-slate-400 text-sm font-medium">
        <p>© {new Date().getFullYear()} Rec United.</p>
      </div>
    </footer>
  );
};

export default Footer;

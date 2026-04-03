import { motion } from 'framer-motion';

const Features = () => {
  const posts = [
    {
      id: 1,
      title: "Network Architecture & Dedicated Servers",
      excerpt: "A deep dive into how we're structuring our server backend to ensure zero lag, 24/7 uptime, and simple instance spinning for all users.",
      date: "Mar 28, 2026",
      category: "Engineering",
      color: "bg-primary"
    },
    {
      id: 2,
      title: "Recreating Classic Quests from Scratch",
      excerpt: "Our technical artists sit down to discuss the process of extracting, cleaning, and porting the nostalgic assets to our custom engine pipeline.",
      date: "Mar 15, 2026",
      category: "Development",
      color: "bg-secondary"
    },
    {
      id: 3,
      title: "Community Guidelines & Moderation",
      excerpt: "To build a great revival, we need a great community. Here are our transparent thoughts on moderation and keeping Rec United safe.",
      date: "Mar 02, 2026",
      category: "Community",
      color: "bg-slate-100"
    }
  ];

  return (
    <section className="px-6 md:px-12 py-10 w-full max-w-5xl mx-auto border-t border-slate-100">
      <div className="flex items-center justify-between mb-10">
        <h2 className="text-3xl font-bold text-slate-900 tracking-tight">Recent Updates</h2>
        <a href="#" className="text-accent font-medium hover:underline">View all →</a>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {posts.map((post, i) => (
          <motion.article 
            key={post.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="group cursor-pointer"
          >
            <div className={`w-full aspect-[4/3] ${post.color} rounded-2xl mb-5 transition-transform duration-300 group-hover:-translate-y-1`}>
              {/* Image placeholder */}
            </div>
            <div className="flex items-center gap-3 mb-3 text-xs font-bold uppercase tracking-wider text-slate-500">
              <span className="text-accent">{post.category}</span>
              <span>•</span>
              <span>{post.date}</span>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-accent transition-colors leading-snug">
              {post.title}
            </h3>
            <p className="text-slate-600 font-medium text-sm leading-relaxed">
              {post.excerpt}
            </p>
          </motion.article>
        ))}
      </div>
    </section>
  );
};

export default Features;

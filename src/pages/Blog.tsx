import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '@/components/SectionHeading';
import Footer from '@/components/Footer';

gsap.registerPlugin(ScrollTrigger);

const featured = {
  title: 'The Future of Competitive Education in India',
  excerpt: 'How modern coaching institutes are leveraging technology, AI-driven analytics, and personalized learning to create a new generation of achievers.',
  date: 'Feb 15, 2026',
  category: 'Education',
};

const posts = [
  { title: '5 Study Techniques That Actually Work', excerpt: 'Science-backed methods to improve retention and exam performance.', date: 'Feb 10, 2026', category: 'Tips' },
  { title: 'How to Crack IIT-JEE in First Attempt', excerpt: 'A complete roadmap from our top rankers and expert faculty.', date: 'Feb 5, 2026', category: 'Strategy' },
  { title: 'NEET 2026: What Changed This Year', excerpt: 'Complete analysis of new patterns and preparation strategies.', date: 'Jan 28, 2026', category: 'News' },
  { title: "Parent's Guide to Supporting Aspirants", excerpt: 'How parents can create the right environment for exam preparation.', date: 'Jan 20, 2026', category: 'Guidance' },
  { title: 'Mental Health During Exam Season', excerpt: 'Strategies to maintain well-being while preparing for competitive exams.', date: 'Jan 15, 2026', category: 'Wellness' },
  { title: 'Top 10 Mistakes in Board Exam Prep', excerpt: 'Common pitfalls and how to avoid them for maximum marks.', date: 'Jan 10, 2026', category: 'Tips' },
];

const Blog = () => {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (gridRef.current) {
      const cards = gridRef.current.querySelectorAll('.blog-card');
      gsap.fromTo(cards, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, stagger: 0.1, duration: 0.5,
        scrollTrigger: { trigger: gridRef.current, start: 'top 80%' }
      });
    }
    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  return (
    <main>
      <section className="pt-32 pb-8 text-center px-4">
        <SectionHeading title="Blog" subtitle="Insights, tips, and news from our experts" />
      </section>

      {/* Featured */}
      <section className="px-4 pb-12">
        <div className="max-w-4xl mx-auto glass-card rounded-xl p-8 md:p-12 hover:gold-border hover:gold-glow transition-all duration-300 cursor-pointer">
          <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground font-body text-xs font-semibold">{featured.category}</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-4 mb-4">{featured.title}</h2>
          <p className="text-muted-foreground font-body text-base mb-4">{featured.excerpt}</p>
          <span className="text-muted-foreground font-body text-sm">{featured.date}</span>
        </div>
      </section>

      {/* Grid */}
      <section className="section-padding" ref={gridRef}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, i) => (
            <div key={i} className="blog-card glass-card rounded-xl p-6 hover:gold-border transition-all duration-300 cursor-pointer group">
              <span className="px-2 py-1 rounded-full bg-secondary text-secondary-foreground font-body text-xs">{post.category}</span>
              <h3 className="font-heading text-lg font-bold text-foreground mt-3 mb-2 group-hover:text-primary transition-colors">{post.title}</h3>
              <p className="text-muted-foreground font-body text-sm mb-3">{post.excerpt}</p>
              <span className="text-muted-foreground font-body text-xs">{post.date}</span>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Blog;

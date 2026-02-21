import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '@/components/SectionHeading';
import AnimatedCounter from '@/components/AnimatedCounter';
import Footer from '@/components/Footer';
import resultsImg from '@/assets/results-celebration.jpg';

gsap.registerPlugin(ScrollTrigger);

const toppers = [
  { name: 'Aarav Patel', rank: 'AIR 45', exam: 'JEE Advanced 2025', score: '312/360' },
  { name: 'Sneha Gupta', rank: 'AIR 12', exam: 'NEET 2025', score: '705/720' },
  { name: 'Rohan Verma', rank: 'AIR 89', exam: 'JEE Advanced 2025', score: '298/360' },
  { name: 'Kavya Sharma', rank: 'AIR 23', exam: 'NEET 2025', score: '698/720' },
  { name: 'Arjun Nair', rank: 'AIR 156', exam: 'JEE Advanced 2025', score: '278/360' },
  { name: 'Ishita Das', rank: 'State Topper', exam: 'Board Exam 2025', score: '99.2%' },
];

const Results = () => {
  const toppersRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (toppersRef.current) {
      const cards = toppersRef.current.querySelectorAll('.topper-card');
      gsap.fromTo(cards, { opacity: 0, y: 50, scale: 0.9 }, {
        opacity: 1, y: 0, scale: 1, stagger: 0.12, duration: 0.6,
        scrollTrigger: { trigger: toppersRef.current, start: 'top 80%' }
      });
    }
    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  return (
    <main>
      {/* Hero banner */}
      <section className="pt-32 pb-12 text-center px-4 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img src={resultsImg} alt="Results" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10">
          <div className="inline-block px-6 py-3 bg-primary text-primary-foreground rounded-full font-heading text-3xl md:text-5xl font-bold mb-6 gold-glow">
            100% Results
          </div>
          <p className="text-muted-foreground font-body text-lg max-w-xl mx-auto">
            Year after year, our students prove that hard work and expert guidance lead to extraordinary results.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="section-padding bg-card">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <AnimatedCounter end={100} suffix="%" label="Pass Rate" />
          <AnimatedCounter end={45} label="IIT Selections" />
          <AnimatedCounter end={89} label="NEET Selections" />
          <AnimatedCounter end={15} label="State Toppers" />
        </div>
      </section>

      {/* Toppers */}
      <section className="section-padding">
        <SectionHeading title="Our Toppers" subtitle="The champions who made us proud" />
        <div ref={toppersRef} className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {toppers.map((t, i) => (
            <div key={i} className="topper-card glass-card rounded-xl p-6 text-center hover:gold-border hover:gold-glow transition-all duration-300">
              <div className="w-16 h-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 text-2xl font-heading font-bold">
                {t.name.charAt(0)}
              </div>
              <h3 className="font-heading text-xl font-bold text-foreground">{t.name}</h3>
              <p className="gold-gradient-text font-heading text-2xl font-bold mt-2">{t.rank}</p>
              <p className="text-muted-foreground font-body text-sm mt-1">{t.exam}</p>
              <p className="text-primary font-body text-sm font-semibold mt-2">{t.score}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Results;

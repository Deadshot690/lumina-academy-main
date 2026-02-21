import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LightRays from '@/components/LightRays';
import ScrollReveal from '@/components/ScrollReveal';
import SectionHeading from '@/components/SectionHeading';
import AnimatedCounter from '@/components/AnimatedCounter';
import Footer from '@/components/Footer';

gsap.registerPlugin(ScrollTrigger);

const timeline = [
  { year: '2005', title: 'Foundation', desc: 'Elite Academy established with a vision to revolutionize coaching.' },
  { year: '2010', title: 'First 100% Result', desc: 'Achieved 100% board exam pass rate for the first time.' },
  { year: '2015', title: 'IIT Expansion', desc: 'Launched dedicated IIT-JEE and NEET programs.' },
  { year: '2020', title: 'Digital Revolution', desc: 'Introduced hybrid learning with state-of-the-art technology.' },
  { year: '2025', title: 'National Recognition', desc: 'Ranked among top 10 coaching institutes nationwide.' },
];

const whyUs = [
  { icon: '🎯', title: 'Focused Approach', desc: 'Personalized learning paths for every student' },
  { icon: '📊', title: 'Data-Driven', desc: 'Performance analytics to track growth' },
  { icon: '🏅', title: 'Proven Results', desc: '100% result rate for 5 consecutive years' },
  { icon: '👨‍🏫', title: 'Expert Faculty', desc: '50+ teachers from IITs and top universities' },
  { icon: '📚', title: 'Study Material', desc: 'Comprehensive, regularly updated content' },
  { icon: '🤝', title: 'Mentorship', desc: 'One-on-one guidance and doubt clearing' },
];

const About = () => {
  const timelineRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (timelineRef.current) {
      const items = timelineRef.current.querySelectorAll('.timeline-item');
      items.forEach(item => {
        gsap.fromTo(item, { opacity: 0, x: -40 }, {
          opacity: 1, x: 0, duration: 0.6, ease: 'power2.out',
          scrollTrigger: { trigger: item, start: 'top 85%' }
        });
      });
    }
    if (gridRef.current) {
      const cards = gridRef.current.querySelectorAll('.why-card');
      gsap.fromTo(cards, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, stagger: 0.1, duration: 0.5,
        scrollTrigger: { trigger: gridRef.current, start: 'top 80%' }
      });
    }
    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  return (
    <main>
      {/* Hero */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 opacity-40">
          <LightRays raysOrigin="top-center" raysColor="#FFD700" raysSpeed={0.5} lightSpread={0.8} rayLength={2} followMouse={false} mouseInfluence={0} />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="font-heading text-5xl md:text-7xl font-bold text-foreground mb-4">About <span className="gold-gradient-text">Us</span></h1>
          <p className="text-muted-foreground font-body text-lg">The journey of building champions</p>
        </div>
      </section>

      {/* Mission */}
      <section className="section-padding max-w-5xl mx-auto">
        <ScrollReveal baseOpacity={0.1} enableBlur baseRotation={2} blurStrength={3}>
          Our mission is simple — to create an ecosystem where every student discovers their potential, masters their craft, and achieves excellence beyond imagination.
        </ScrollReveal>
      </section>

      {/* Stats */}
      <section className="section-padding bg-card">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <AnimatedCounter end={100} suffix="%" label="Result Rate" />
          <AnimatedCounter end={5000} suffix="+" label="Students Trained" />
          <AnimatedCounter end={18} suffix="+" label="Years" />
          <AnimatedCounter end={50} suffix="+" label="Faculty" />
        </div>
      </section>

      {/* Timeline */}
      <section className="section-padding">
        <SectionHeading title="Our Journey" subtitle="Two decades of excellence" />
        <div ref={timelineRef} className="max-w-3xl mx-auto relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-px" />
          {timeline.map((item, i) => (
            <div key={i} className={`timeline-item relative flex items-start gap-6 mb-12 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
              <div className="hidden md:block md:w-1/2" />
              <div className="absolute left-4 md:left-1/2 w-3 h-3 rounded-full bg-primary -translate-x-1.5 mt-2 gold-glow" />
              <div className="ml-10 md:ml-0 md:w-1/2 glass-card rounded-xl p-6">
                <span className="text-primary font-heading text-2xl font-bold">{item.year}</span>
                <h3 className="font-heading text-lg font-semibold text-foreground mt-1">{item.title}</h3>
                <p className="text-muted-foreground font-body text-sm mt-2">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section-padding bg-card">
        <SectionHeading title="Why Choose Us" subtitle="What sets us apart from the rest" />
        <div ref={gridRef} className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyUs.map((item, i) => (
            <div key={i} className="why-card glass-card rounded-xl p-6 text-center hover:gold-border hover:gold-glow transition-all duration-300">
              <span className="text-4xl mb-4 block">{item.icon}</span>
              <h3 className="font-heading text-lg font-semibold text-foreground mb-2">{item.title}</h3>
              <p className="text-muted-foreground font-body text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default About;

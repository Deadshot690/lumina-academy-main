import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import LightRays from '@/components/LightRays';
import ScrollReveal from '@/components/ScrollReveal';
import ChromaGrid from '@/components/ChromaGrid';
import SectionHeading from '@/components/SectionHeading';
import AnimatedCounter from '@/components/AnimatedCounter';
import Footer from '@/components/Footer';
import teacher1 from '@/assets/teacher1.jpg';
import teacher2 from '@/assets/teacher2.jpg';
import teacher3 from '@/assets/teacher3.jpg';
import teacher4 from '@/assets/teacher4.jpg';
import teacher5 from '@/assets/teacher5.jpg';
import teacher6 from '@/assets/teacher6.jpg';

gsap.registerPlugin(ScrollTrigger);

const courses = [
  { title: 'IIT-JEE', desc: 'Advanced Physics, Chemistry & Mathematics for engineering aspirants', icon: '🔬' },
  { title: 'NEET', desc: 'Biology, Physics & Chemistry for medical entrance excellence', icon: '🏥' },
  { title: 'Foundation', desc: 'Class 8-10 programs building strong academic fundamentals', icon: '📐' },
  { title: 'Board Exams', desc: 'CBSE & State Board preparation with guaranteed results', icon: '📝' },
  { title: 'Olympiad', desc: 'National & International Science and Math Olympiad prep', icon: '🏆' },
  { title: 'Crash Course', desc: 'Intensive short-term revision programs before exams', icon: '⚡' },
];

const faculty = [
  { image: teacher1, title: 'Dr. Raj Sharma', subtitle: 'Mathematics Expert', borderColor: '#FFD700', gradient: 'linear-gradient(145deg, #1a1a0a, #000)' },
  { image: teacher2, title: 'Prof. Anita Desai', subtitle: 'Chemistry HOD', borderColor: '#FFD700', gradient: 'linear-gradient(210deg, #1a0a0a, #000)' },
  { image: teacher3, title: 'Dr. Vikram Singh', subtitle: 'Physics Specialist', borderColor: '#FFD700', gradient: 'linear-gradient(165deg, #0a1a0a, #000)' },
  { image: teacher4, title: 'Ms. Priya Mehta', subtitle: 'Biology Expert', borderColor: '#FFD700', gradient: 'linear-gradient(195deg, #0a0a1a, #000)' },
  { image: teacher5, title: 'Prof. Suresh Kumar', subtitle: 'English & Reasoning', borderColor: '#FFD700', gradient: 'linear-gradient(225deg, #1a1a00, #000)' },
  { image: teacher6, title: 'Dr. Kavita Iyer', subtitle: 'Organic Chemistry', borderColor: '#FFD700', gradient: 'linear-gradient(135deg, #1a0a1a, #000)' },
];

const Home = () => {
  const navigate = useNavigate();
  const heroRef = useRef<HTMLDivElement>(null);
  const coursesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Hero animation
    if (heroRef.current) {
      const els = heroRef.current.querySelectorAll('.hero-animate');
      gsap.fromTo(els, { opacity: 0, y: 50 }, { opacity: 1, y: 0, stagger: 0.2, duration: 1, ease: 'power3.out', delay: 0.3 });
    }

    // Course cards stagger
    if (coursesRef.current) {
      const cards = coursesRef.current.querySelectorAll('.course-card');
      gsap.fromTo(cards, { opacity: 0, y: 60 }, {
        opacity: 1, y: 0, stagger: 0.1, duration: 0.6, ease: 'power2.out',
        scrollTrigger: { trigger: coursesRef.current, start: 'top 80%' }
      });
    }

    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  return (
    <main>
      {/* Hero */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <LightRays
            raysOrigin="top-center"
            raysColor="#FFD700"
            raysSpeed={1}
            lightSpread={0.6}
            rayLength={3}
            followMouse={true}
            mouseInfluence={0.1}
            noiseAmount={0}
            distortion={0}
            pulsating={false}
            fadeDistance={0.05}
            saturation={2.5}
            className="light-rays-mobile-boost"
          />
        </div>
        <div ref={heroRef} className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h1 className="hero-animate font-heading text-5xl md:text-7xl lg:text-8xl font-bold text-foreground mb-6 leading-tight">
            ELITE <span className="gold-gradient-text">ACADEMY</span>
          </h1>
          <p className="hero-animate font-body text-lg md:text-xl text-muted-foreground mb-4 max-w-2xl mx-auto">
            Where excellence meets discipline. Where students don't just study — they dominate.
          </p>
          <p className="hero-animate font-heading text-sm md:text-base text-primary tracking-[0.3em] uppercase mb-10">
            Serious Institute. Serious Results.
          </p>
          <button
            onClick={() => navigate('/contact')}
            className="hero-animate px-8 py-4 bg-primary text-primary-foreground font-body font-semibold text-base rounded-lg gold-glow hover:scale-105 transition-transform duration-300"
          >
            Enroll Now →
          </button>
        </div>
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="hsl(45 100% 50%)" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </section>

      {/* About Preview */}
      <section className="section-padding max-w-5xl mx-auto">
        <ScrollReveal baseOpacity={0.1} enableBlur baseRotation={3} blurStrength={4}>
          Where excellence meets discipline. Where students don't just study — they dominate. We build champions who conquer every exam, every challenge, every dream.
        </ScrollReveal>
      </section>

      {/* Stats */}
      <section className="section-padding bg-card">
        <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <AnimatedCounter end={100} suffix="%" label="Result Rate" />
          <AnimatedCounter end={5000} suffix="+" label="Students Trained" />
          <AnimatedCounter end={18} suffix="+" label="Years of Excellence" />
          <AnimatedCounter end={50} suffix="+" label="Expert Faculty" />
        </div>
      </section>

      {/* Courses Preview */}
      <section className="section-padding" ref={coursesRef}>
        <SectionHeading title="Our Programs" subtitle="Comprehensive courses designed for competitive excellence" />
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, i) => (
            <div key={i} className="course-card glass-card rounded-xl p-6 hover:gold-border hover:gold-glow transition-all duration-300 cursor-pointer group">
              <span className="text-4xl mb-4 block">{course.icon}</span>
              <h3 className="font-heading text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{course.title}</h3>
              <p className="text-muted-foreground font-body text-sm">{course.desc}</p>
            </div>
          ))}
        </div>
      </section>



      {/* CTA */}
      <section className="section-padding text-center">
        <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-6">
          Ready to <span className="gold-gradient-text">Dominate</span>?
        </h2>
        <p className="text-muted-foreground font-body mb-8 max-w-xl mx-auto">
          Join thousands of successful students who chose Elite Academy as their launchpad.
        </p>
        <button
          onClick={() => navigate('/contact')}
          className="px-8 py-4 bg-primary text-primary-foreground font-body font-semibold rounded-lg gold-glow hover:scale-105 transition-transform duration-300"
        >
          Start Your Journey →
        </button>
      </section>

      <Footer />
    </main>
  );
};

export default Home;

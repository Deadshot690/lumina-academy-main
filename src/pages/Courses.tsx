import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '@/components/SectionHeading';
import Footer from '@/components/Footer';

gsap.registerPlugin(ScrollTrigger);

const courses = [
  { title: 'IIT-JEE Advanced', duration: '2 Years', fee: '₹1,50,000/yr', desc: 'Comprehensive preparation for JEE Main & Advanced with expert faculty, weekly tests, and doubt sessions.', icon: '🔬', features: ['Physics, Chemistry, Maths', 'Weekly mock tests', '1-on-1 doubt sessions', 'Study material included'] },
  { title: 'NEET UG', duration: '2 Years', fee: '₹1,20,000/yr', desc: 'Complete medical entrance preparation covering Biology, Physics, and Chemistry with lab sessions.', icon: '🏥', features: ['Biology, Physics, Chemistry', 'Lab practicals', 'NCERT mastery', 'Previous year analysis'] },
  { title: 'Foundation (8-10)', duration: '1 Year', fee: '₹80,000/yr', desc: 'Strong academic foundation for Class 8-10 students preparing for competitive exams ahead.', icon: '📐', features: ['All subjects', 'Olympiad prep', 'Board exam focus', 'Mental aptitude'] },
  { title: 'Board Exam Mastery', duration: '1 Year', fee: '₹60,000/yr', desc: 'Guaranteed results in CBSE and State Board exams with focused, exam-oriented preparation.', icon: '📝', features: ['CBSE & State Board', 'Sample paper practice', 'Exam strategies', 'Revision workshops'] },
  { title: 'Olympiad Special', duration: '6 Months', fee: '₹40,000', desc: 'Specialized training for National and International Science and Mathematics Olympiads.', icon: '🏆', features: ['NSO, IMO, NTSE', 'Problem solving', 'Advanced concepts', 'Mock Olympiads'] },
  { title: 'Crash Course', duration: '3 Months', fee: '₹30,000', desc: 'Intensive last-minute revision and practice for upcoming entrance exams.', icon: '⚡', features: ['Quick revision', 'Formula sheets', 'Daily tests', 'Exam tips'] },
];

const Courses = () => {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardsRef.current) {
      const cards = cardsRef.current.querySelectorAll('.course-detail-card');
      gsap.fromTo(cards, { opacity: 0, y: 60, scale: 0.95 }, {
        opacity: 1, y: 0, scale: 1, stagger: 0.12, duration: 0.7, ease: 'power2.out',
        scrollTrigger: { trigger: cardsRef.current, start: 'top 80%' }
      });
    }
    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  return (
    <main>
      <section className="pt-32 pb-8 text-center px-4">
        <SectionHeading title="Our Courses" subtitle="Programs designed for competitive excellence and academic mastery" />
      </section>

      <section className="section-padding" ref={cardsRef}>
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {courses.map((course, i) => (
            <div key={i} className="course-detail-card glass-card rounded-xl overflow-hidden hover:gold-border hover:gold-glow transition-all duration-300 group">
              <div className="p-8">
                <div className="flex items-start justify-between mb-4">
                  <span className="text-5xl">{course.icon}</span>
                  <span className="px-3 py-1 rounded-full bg-primary text-primary-foreground font-body text-xs font-semibold">{course.duration}</span>
                </div>
                <h3 className="font-heading text-2xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">{course.title}</h3>
                <p className="text-muted-foreground font-body text-sm mb-4">{course.desc}</p>
                <ul className="space-y-2 mb-6">
                  {course.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-2 text-muted-foreground font-body text-sm">
                      <span className="text-primary text-xs">✦</span> {f}
                    </li>
                  ))}
                </ul>
                <div className="flex items-center justify-between">
                  <span className="font-heading text-2xl font-bold gold-gradient-text">{course.fee}</span>
                  <button className="px-4 py-2 bg-primary text-primary-foreground font-body text-sm font-semibold rounded-lg hover:scale-105 transition-transform">
                    Enquire Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Courses;

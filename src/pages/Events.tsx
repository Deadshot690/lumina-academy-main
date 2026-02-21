import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionHeading from '@/components/SectionHeading';
import Footer from '@/components/Footer';

gsap.registerPlugin(ScrollTrigger);

const upcoming = [
  { title: 'JEE Mock Test Series', date: 'Mar 5, 2026', time: '9:00 AM', venue: 'Main Campus', desc: 'Full-length mock test simulating actual JEE Advanced conditions.' },
  { title: 'Science Exhibition', date: 'Mar 15, 2026', time: '10:00 AM', venue: 'Auditorium', desc: 'Annual science exhibition showcasing student innovations and projects.' },
  { title: 'Parent-Teacher Meet', date: 'Mar 22, 2026', time: '11:00 AM', venue: 'Conference Hall', desc: 'Quarterly review of student performance and progress discussion.' },
  { title: 'Career Counseling Workshop', date: 'Apr 2, 2026', time: '2:00 PM', venue: 'Seminar Hall', desc: 'Expert guidance on career paths after competitive exams.' },
];

const past = [
  { title: 'Annual Day 2025', date: 'Dec 20, 2025' },
  { title: 'Toppers Felicitation', date: 'Nov 15, 2025' },
  { title: 'Diwali Celebration', date: 'Oct 28, 2025' },
  { title: 'Independence Day', date: 'Aug 15, 2025' },
];

const Events = () => {
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardsRef.current) {
      const cards = cardsRef.current.querySelectorAll('.event-card');
      gsap.fromTo(cards, { opacity: 0, y: 40 }, {
        opacity: 1, y: 0, stagger: 0.15, duration: 0.6,
        scrollTrigger: { trigger: cardsRef.current, start: 'top 80%' }
      });
    }
    return () => { ScrollTrigger.getAll().forEach(t => t.kill()); };
  }, []);

  return (
    <main>
      <section className="pt-32 pb-8 text-center px-4">
        <SectionHeading title="Events" subtitle="Stay updated with our latest happenings" />
      </section>

      {/* Upcoming */}
      <section className="section-padding" ref={cardsRef}>
        <h3 className="font-heading text-2xl font-bold text-foreground text-center mb-10">Upcoming Events</h3>
        <div className="max-w-4xl mx-auto space-y-6">
          {upcoming.map((event, i) => (
            <div key={i} className="event-card glass-card rounded-xl p-6 md:p-8 flex flex-col md:flex-row gap-6 hover:gold-border transition-all duration-300">
              <div className="flex-shrink-0 text-center md:text-left">
                <div className="inline-block px-4 py-2 bg-primary text-primary-foreground rounded-lg font-body text-sm font-bold">
                  {event.date}
                </div>
                <p className="text-muted-foreground font-body text-xs mt-2">{event.time}</p>
              </div>
              <div>
                <h4 className="font-heading text-xl font-bold text-foreground mb-1">{event.title}</h4>
                <p className="text-muted-foreground font-body text-sm mb-2">{event.desc}</p>
                <span className="text-primary font-body text-xs">📍 {event.venue}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Past */}
      <section className="section-padding bg-card">
        <h3 className="font-heading text-2xl font-bold text-foreground text-center mb-10">Past Events</h3>
        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-4">
          {past.map((event, i) => (
            <div key={i} className="glass-card rounded-xl p-4 text-center hover:gold-border transition-all duration-300">
              <h4 className="font-heading text-sm font-bold text-foreground mb-1">{event.title}</h4>
              <span className="text-muted-foreground font-body text-xs">{event.date}</span>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Events;

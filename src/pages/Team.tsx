import ChromaGrid from '@/components/ChromaGrid';
import SectionHeading from '@/components/SectionHeading';
import Footer from '@/components/Footer';
import teacher1 from '@/assets/teacher1.jpg';
import teacher2 from '@/assets/teacher2.jpg';
import teacher3 from '@/assets/teacher3.jpg';
import teacher4 from '@/assets/teacher4.jpg';
import teacher5 from '@/assets/teacher5.jpg';
import teacher6 from '@/assets/teacher6.jpg';

const faculty = [
  { image: teacher1, title: 'Dr. Raj Sharma', subtitle: 'Mathematics Expert — 15 yrs experience', borderColor: '#FFD700', gradient: 'linear-gradient(145deg, #1a1a0a, #000)' },
  { image: teacher2, title: 'Prof. Anita Desai', subtitle: 'Chemistry HOD — 12 yrs experience', borderColor: '#FFD700', gradient: 'linear-gradient(210deg, #1a0a0a, #000)' },
  { image: teacher3, title: 'Dr. Vikram Singh', subtitle: 'Physics Specialist — 18 yrs experience', borderColor: '#FFD700', gradient: 'linear-gradient(165deg, #0a1a0a, #000)' },
  { image: teacher4, title: 'Ms. Priya Mehta', subtitle: 'Biology Expert — 8 yrs experience', borderColor: '#FFD700', gradient: 'linear-gradient(195deg, #0a0a1a, #000)' },
  { image: teacher5, title: 'Prof. Suresh Kumar', subtitle: 'English & Reasoning — 20 yrs experience', borderColor: '#FFD700', gradient: 'linear-gradient(225deg, #1a1a00, #000)' },
  { image: teacher6, title: 'Dr. Kavita Iyer', subtitle: 'Organic Chemistry — 14 yrs experience', borderColor: '#FFD700', gradient: 'linear-gradient(135deg, #1a0a1a, #000)' },
];

const Team = () => {
  return (
    <main>
      <section className="pt-32 pb-8 text-center px-4">
        <SectionHeading title="Our Team" subtitle="The brilliant minds shaping tomorrow's leaders" />
      </section>

      <section className="pb-24" style={{ minHeight: '700px', position: 'relative' }}>
        <ChromaGrid items={faculty} radius={300} damping={0.45} fadeOut={0.6} ease="power3.out" />
      </section>

      <Footer />
    </main>
  );
};

export default Team;

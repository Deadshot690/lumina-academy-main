import SectionHeading from '@/components/SectionHeading';
import Footer from '@/components/Footer';
import classroom from '@/assets/classroom.jpg';
import results from '@/assets/results-celebration.jpg';
import teacher1 from '@/assets/teacher1.jpg';
import teacher2 from '@/assets/teacher2.jpg';
import teacher3 from '@/assets/teacher3.jpg';
import teacher4 from '@/assets/teacher4.jpg';

const images = [
  { src: classroom, title: 'Modern Classrooms' },
  { src: results, title: 'Results Celebration' },
  { src: teacher1, title: 'Expert Faculty' },
  { src: teacher2, title: 'Award Ceremony' },
  { src: teacher3, title: 'Science Lab' },
  { src: teacher4, title: 'Annual Day' },
];

const Gallery = () => {
  return (
    <main>
      <section className="pt-32 pb-8 text-center px-4">
        <SectionHeading title="Gallery" subtitle="Glimpses of excellence at Elite Academy" />
      </section>

      <section className="section-padding">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((img, i) => (
            <div key={i} className="group relative overflow-hidden rounded-xl aspect-[4/3] glass-card">
              <img src={img.src} alt={img.title} loading="lazy" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                <h3 className="font-heading text-lg font-bold text-foreground">{img.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
};

export default Gallery;

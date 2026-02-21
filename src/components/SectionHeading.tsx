interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
}

const SectionHeading = ({ title, subtitle, className = '' }: SectionHeadingProps) => {
  return (
    <div className={`text-center mb-16 ${className}`}>
      <h2 className="font-heading text-3xl md:text-5xl font-bold text-foreground mb-4">{title}</h2>
      {subtitle && <p className="text-muted-foreground font-body text-lg max-w-2xl mx-auto">{subtitle}</p>}
      <div className="gold-line max-w-[100px] mx-auto mt-6" />
    </div>
  );
};

export default SectionHeading;

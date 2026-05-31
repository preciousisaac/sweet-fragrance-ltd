import ScrollReveal from './ScrollReveal';

interface SectionHeaderProps {
  label: string;
  heading: string;
  description?: string;
  light?: boolean;
  centered?: boolean;
}

export default function SectionHeader({ label, heading, description, light = false, centered = true }: SectionHeaderProps) {
  return (
    <div className={`mb-12 lg:mb-16 ${centered ? 'text-center' : ''}`}>
      <ScrollReveal>
        <div className={`flex items-center gap-3 mb-4 ${centered ? 'justify-center' : ''}`}>
          <span className="label-gold">{label}</span>
        </div>
        <div className={`h-[3px] w-10 bg-gold-500 mb-5 ${centered ? 'mx-auto' : ''}`} />
      </ScrollReveal>
      <ScrollReveal delay={0.1}>
        <h2 className={`font-serif text-3xl md:text-4xl lg:text-[48px] font-normal leading-tight tracking-tight ${
          light ? 'text-white' : 'text-navy-900'
        }`}>
          {heading}
        </h2>
      </ScrollReveal>
      {description && (
        <ScrollReveal delay={0.2}>
          <p className={`mt-4 text-base lg:text-lg leading-relaxed max-w-2xl ${
            centered ? 'mx-auto' : ''
          } ${light ? 'text-white/50' : 'text-slate-500'}`}>
            {description}
          </p>
        </ScrollReveal>
      )}
    </div>
  );
}

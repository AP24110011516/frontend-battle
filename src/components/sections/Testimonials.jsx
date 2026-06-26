import Container from '../common/Container';
import { useInView } from '../../hooks/useInView';

const testimonials = [
  { id: 1, name: 'Sarah Jenkins', role: 'CTO at TechFlow', content: 'NextGen.AI completely transformed our data pipelines. We reduced ETL time by 80% within the first month.', avatar: 'SJ' },
  { id: 2, name: 'David Chen', role: 'VP of Data, GlobalTech', content: 'The predictive modeling accuracy is unmatched. We are now forecasting market trends with unprecedented precision.', avatar: 'DC' },
  { id: 3, name: 'Elena Rodriguez', role: 'Lead Architect', content: 'Zero-maintenance data pipelines sound like a myth until you use this platform. It just works.', avatar: 'ER' },
];

export default function Testimonials() {
  const [ref, isInView] = useInView();

  return (
    <section id="testimonials" className="py-24 bg-[var(--color-arctic-powder)] relative" ref={ref}>
      <Container>
        <div className={`text-center mb-16 reveal ${isInView ? 'visible' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-nocturnal-expedition)] mb-4">
            Trusted by Leaders
          </h2>
          <p className="text-xl text-[var(--color-oceanic-noir)] max-w-2xl mx-auto">
            See how forward-thinking enterprises are using our platform to dominate their industries.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div key={t.id} className={`bg-white rounded-2xl p-8 border border-[var(--color-mystic-mint)] shadow-sm hover:shadow-xl transition-all duration-300 reveal ${isInView ? 'visible' : ''} stagger-${i + 1}`}>
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 rounded-full bg-[var(--color-mystic-mint)] flex items-center justify-center text-[var(--color-nocturnal-expedition)] font-bold text-xl mr-4">
                  {t.avatar}
                </div>
                <div>
                  <h4 className="font-bold text-[var(--color-nocturnal-expedition)]">{t.name}</h4>
                  <p className="text-sm text-[var(--color-oceanic-noir)] opacity-80">{t.role}</p>
                </div>
              </div>
              <p className="text-[var(--color-oceanic-noir)] italic">"{t.content}"</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

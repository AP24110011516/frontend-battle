import Container from '../common/Container';
import Button from '../common/Button';
import { useInView } from '../../hooks/useInView';

export default function CTA() {
  const [ref, isInView] = useInView();

  return (
    <section className="py-24 relative overflow-hidden bg-[var(--color-nocturnal-expedition)]" ref={ref}>
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -right-1/2 w-[800px] h-[800px] bg-[var(--color-oceanic-noir)] rounded-full blur-[120px] opacity-60 animate-float" />
        <div className="absolute -bottom-1/2 -left-1/2 w-[600px] h-[600px] bg-[var(--color-mystic-mint)] rounded-full blur-[120px] opacity-10 animate-float" style={{ animationDelay: '2s' }} />
      </div>
      
      <Container className="relative z-10 text-center">
        <h2 className={`text-4xl md:text-6xl font-bold text-[var(--color-arctic-powder)] mb-6 reveal ${isInView ? 'visible' : ''}`}>
          Ready to automate your future?
        </h2>
        <p className={`text-xl text-[var(--color-mystic-mint)] max-w-2xl mx-auto mb-10 reveal ${isInView ? 'visible' : ''} stagger-1`}>
          Join thousands of enterprises already building the next generation of data infrastructure.
        </p>
        
        <div className={`reveal ${isInView ? 'visible' : ''} stagger-2`}>
          <Button variant="primary" className="text-xl px-10 py-5 font-bold shadow-[0_0_30px_rgba(255,200,1,0.3)] hover:shadow-[0_0_40px_rgba(255,200,1,0.5)]">
            Get Started Now
          </Button>
        </div>
      </Container>
    </section>
  );
}

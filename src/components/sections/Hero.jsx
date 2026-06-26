import Container from '../common/Container';
import Button from '../common/Button';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden flex items-center min-h-[90vh]">
      {/* Background glowing effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[var(--color-mystic-mint)] rounded-full blur-[100px] opacity-50 -z-10 animate-float" />
      
      <Container className="relative z-10 text-center">
        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-8 animate-fade-up" style={{ animationDelay: '0.1s' }}>
          Next-Gen AI for
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-nocturnal-expedition)] via-[var(--color-deep-saffron)] to-[var(--color-forsythia)] animate-gradient-text inline-block">
            Data Automation
          </span>
        </h1>
        
        <p className="mt-6 text-xl md:text-2xl text-[var(--color-oceanic-noir)] max-w-3xl mx-auto mb-10 animate-fade-up" style={{ animationDelay: '0.2s' }}>
          Unleash the power of artificial intelligence to automate your data pipelines, extract actionable insights, and scale your enterprise at unprecedented speeds.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-scale-in" style={{ animationDelay: '0.4s' }}>
          <Button variant="primary" className="w-full sm:w-auto text-lg px-8 py-4">
            Start Free Trial
          </Button>
          <Button variant="outline" className="w-full sm:w-auto text-lg px-8 py-4">
            Book a Demo
          </Button>
        </div>
      </Container>
    </section>
  );
}

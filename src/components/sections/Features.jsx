import { useState } from 'react';
import Container from '../common/Container';
import BentoGrid from '../features/BentoGrid';
import Accordion from '../features/Accordion';
import { useIsMobile } from '../../hooks/useIsMobile';
import { useInView } from '../../hooks/useInView';

const featuresData = [
  { id: 1, title: 'Neural Processing', description: 'Advanced neural networks that learn from your data patterns to optimize workflows automatically.', icon: '🧠', span: 'col-span-1 md:col-span-2 row-span-2' },
  { id: 2, title: 'Real-time Analytics', description: 'Millisecond latency for critical business decisions.', icon: '⚡', span: 'col-span-1 row-span-1' },
  { id: 3, title: 'Predictive Modeling', description: 'Forecast trends with 99.9% accuracy based on historical data.', icon: '📈', span: 'col-span-1 row-span-1' },
  { id: 4, title: 'Automated ETL', description: 'Zero-maintenance data pipelines that scale infinitely.', icon: '🔄', span: 'col-span-1 md:col-span-1 row-span-2' },
  { id: 5, title: 'Enterprise Security', description: 'Bank-grade encryption for your most sensitive data at rest and in transit.', icon: '🔒', span: 'col-span-1 md:col-span-2 row-span-1' },
];

export default function Features() {
  const [activeIndex, setActiveIndex] = useState(0);
  const isMobile = useIsMobile(768);
  const [ref, isInView] = useInView(0.1);

  return (
    <section id="features" className="py-24 bg-white relative" ref={ref}>
      <Container>
        <div className={`text-center mb-16 reveal ${isInView ? 'visible' : ''}`}>
          <h2 className="text-4xl md:text-5xl font-bold text-[var(--color-nocturnal-expedition)] mb-4">
            Powerful Features
          </h2>
          <p className="text-xl text-[var(--color-oceanic-noir)] max-w-2xl mx-auto">
            Everything you need to automate your data infrastructure, built with next-generation AI.
          </p>
        </div>

        <div className={`reveal ${isInView ? 'visible' : ''}`} style={{ transitionDelay: '100ms' }}>
          {isMobile ? (
            <Accordion 
              data={featuresData} 
              activeIndex={activeIndex} 
              setActiveIndex={setActiveIndex} 
            />
          ) : (
            <BentoGrid 
              data={featuresData} 
              activeIndex={activeIndex} 
              setActiveIndex={setActiveIndex} 
              isInView={isInView}
            />
          )}
        </div>
      </Container>
    </section>
  );
}

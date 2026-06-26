export default function BentoGrid({ data, activeIndex, setActiveIndex, isInView }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[220px]">
      {data.map((feature, index) => {
        const isActive = activeIndex === index;
        return (
          <div
            key={feature.id}
            onMouseEnter={() => setActiveIndex(index)}
            className={`
              ${feature.span}
              relative overflow-hidden rounded-2xl p-8 transition-all duration-300
              ${isActive ? 'bg-[var(--color-nocturnal-expedition)] text-white shadow-xl scale-[1.02]' : 'bg-[var(--color-mystic-mint)] text-[var(--color-oceanic-noir)]'}
              border border-[var(--color-mystic-mint)]
              cursor-pointer group flex flex-col justify-between
              reveal ${isInView ? 'visible' : ''} stagger-${index + 1}
            `}
          >
            <div className="relative z-10">
              <div className="text-4xl mb-6 group-hover:animate-float inline-block">{feature.icon}</div>
              <h3 className={`text-2xl font-bold mb-3 ${isActive ? 'text-[var(--color-forsythia)]' : 'text-[var(--color-nocturnal-expedition)]'}`}>
                {feature.title}
              </h3>
              <p className={`text-lg ${isActive ? 'text-[var(--color-arctic-powder)] opacity-90' : 'text-[var(--color-oceanic-noir)] opacity-80'}`}>
                {feature.description}
              </p>
            </div>
            
            {/* Hover decorative element */}
            <div className={`absolute -bottom-10 -right-10 w-40 h-40 rounded-full transition-opacity duration-300 blur-2xl pointer-events-none ${isActive ? 'bg-[var(--color-deep-saffron)] opacity-30' : 'opacity-0'}`} />
          </div>
        );
      })}
    </div>
  );
}

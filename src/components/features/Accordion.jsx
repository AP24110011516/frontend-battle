export default function Accordion({ data, activeIndex, setActiveIndex }) {
  return (
    <div className="space-y-4 animate-fade-up" style={{ animationDelay: '0.2s' }}>
      {data.map((feature, index) => {
        const isOpen = activeIndex === index;
        return (
          <div 
            key={feature.id}
            className={`
              rounded-2xl border transition-all duration-300 overflow-hidden
              ${isOpen ? 'border-[var(--color-nocturnal-expedition)] bg-[var(--color-nocturnal-expedition)] shadow-lg' : 'border-[var(--color-mystic-mint)] bg-[var(--color-mystic-mint)]'}
            `}
          >
            <button
              className="w-full px-6 py-5 flex items-center justify-between text-left focus:outline-none"
              onClick={() => setActiveIndex(isOpen ? -1 : index)}
            >
              <div className="flex items-center gap-4">
                <span className="text-2xl">{feature.icon}</span>
                <h3 className={`text-xl font-bold ${isOpen ? 'text-[var(--color-forsythia)]' : 'text-[var(--color-nocturnal-expedition)]'}`}>
                  {feature.title}
                </h3>
              </div>
              <svg 
                className={`w-6 h-6 flex-shrink-0 transition-transform duration-300 ${isOpen ? 'rotate-180 text-[var(--color-forsythia)]' : 'text-[var(--color-oceanic-noir)]'}`} 
                fill="none" viewBox="0 0 24 24" stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </button>
            
            <div 
              className={`px-6 transition-all duration-300 ease-in-out`}
              style={{
                maxHeight: isOpen ? '200px' : '0px',
                opacity: isOpen ? 1 : 0,
                paddingBottom: isOpen ? '1.5rem' : '0px'
              }}
            >
              <p className="text-[var(--color-arctic-powder)] text-lg pl-[3.5rem]">
                {feature.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}

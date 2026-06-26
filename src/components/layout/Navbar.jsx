import { useState } from 'react';
import Container from '../common/Container';
import Button from '../common/Button';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 bg-[var(--color-arctic-powder)]/90 backdrop-blur-md z-50 border-b border-[var(--color-mystic-mint)]">
      <Container>
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0 animate-fade-up" style={{ animationDelay: '0.1s' }}>
            <span className="font-mono font-bold text-2xl text-[var(--color-nocturnal-expedition)]">NextGen<span className="text-[var(--color-deep-saffron)]">.AI</span></span>
          </div>
          
          {/* Desktop Menu */}
          <nav className="hidden md:flex space-x-8 animate-fade-up" style={{ animationDelay: '0.2s' }}>
            <a href="#features" className="text-[var(--color-oceanic-noir)] hover:text-[var(--color-deep-saffron)] transition-colors font-medium">Features</a>
            <a href="#pricing" className="text-[var(--color-oceanic-noir)] hover:text-[var(--color-deep-saffron)] transition-colors font-medium">Pricing</a>
            <a href="#testimonials" className="text-[var(--color-oceanic-noir)] hover:text-[var(--color-deep-saffron)] transition-colors font-medium">Testimonials</a>
          </nav>
          
          <div className="hidden md:flex items-center animate-fade-up" style={{ animationDelay: '0.3s' }}>
            <Button variant="primary">Get Started</Button>
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-[var(--color-oceanic-noir)] hover:text-[var(--color-deep-saffron)] focus:outline-none p-2"
              aria-label="Toggle navigation"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-[var(--color-mystic-mint)] shadow-lg absolute w-full">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <a href="#features" className="block px-3 py-2 rounded-md text-base font-medium text-[var(--color-oceanic-noir)] hover:bg-[var(--color-mystic-mint)]">Features</a>
            <a href="#pricing" className="block px-3 py-2 rounded-md text-base font-medium text-[var(--color-oceanic-noir)] hover:bg-[var(--color-mystic-mint)]">Pricing</a>
            <a href="#testimonials" className="block px-3 py-2 rounded-md text-base font-medium text-[var(--color-oceanic-noir)] hover:bg-[var(--color-mystic-mint)]">Testimonials</a>
            <div className="px-3 py-2">
              <Button variant="primary" className="w-full">Get Started</Button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

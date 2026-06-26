import Container from '../common/Container';

export default function Footer() {
  return (
    <footer className="bg-[var(--color-oceanic-noir)] py-12 border-t border-[var(--color-nocturnal-expedition)]">
      <Container>
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex justify-center md:justify-start mb-6 md:mb-0">
            <span className="font-mono font-bold text-2xl text-[var(--color-arctic-powder)]">NextGen<span className="text-[var(--color-forsythia)]">.AI</span></span>
          </div>
          <div className="flex justify-center space-x-6">
            <a href="#" className="text-gray-400 hover:text-[var(--color-arctic-powder)] transition-colors">
              <span className="sr-only">Twitter</span>
              Twitter
            </a>
            <a href="#" className="text-gray-400 hover:text-[var(--color-arctic-powder)] transition-colors">
              <span className="sr-only">GitHub</span>
              GitHub
            </a>
            <a href="#" className="text-gray-400 hover:text-[var(--color-arctic-powder)] transition-colors">
              <span className="sr-only">LinkedIn</span>
              LinkedIn
            </a>
          </div>
        </div>
        <div className="mt-8 border-t border-[var(--color-nocturnal-expedition)] pt-8 md:flex md:items-center md:justify-between text-gray-400 text-sm text-center md:text-left">
          <p>&copy; {new Date().getFullYear()} NextGen AI, Inc. All rights reserved.</p>
        </div>
      </Container>
    </footer>
  );
}

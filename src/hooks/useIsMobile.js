import { useWindowSize } from './useWindowSize';

export function useIsMobile(breakpoint = 768) {
  const { width } = useWindowSize();
  return width < breakpoint;
}

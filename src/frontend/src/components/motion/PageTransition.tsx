import { type ReactNode } from 'react';
import { useReducedMotionPreference } from '../../hooks/useReducedMotionPreference';

interface PageTransitionProps {
  children: ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  const prefersReducedMotion = useReducedMotionPreference();

  if (prefersReducedMotion) {
    return <>{children}</>;
  }

  return <div className="animate-fade-in">{children}</div>;
}

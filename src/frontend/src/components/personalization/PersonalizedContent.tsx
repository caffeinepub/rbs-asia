import { type ReactNode } from 'react';
import { usePersonalization, type Audience, type RiskFocus, type ContentDepth } from '../../personalization/PersonalizationContext';

interface PersonalizedContentProps {
  children: ReactNode;
  showFor?: {
    audience?: Audience[];
    riskFocus?: RiskFocus[];
    depth?: ContentDepth[];
  };
  hideFor?: {
    audience?: Audience[];
    riskFocus?: RiskFocus[];
    depth?: ContentDepth[];
  };
}

export default function PersonalizedContent({ children, showFor, hideFor }: PersonalizedContentProps) {
  const { audience, riskFocusAreas, contentDepth } = usePersonalization();

  if (showFor) {
    const audienceMatch = !showFor.audience || showFor.audience.includes(audience);
    const focusMatch = !showFor.riskFocus || showFor.riskFocus.some((f) => riskFocusAreas.includes(f));
    const depthMatch = !showFor.depth || showFor.depth.includes(contentDepth);

    if (!audienceMatch || !focusMatch || !depthMatch) {
      return null;
    }
  }

  if (hideFor) {
    const audienceMatch = hideFor.audience && hideFor.audience.includes(audience);
    const focusMatch = hideFor.riskFocus && hideFor.riskFocus.some((f) => riskFocusAreas.includes(f));
    const depthMatch = hideFor.depth && hideFor.depth.includes(contentDepth);

    if (audienceMatch || focusMatch || depthMatch) {
      return null;
    }
  }

  return <>{children}</>;
}

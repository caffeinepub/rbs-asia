import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export type Audience = 'investor' | 'analyst' | 'executive' | 'risk-manager';
export type RiskFocus = 'investment' | 'market' | 'credit';
export type ContentDepth = 'overview' | 'advanced';

export interface PersonalizationState {
  audience: Audience;
  riskFocusAreas: RiskFocus[];
  contentDepth: ContentDepth;
}

interface PersonalizationContextValue extends PersonalizationState {
  setAudience: (audience: Audience) => void;
  setRiskFocusAreas: (areas: RiskFocus[]) => void;
  setContentDepth: (depth: ContentDepth) => void;
  resetToDefaults: () => void;
}

const defaultState: PersonalizationState = {
  audience: 'analyst',
  riskFocusAreas: ['investment', 'market', 'credit'],
  contentDepth: 'overview',
};

const PersonalizationContext = createContext<PersonalizationContextValue | undefined>(undefined);

const STORAGE_KEY = 'rbs-asia-personalization';

export function PersonalizationProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<PersonalizationState>(() => {
    try {
      const stored = sessionStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : defaultState;
    } catch {
      return defaultState;
    }
  });

  useEffect(() => {
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage errors
    }
  }, [state]);

  const setAudience = (audience: Audience) => {
    setState((prev) => ({ ...prev, audience }));
  };

  const setRiskFocusAreas = (riskFocusAreas: RiskFocus[]) => {
    setState((prev) => ({ ...prev, riskFocusAreas }));
  };

  const setContentDepth = (contentDepth: ContentDepth) => {
    setState((prev) => ({ ...prev, contentDepth }));
  };

  const resetToDefaults = () => {
    setState(defaultState);
  };

  return (
    <PersonalizationContext.Provider
      value={{
        ...state,
        setAudience,
        setRiskFocusAreas,
        setContentDepth,
        resetToDefaults,
      }}
    >
      {children}
    </PersonalizationContext.Provider>
  );
}

export function usePersonalization() {
  const context = useContext(PersonalizationContext);
  if (!context) {
    throw new Error('usePersonalization must be used within PersonalizationProvider');
  }
  return context;
}

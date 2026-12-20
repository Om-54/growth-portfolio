import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

const STORAGE_KEY = 'growth_lab_recruiter_mode';

interface RecruiterModeContextValue {
  recruiterMode: boolean;
  setRecruiterMode: (next: boolean) => void;
  toggleRecruiterMode: () => void;
}

const RecruiterModeContext = createContext<RecruiterModeContextValue>({
  recruiterMode: false,
  setRecruiterMode: () => {},
  toggleRecruiterMode: () => {},
});

function readStoredMode(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(STORAGE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function RecruiterModeProvider({ children }: { children: ReactNode }) {
  const [recruiterMode, setRecruiterModeState] = useState<boolean>(readStoredMode);

  const setRecruiterMode = useCallback((next: boolean) => {
    setRecruiterModeState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next ? 'true' : 'false');
    } catch {
      // Ignore storage quota / privacy mode failures gracefully
    }
  }, []);

  const toggleRecruiterMode = useCallback(() => {
    setRecruiterModeState((prev) => {
      const next = !prev;
      try {
        window.localStorage.setItem(STORAGE_KEY, next ? 'true' : 'false');
      } catch {
        // Ignore storage failures gracefully
      }
      return next;
    });
  }, []);

  useEffect(() => {
    if (typeof document === 'undefined') return;
    const root = document.documentElement;
    if (recruiterMode) {
      root.setAttribute('data-recruiter-mode', 'true');
    } else {
      root.removeAttribute('data-recruiter-mode');
    }
  }, [recruiterMode]);

  const value = useMemo(
    () => ({ recruiterMode, setRecruiterMode, toggleRecruiterMode }),
    [recruiterMode, setRecruiterMode, toggleRecruiterMode],
  );

  return (
    <RecruiterModeContext.Provider value={value}>
      {children}
    </RecruiterModeContext.Provider>
  );
}

export function useRecruiterMode(): RecruiterModeContextValue {
  return useContext(RecruiterModeContext);
}

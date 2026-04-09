import React, { createContext, useContext, useState, useCallback, ReactNode, useRef } from 'react';
import { useNavigate } from 'react-router-dom';

interface CloudTransitionContextType {
  isTransitioning: boolean;
  triggerTransition: (path: string) => void;
  onFullyCovered: () => void;
  onAnimationEnd: () => void;
}

const CloudTransitionContext = createContext<CloudTransitionContextType | undefined>(undefined);

export const CloudTransitionProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isTransitioning, setIsTransitioning] = useState(false);
  const targetPathRef = useRef<string | null>(null);
  const navigate = useNavigate();

  const triggerTransition = useCallback((path: string) => {
    if (isTransitioning) return;
    targetPathRef.current = path;
    setIsTransitioning(true);
  }, [isTransitioning]);

  const onFullyCovered = useCallback(() => {
    if (targetPathRef.current) {
      navigate(targetPathRef.current);
      targetPathRef.current = null;
    }
  }, [navigate]);

  const onAnimationEnd = useCallback(() => {
    setIsTransitioning(false);
  }, []);

  return (
    <CloudTransitionContext.Provider value={{ isTransitioning, triggerTransition, onFullyCovered, onAnimationEnd }}>
      {children}
    </CloudTransitionContext.Provider>
  );
};

export const useCloudTransition = () => {
  const context = useContext(CloudTransitionContext);
  if (context === undefined) {
    throw new Error('useCloudTransition must be used within a CloudTransitionProvider');
  }
  return context;
};

'use client';

import React, { ReactNode } from 'react';
import Navigation from './Navigation';
import Footer from './Footer';
import { AuroraBackground } from './ui/aurora-background';

interface UnifiedPageLayoutProps {
  children: ReactNode;
  showNavigation?: boolean;
  showFooter?: boolean;
  withAurora?: boolean;
  containerClassName?: string;
  contentClassName?: string;
}

/**
 * UnifiedPageLayout - Consistent layout wrapper for all pages
 * Ensures uniform styling, spacing, and structure across the entire application
 */
export const UnifiedPageLayout: React.FC<UnifiedPageLayoutProps> = ({
  children,
  showNavigation = true,
  showFooter = true,
  withAurora = false,
  containerClassName = '',
  contentClassName = '',
}) => {
  const PageContent = () => (
    <div className={`page-wrapper ${containerClassName}`}>
      {showNavigation && <Navigation />}
      
      <main className={`page-content ${contentClassName}`}>
        {children}
      </main>

      {showFooter && <Footer />}
    </div>
  );

  if (withAurora) {
    return (
      <AuroraBackground>
        <PageContent />
      </AuroraBackground>
    );
  }

  return <PageContent />;
};

export default UnifiedPageLayout;

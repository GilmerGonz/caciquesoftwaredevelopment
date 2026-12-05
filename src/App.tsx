import React from 'react';
import { Landing } from './Landing';
import { PrivacyPolicyPage } from './components/PrivacyPolicyPage';
import { TermsPage } from './components/TermsPage';

export default function App() {
  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/';

  if (pathname === '/privacidad') return <PrivacyPolicyPage />;
  if (pathname === '/terminos') return <TermsPage />;

  return <Landing />;
}

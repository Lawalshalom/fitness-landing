import { lazy, Suspense } from 'react';
import HeroSection from './components/HeroSection';

const SymptomSection = lazy(() => import('./components/SymptomSection'));
const ResearchSection = lazy(() => import('./components/ResearchSection'));
const FinalHeading = lazy(() => import('./components/FinalHeading'));

export default function App() {
  return (
    <div className="w-full bg-gray-50">
      <HeroSection />
      <Suspense fallback={<div />}>
        <SymptomSection />
        <ResearchSection />
        <FinalHeading />
      </Suspense>
    </div>
  );
}

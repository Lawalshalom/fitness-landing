import HeroSection from './components/HeroSection';
import SymptomSection from './components/SymptomSection';
import ResearchSection from './components/ResearchSection';
import FinalHeading from './components/FinalHeading';

export default function App() {
  return (
    <div className="w-full bg-gray-50">
      <HeroSection />
      <SymptomSection />
      <ResearchSection />
      <FinalHeading />
    </div>
  );
}

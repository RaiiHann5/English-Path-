import Hero from '../components/Hero';
import WhyEnglishPath from '../components/WhyEnglishPath';
import Programs from '../components/Programs';
import HowItWorks from '../components/HowItWorks';
import LevelRoadmap from '../components/LevelRoadmap';
import LearningExperience from '../components/LearningExperience';
import Statistics from '../components/Statistics';
import CtaSection from '../components/CtaSection';

export default function Home() {
  return (
    <main>
      <Hero />
      <WhyEnglishPath />
      <Programs />
      <HowItWorks />
      <LevelRoadmap />
      <LearningExperience />
      <Statistics />
      <CtaSection />
    </main>
  );
}

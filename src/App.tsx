import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { CompaniesAndProblems } from './components/CompaniesAndProblems';
import { SolutionSandbox } from './components/SolutionSandbox';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FeaturesSection } from './components/FeaturesSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { ObjectionsAndFaq } from './components/ObjectionsAndFaq';
import { FinalCtaAndFooter } from './components/FinalCtaAndFooter';
import {
  InfoModal,
  SignupModal,
  VideoModal,
} from './components/InteractiveModals';

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('features');
  const [signupOpen, setSignupOpen] = useState(false);
  const [signupPlan, setSignupPlan] = useState<'free' | 'pro'>('free');
  const [videoOpen, setVideoOpen] = useState(false);
  const [infoKey, setInfoKey] = useState<
    'privacy' | 'terms' | 'research' | 'contact' | null
  >(null);

  useEffect(() => {
    const ids = ['features', 'how-it-works', 'reviews', 'faq'];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleOpenSignup = (plan: 'free' | 'pro' = 'free') => {
    setSignupPlan(plan);
    setSignupOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#141413]">
      <Navbar
        activeSection={activeSection}
        onOpenSignup={handleOpenSignup}
      />

      <main>
        {/* 1. Hero Section (Above the fold) */}
        <HeroSection
          onOpenSignup={handleOpenSignup}
          onOpenVideo={() => setVideoOpen(true)}
        />

        {/* 2. Companies Strip + 3. Problem / Agitation Section */}
        <CompaniesAndProblems />

        {/* 4. Solution Section (with interactive Live Workspace Sandbox) */}
        <SolutionSandbox onOpenSignup={handleOpenSignup} />

        {/* 5. Testimonials Section (filterable carousel + metrics) */}
        <TestimonialsSection />

        {/* 6. Features / Benefits Section (live timer, search, device sync) */}
        <FeaturesSection />

        {/* 7. How It Works (3 effortless steps) */}
        <HowItWorksSection onOpenSignup={handleOpenSignup} />

        {/* 8. Objection Handling + Pricing + FAQ */}
        <ObjectionsAndFaq onOpenSignup={handleOpenSignup} />

        {/* 9. Final CTA Banner + 10. Footer / Summary */}
        <FinalCtaAndFooter
          onOpenInfo={setInfoKey}
          onOpenVideo={() => setVideoOpen(true)}
        />
      </main>

      <SignupModal
        open={signupOpen}
        defaultPlan={signupPlan}
        onClose={() => setSignupOpen(false)}
      />

      <VideoModal
        open={videoOpen}
        onClose={() => setVideoOpen(false)}
        onOpenSignup={handleOpenSignup}
      />

      <InfoModal
        activeKey={infoKey}
        onClose={() => setInfoKey(null)}
      />
    </div>
  );
}

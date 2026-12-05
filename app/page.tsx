import type { Metadata } from 'next';
import { SITE_NAME } from "@/lib/site";
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import ServicesMarquee from '../components/ServicesMarquee';
import ServicesMarqueeReverse from '../components/ServicesMarqueeReverse';
import PortfolioSection from '../components/PortfolioSection';
import ExperienceSection from '../components/ExperienceSection';
import ServicesSection from '../components/ServicesSection';
import AboutSection from '../components/AboutSection';
import BlogMarqueeSection from "../components/BlogMarqueeSection";
import TestimonialsSection from '../components/TestimonialsSection';
import FloatingSocials from '../components/FloatingSocials'; 
import Contact from '../components/Contact'; 

export const metadata: Metadata = {
  // الـ template مش بيتطبق على صفحة في نفس segment الـ root layout، فالعنوان هنا كامل
  title: { absolute: `شركة تصميم مواقع وتحسين محركات البحث SEO | ${SITE_NAME}` },
  description: 'احصل على تصميم مواقع احترافية وتطبيقات Next.js سريعة ومتاجر إلكترونية متكاملة مع خدمات تحسين محركات البحث SEO لضمان تصدر موقعك قمة نتائج جوجل.',
  keywords: ['تصميم مواقع', 'تحسين محركات البحث', 'SEO', 'Next.js', 'تطوير واجهات', 'عمرو سالم'],
  authors: [{ name: 'Amr Salem' }],
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: 'شركة تصميم مواقع وتحسين محركات البحث SEO | Amr Salem Studio',
    description: 'نحول رؤيتك الرقمية إلى واقع ملموس بتصميم استثنائي وأداء فائق السرعة يضمن ظهورك في قمة محركات البحث.',
    url: '/',
    siteName: SITE_NAME,
    locale: 'ar_SA',
    type: 'website',
  },
};

export default function HomePage() {
  return (
    <main className="min-h-screen relative pt-24 overflow-x-hidden">
      
      <FloatingSocials />

      <Header />
      
      <HeroSection />
      
      <div className="w-full">
        <ServicesMarquee />
        <ServicesMarqueeReverse />
      </div>

      <PortfolioSection />

      <ExperienceSection />
      <ServicesSection />
      <AboutSection /> 
      <BlogMarqueeSection />
      <TestimonialsSection />
      <Contact />
      
    </main>
  );
}
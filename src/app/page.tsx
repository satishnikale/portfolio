import { About } from '@/components/sections/About';
import { Background } from '@/components/sections/Background';
import { Contact } from '@/components/sections/Contact';
import { Experience } from '@/components/sections/Experience';
import { Hero } from '@/components/sections/Hero';
import { Projects } from '@/components/sections/Projects';
import { Skills } from '@/components/sections/Skills';
import { SystemsWorkbench } from '@/components/sections/SystemsWorkbench';
import { getResumeLinks } from '@/lib/resume';
import { homeJsonLd, serializeJsonLd } from '@/lib/structured-data';

export default function HomePage() {
  const resume = getResumeLinks();

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(homeJsonLd()) }} />
      <Hero resume={resume} />
      <Projects />
      <SystemsWorkbench />
      <Experience />
      <About />
      <Skills />
      <Background />
      <Contact resume={resume} />
    </>
  );
}

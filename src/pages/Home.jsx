import Hero from '../components/home/Hero.jsx';
import Education from '../components/home/Education.jsx';
import Experience from '../components/home/Experience.jsx';
import Projects from '../components/home/Projects.jsx';
import Leadership from '../components/home/Leadership.jsx';
import Skills from '../components/home/Skills.jsx';
import Certs from '../components/home/Certs.jsx';
import Contact from '../components/home/Contact.jsx';
import ResumeRocket from '../components/home/ResumeRocket.jsx';

export default function Home() {
  return (
    <>
      <Hero />
      <Education />
      <Experience />
      <Projects />
      <Leadership />
      <Skills />
      <Certs />
      <Contact />
      <ResumeRocket />
    </>
  );
}

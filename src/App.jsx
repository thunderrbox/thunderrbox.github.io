import BackgroundGlows from './components/BackgroundGlows/BackgroundGlows.jsx';
import CustomCursor from './components/CustomCursor/CustomCursor.jsx';
import Navbar from './components/Navbar/Navbar.jsx';
import SocialSidebar from './components/SocialSidebar/SocialSidebar.jsx';
import MarqueeStats from './components/MarqueeStats/MarqueeStats.jsx';
import GridDivider from './components/GridDivider/GridDivider.jsx';
import Hero from './sections/Hero/Hero.jsx';
import About from './sections/About/About.jsx';
import Projects from './sections/Projects/Projects.jsx';
import Skills from './sections/Skills/Skills.jsx';
import Blogs from './sections/Blogs/Blogs.jsx';
import Experience from './sections/Experience/Experience.jsx';
import Education from './sections/Education/Education.jsx';
import Achievements from './sections/Achievements/Achievements.jsx';
import TerminalSection from './sections/TerminalSection/TerminalSection.jsx';
import Resume from './sections/Resume/Resume.jsx';
import Contact from './sections/Contact/Contact.jsx';
import Footer from './sections/Footer/Footer.jsx';

function App() {
  return (
    <>
      <BackgroundGlows />
      
      <CustomCursor />
      
      <Navbar />
      <SocialSidebar />
      
      <main>
        <Hero />
        <MarqueeStats />
        <GridDivider />
        <About />
        <GridDivider />
        <Projects />
        <GridDivider />
        <Skills />
        <GridDivider />
        <Blogs />
        <GridDivider />
        <Experience />
        <GridDivider />
        <Education />
        <GridDivider />
        <Achievements />
        <GridDivider />
        <TerminalSection />
        <GridDivider />
        <Resume />
        <GridDivider />
        <Contact />
      </main>
      
      <Footer />
    </>
  );
}

export default App;

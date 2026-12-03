import { LanguageProvider } from './Language';
import { BrowserRouter, Route, useLocation } from 'react-router-dom';
import Hero from './Hero';
import FeaturedWorks from './FeaturedWorks';
import MyOffers from './MyOffers';
import Footer from './Footer';
import Digipay from './Digipay';
import Khan from './Khan';
import Dataschool from './Dataschool';
import Letsread from './Letsread';
import Cursor from './Cursor';
import PageCurtains from './PageCurtains';
import { useLayoutEffect, useRef } from 'react';
import useScrollReveal from './useScrollReveal';

function Home() {
  const revealRootRef = useRef(null);
  useScrollReveal(revealRootRef);
  const location = useLocation();

  useLayoutEffect(() => {
    const section = location.state?.scrollTo;
    if (section) {
      revealRootRef.current.querySelector(section)?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [location.key, location.state]);

  return (
    <main ref={revealRootRef}>
      <Cursor />
      <Hero />
      <FeaturedWorks />
      <MyOffers />
      <Footer />
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <PageCurtains>
          <Route path="/" element={<Home />} />
          <Route path="/digipay" element={<Digipay />} />
          <Route path="/khan" element={<Khan />} />
          <Route path="/dataschool" element={<Dataschool />} />
          <Route path="/letsread" element={<Letsread />} />
        </PageCurtains>
      </LanguageProvider>
    </BrowserRouter>
  );
}
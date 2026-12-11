import Nav from '@/components/sections/Nav';
import Opening from '@/components/sections/Opening';
import Route from '@/components/sections/Route';
import Journeys from '@/components/sections/Journeys';
import Hosts from '@/components/sections/Hosts';
import Day from '@/components/sections/Day';
import Departures from '@/components/sections/Departures';
import Included from '@/components/sections/Included';
import Faq from '@/components/sections/Faq';
import Private from '@/components/sections/Private';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';
import Motion from '@/components/Motion';

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Opening />
        <Route />
        <Journeys />
        <Hosts />
        <Day />
        <Departures />
        <Included />
        <Faq />
        <Private />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}

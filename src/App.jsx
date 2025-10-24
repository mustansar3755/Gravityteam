// import {Hero, Navbar} from './components'

import { Navbar, Hero,Team,Crypto,Partner,Testimonial,Joining,Contact,Footer } from "./components";

const App = () => {
  return (
    <div className=" bg-primary w-full overflow-hidden text-headingText">
      <Navbar />
      {/* Hero Section */}

      <section className="hero">
        <Hero />
      </section>

      {/* Remaining */}
      <div className="">
        <Team />
        <Crypto /> 
        <Partner />
        <Testimonial />
        <Joining />
        <Contact />
        <Footer />
      </div>
      
    </div>
  );
};

export default App;

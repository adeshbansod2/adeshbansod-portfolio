import HeroLeft from './HeroLeft';
import HeroCard from './HeroCard';

const Hero = ({ theme }) => {
  return (
    <section
      id="home"
      className="min-h-screen flex items-center px-6 py-32 lg:px-12 pt-28"
    >
      <div className="max-w-6xl mx-auto w-full grid lg:grid-cols-2 gap-12 items-center">
        <HeroLeft theme={theme} />
        <HeroCard theme={theme} />
      </div>
    </section>
  );
};

export default Hero;

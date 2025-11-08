import styles from "../assets/styles";
import Button from "./Button";

const Hero = () => {
  return (
    <section className="w-full overflow-hidden min-h-[500px] flex flex-col justify-center items-center mt-20 px-4 md:px-10 text-headingText">
      {/* Headings */}
      <div className="text-center">
        <h2
          className={`${styles.heading2} text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase`}
        >
          Balancing
        </h2>
        <h2
          className={`${styles.heading2} text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold uppercase`}
        >
          Crypto Markets
        </h2>
      </div>

      {/* Paragraph + Button */}
      <div className="flex flex-col items-center gap-5 mt-6 max-w-[600px] text-center">
        <p
          className={`${styles.paragraph} text-base sm:text-lg text-gray-400 leading-relaxed px-2`}
        >
          Our fully automated proprietary quantitative trading software provides
          24/7 liquidity to 170+ crypto assets across 25+ centralized spot and
          derivative crypto exchanges.
        </p>

        <Button title="Get Started" />
      </div>
    </section>
  );
};

export default Hero;

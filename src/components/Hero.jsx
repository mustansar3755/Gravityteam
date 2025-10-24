import React from "react";
import styles from "../assets/styles";
import Button from "./Button";

const Hero = () => {
  return (
    <div className=" w-full overflow-hidden h-[500px] mt-16">
      <h2 className={` ${styles.heading2} text-center uppercase mt-6`}>
        Balancing
      </h2>
      <h2 className={` ${styles.heading2} text-center uppercase`}>
        Crypto Markets
      </h2>
      <div className=" flex flex-col items-center gap-4 mt-4">
        <p className={` ${styles.paragraph} text-center max-w-[527px]`}>
          Our fully automated proprietary quantitative trading software provides
          24/7 liquidity to 170+ crypto assets across 25+ centralized spot and
          derivative crypto exchanges.
        </p>
        <Button title="Get Started" />
      </div>
    </div>
  );
};

export default Hero;

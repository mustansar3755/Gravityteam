import React from "react";
import styles from "../assets/styles";
import { FaArrowRightLong } from "react-icons/fa6";
import "./Crypto.css";
import assets from "../assets/assets";
const Crypto = () => {
  return (
    <div className=" pt-20 relative">
      <div className="bgimg">
        <img
          className=" absolute -right-96 -top-52"
          src={assets.BlogImg}
          alt=""
        />
      </div>
      <div className="flex flex-col gap-4 items-center">
        <h2 className={` ${styles.heading2} text-center uppercase mt-6`}>
          Crypto Market Making
        </h2>
        <p
          className={` ${styles.paragraph} text-center uppercase mt-2 text-dimText w-[610px]`}
        >
          We are a global crypto liquidity provider and algorithmic market
          maker. We trade digital assets listed on Centralized Exchanges in over
          15 countries worldwide.
        </p>
      </div>
      <div className=" flex px-40 pt-20 gap-40">
        <div className=" w-[430px]">
          <h3 className=" text-5xl font-normal">
            Market Making for Crypto Projects
          </h3>
          <h4 className=" text-2xl font-bold mt-4 mb-4">
            Accelerate your token’s journey by boosting its liquidity
          </h4>
          <p
            className={` ${styles.paragraph} mt-2 text-dimText w-[395px] mb-4`}
          >
            We invest in building long-term, sustainable relationships and
            support our projects in their growth journey with our services,
            industry expertise and network.
          </p>
          <span className=" learnMore ">
            Learn More
            <FaArrowRightLong />
          </span>
        </div>

        <div className="right">
          <img src={assets.CryptoImg} alt="" />
        </div>
      </div>
      {/* Section Two */}
      <section className=" pt-40 px-40 flex gap-40">
        <div className="left relative">
          <img className=" absolute z-0" src={assets.BgShadow} alt="" />
          <img className=" w-[514px] h-[522px] z-50 relative" src={assets.Exchange} alt="" />
          <img className=" absolute top-64 left-0 z-0 w-[450px] h-[200px]" src={assets.Grid} alt="" />
        </div>
        <div className="right">
          <div className=" w-[430px]">
            <h3 className=" text-5xl font-normal">
              Market Making for Crypto Projects
            </h3>
            <h4 className=" text-2xl font-bold mt-4 mb-4">
              Accelerate your token’s journey by boosting its liquidity
            </h4>
            <p
              className={` ${styles.paragraph} mt-2 text-dimText w-[395px] mb-4`}
            >
              We invest in building long-term, sustainable relationships and
              support our projects in their growth journey with our services,
              industry expertise and network.
            </p>
            <span className=" learnMore ">
              Learn More
              <FaArrowRightLong />
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Crypto;

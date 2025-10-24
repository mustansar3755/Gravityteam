import React from "react";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import assets from "../assets/assets";

const Testimonial = () => {
  return (
    <div className=" flex flex-col justify-center items-center mt-20 pt-40">
      <h2 className=" text-5xl font-bold">We are in a good company</h2>
      <p className=" text-center text-xl text-dimText w-[600px] mt-4">
        Our partnerships have delivered great value to our projects and we’re
        happy to share some of their feedback below
      </p>
      <div className="flex gap-4 mt-10">
        <div className=" w-16 h-16 rounded-full bg-primary border border-[#36383a] flex items-center justify-center cursor-pointer">
          <FaArrowLeftLong />
        </div>

        <div className=" w-16 h-16 rounded-full bg-primary border border-[#36383a] flex items-center justify-center cursor-pointer">
          <FaArrowRightLong />
        </div>
      </div>
      <p className=" text-center text-2xl text-[#99999A] w-[600px] mt-4">
        Since 2019, Gravity team has been an astounding market maker for Bitkub.
        They have proven themselves to be one of the most consistent, committed
        and driven market makers on our exchange. Gravity Team has contributed
        high-quality volume and has proven to be very reliable and trustworthy
        partner. We strongly advocate Gravity Team as they have been an
        indispensable part of our market-making team.
      </p>
      <p className=" text-center text-xl font-bold mt-6 ">
        Atthakrit Chimplapibul
      </p>
      <div className="flex gap-6 mt-6 items-center justify-center">
        <p className=" text-sm">
          Co-founder & CEO of Bitkub
        </p>
        <img src={assets.BitHubLogo} className=" w-32  h-6 " alt="" />
      </div>
    </div>
  );
};

export default Testimonial;

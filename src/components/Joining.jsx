import React from "react";
import assets from "../assets/assets";
import { FaArrowRightLong } from "react-icons/fa6";

const Joining = () => {
  return (
    <div className="relative py-40 overflow-hidden">
      {/* Backgrounds */}
      <img
        className="absolute z-0 top-16 -left-10  opacity-80"
        src={assets.BlueShadow2}
        alt="Blue Shadow"
      />
      <img
        className="absolute z-0 top-0 left-60  opacity-80"
        src={assets.OrangeBgShadow}
        alt="Orange Shadow"
      />

      {/* Content */}
      <div className="flex justify-between items-center">
        <div className="relative z-10 pl-40">
          <h2 className="text-5xl font-bold leading-[1.3]">
            Join <br />
            <span>Gravity Team</span>
          </h2>
        </div>
        <div className="right px-40">
          <p className=" w-[500px] text-xl text-[#99999A]">
            Join our community of innovators, problem solvers and owners who
            apply scientific discovery techniques to make crypto markets a
            better place for everyone.
          </p>
          <p className=" w-[500px] text-xl mt-4 text-[#99999A] mb-10 ">
            As we emphasize it in our name – Gravity Team, we are a team. A team
            of bright, talented people, each masters of their specialty, curious
            about the world and eager to solve the new exciting cryptocurrency
            market problems, build cool stuff and have fun whilst doing so!
          </p>
          <span className=" mt-6 flex items-center gap-6 cursor-pointer">
          Learn more about working with us
          <FaArrowRightLong/>
        </span>
        </div>
        
      </div>
      {/* <div className="h-screen"></div> */}
    </div>
  );
};

export default Joining;

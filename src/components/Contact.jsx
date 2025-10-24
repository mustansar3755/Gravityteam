import React from "react";
import Button from "./Button";
import assets from "../assets/assets";

const Contact = () => {
  return (
    <div className=" flex flex-col gap-5 items-center justify-center relative">
      {/* BG Images */}
      <div className="">
        <img className=" absolute left-0" src={assets.BlueShadow2} alt="" />
        <img
          className=" absolute top-40 right-20"
          src={assets.OrangeBgShadow}
          alt=""
        />
        <img
          className=" absolute -top-10 right-[40%]"
          src={assets.OrangeBgShadow}
          alt=""
        />
        <img className=" absolute -top-32 right-0" src={assets.PinkShadow} alt="" />
      </div>
      <h2 className=" text-5xl font-semibold">Contact Us</h2>
      <p className=" text-lg w-[630px] text-center">
        We are always open to discuss new value-adding partnerships. Do reach
        out if you are an exchange or a project looking for liquidity; an
        algorithmic trader or a software developer looking to improve the
        markets with us or just have a great idea you can’t wait to share with
        us!
      </p>
      <Button title="Get In Touch" />
    </div>
  );
};

export default Contact;

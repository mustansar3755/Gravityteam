import React from "react";
import assets from "../assets/assets";
import { partners, partners2 } from "../assets/data";

const Partner = () => {
  return (
    <section className=" flex justify-between">
      <div className="left relative px-20 z-50">
        <img
          className=" absolute z-0 -top-40 -left-3/12"
          src={assets.BlueShadow}
          alt=""
        />
        <img className=" absolute z-20 top-0" src={assets.Shape1} alt="" />
        <img
          className=" absolute z-20 top-28 left-44"
          src={assets.Shape2}
          alt=""
        />
        <img
          className=" absolute z-20 top-36 left-2"
          src={assets.Shape3}
          alt=""
        />

        <div className="text">
          <h2 className=" text-6xl font-medium top-72 left-40 relative">
            Our Partner <br />& Friends
          </h2>
        </div>
      </div>
      <div className="wrapper flex">
        <div className=" w-48 h-48 m-4">
          {partners.map((items, index) => (
            <div
              key={index}
              className={`bg-gradient-2 px-4 py-2 border border-[#36383a] m-2 rounded-md relative -top-20
                 flex flex-col items-center gap-2 text-lg  uppercase ${
                   index === 0 ? "opacity-5" : "opacity-100"
                 }`}
            >
              <img className=" w-16 h-16" src={items.img} alt="" />
              {items.title}
            </div>
          ))}
        </div>
        <div className=" w-190px pr-40">
          {partners2.map((items, index) => (
            <div
              key={index}
              className={`bg-gradient-2 px-6 py-4 border border-[#36383a] relative top-40 m-2 text-center ${
                index === 2 ? "opacity-5" : "opacity-100"
              } mt-2 rounded-md uppercase text-lg flex flex-col items-center`}
            >
              <img className=" w-16 h-16" src={items.img} alt="" />
              {items.title}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Partner;

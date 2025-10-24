import React from "react";
import styles from "../assets/styles";
import { aboutFeactures, aboutFeactures2 } from "../assets/data";

const Team = () => {
  return (
    <div>
      <div className="flex flex-col gap-4 items-center">
        <h2 className={` ${styles.heading2} text-center uppercase mt-6`}>
          About Gravity Team
        </h2>
        <p
          className={` ${styles.paragraph} text-center uppercase mt-2 text-dimText w-[610px]`}
        >
          At Gravity Team, we are on the mission to balance the supply and
          demand across crypto markets worldwide. We are a crypto native market
          maker founded by traders, developers, and innovators who are strong
          believers and supporters of the future of decentralization and digital
          assets.
        </p>
      </div>
      {/* Upper Layer */}
      <div className=" flex justify-center items-center mt-10">
        {aboutFeactures.map((text, index) => (
          <div
            key={index}
            className={`${index == 1 ? "bg-gradient-3" : "bg-transparent"} ${
              index === 0 ? "border-l-0" : "border-l-2"
            }  border-b-2 gradient-border`}
          >
            <div className="  w-[265px] h-[150px] p-4 m-2">
              <h2 className=" text-3xl font-bold text-center">{text.title}</h2>
              <p className=" text-lg mt-2 text-dimText text-center">
                {text.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
      {/* Lower Layer */}
       <div className=" flex justify-center items-center">
        {aboutFeactures2.map((text, index) => (
          <div
            key={index}
            className={` gradient-border ${
              index === 0 ? "border-l-0" : "border-l-2"
            }` }
          >
            <div className="  w-[265px] h-[150px] p-4 m-2">
              <h2 className=" text-3xl font-bold text-center">{text.title}</h2>
              <p className=" text-lg mt-2 text-dimText text-center">
                {text.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;

import assets from "../assets/assets";
import { links } from "../assets/data";
import { FaChevronDown } from "react-icons/fa";

const Navbar = () => {
  return (
    <div className=" flex justify-between items-center px-16 w-full h-[90px]">
      {/* img */}
      <img src={assets.Logo} className=" w-[180px] h-[42px]" alt="" />
      {/* link */}
      <ul className=" flex gap-6 text-xl uppercase">
        {links.map((link, index) => (
          <li key={index}>
            <a href={link.path} className=" flex items-center gap-1">
              {link.title}
              {link.id === 2 && (
                <FaChevronDown className=" w-4 text-headingText" />
              )}
            </a>
          </li>
        ))}
      </ul>
      {/* Get In Touch */}
      <div className=" flex items-center gap-4">
        <div className=" w-6 h-6 rounded-full bg-gradient-3"> </div>
        <h2 className=" text-2xl">Get In Touch</h2>
      </div>
    </div>
  );
};

export default Navbar;

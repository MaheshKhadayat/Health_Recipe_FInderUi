import React from "react";

const Card = ({ img, title, desc }) => {
  return (
    <div className='h-40 w-70'>
      <img
        className="border border-gray-300 h-10 w-10"
        src={img}
        alt="logo"
      />
      <h1 className="text-xl mt-4 font-semibold text-[#173a34]">{title}</h1>
      <p className="text-gray-500">
        {desc}
      </p>
    </div>
  );
};

export default Card;

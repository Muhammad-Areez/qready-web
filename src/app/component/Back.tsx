import React from "react";
import Image from "next/image";
import images from "../../../public/assets/images";

const Back = ({title}) => {
  const goBack = () => {
    window.history.back();
  };
  return (
    <div className="back">
      <button onClick={goBack} className="backBtn hover:opacity-80">
        <Image src={images.previous} alt="Go Back" />
      </button>
      <h4>{title}</h4>
    </div>
  );
};

export default Back;

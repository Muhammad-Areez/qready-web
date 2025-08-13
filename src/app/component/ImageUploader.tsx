import React, { useState, useRef } from "react";
import Image from "next/image";
import images from "../../../public/assets/images";

const ImageUploader = ({ defaultImage, onUpload }) => {
  const [selectedImage, setSelectedImage] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="profile-container">
      <div className="profile-img-main">
        <div style={{ position: "relative" }} className="profileUploaded">
          <Image
            src={selectedImage || defaultImage}
            alt="Profile"
            layout="fill"
            objectFit="cover" 
            // or "contain" based on your need
          />
        </div>
        <button
          className="imageUpload"
          onClick={() => fileInputRef.current.click()}
        >
          <Image
            src={images.cameraIcon}
            alt="Upload Icon"
            width={24}
            height={24}
          />
        </button>
        <input
          type="file"
          accept="image/"
          ref={fileInputRef}
          style={{ display: "none" }}
          onChange={handleImageChange}
        />
      </div>
    </div>
  );
};

export default ImageUploader;

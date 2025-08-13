"use client";
import React, { useState } from "react";
import { Button } from "react-bootstrap";
import Image from "next/image";
import images from "../../../../public/assets/images";
import { useRouter } from "next/navigation";

const GetStarted = () => {
  const router = useRouter();
  const nextPage = () => {
    router.push("/auth/login");
  };
  return (
    <>
      <div className="getStarted">
        <Image src={images.mainLogo} alt="" />
        <h2 className="loginHeading">
          Your Efficiency Partner with Smart Solution
        </h2>
        <p className="authTitle">
          Bespoke Management Solutions, Redefining Hospitality and Healthcare
          Standard
        </p>
        <Button className="cta mt-2" onClick={nextPage}>
          Get Started
        </Button>
      </div>
    </>
  );
};

export default GetStarted;

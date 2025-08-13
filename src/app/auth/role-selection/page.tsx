"use client";
import React, { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import Image from "next/image";
import images from "../../../../public/assets/images";
import { useRouter } from "next/navigation";
import { useSelector } from "react-redux";

const GetStarted = () => {
  const router = useRouter();
  const {token, isLogin} = useSelector((state:any)=>state.user)
  const { selectedRole } = useSelector((state: any) => state.role);
  useEffect(()=>{
    console.log(token, isLogin)
    if(token && isLogin){
      if (selectedRole === 0) {
        router.replace("/property-management/dashboard");
      } else if (selectedRole === 1) {
        router.replace("/front-desk/dashboard");
      } else if (selectedRole === 2) {
        router.replace("/house-keeping/dashboard");
      } else {
        router.replace("/engineering/dashboard");
      }
    }
  },[])
  const nextPage = () => {
    router.push("/auth/login");
  };
  return (
    <>
      <div className="getStarted roleSelect">
        <Image src={images.mainLogo} alt="" />
         <Button className="cta mt-2" onClick={nextPage}>
          Property Management
        </Button>
        <Button className="cta mt-2" onClick={nextPage}>
          Front Desk
        </Button>
        <Button className="cta mt-2" onClick={nextPage}>
          Housekeeping
        </Button>
        <Button className="cta mt-2" onClick={nextPage}>
          Engineering
        </Button>
      </div>
    </>
  );
};

export default GetStarted;

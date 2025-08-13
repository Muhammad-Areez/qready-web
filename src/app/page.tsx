"use client";
import React, { useEffect, useState } from "react";
import { Button } from "react-bootstrap";
import Image from "next/image";
import images from "../../public/assets/images";
import { useRouter } from "next/navigation";
import { useDispatch, useSelector } from "react-redux";
import { setRole } from "../../redux/slices/roleSlice";

const GetStarted = () => {
  const router = useRouter();
  const dispatch = useDispatch()
  const {token, isLogin} = useSelector((state:any)=>state.user)
  const { selectedRole } = useSelector((state: any) => state.role);
  const nextPage = () => {
    router.push("/auth/login");
  };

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

  const handleRole = (role: any) => {
    dispatch(setRole(role))
    router.push('/auth/login')
  }
  return (
    <>
      <div className="getStarted roleSelect">
        <Image src={images.mainLogo} alt="" />
        {/* <h2 className="loginHeading">
          Your Efficiency Partner with Smart Solution
        </h2>
        <p className="authTitle">
          Bespoke Management Solutions, Redefining Hospitality and Healthcare
          Standard
        </p> */}
        <Button className="cta mt-2" onClick={()=>handleRole(0)}>
          Property Management
        </Button>
        <Button className="cta mt-2" onClick={()=>handleRole(1)}>
          Front Desk
        </Button>
        <Button className="cta mt-2" onClick={()=>handleRole(2)}>
          Housekeeping
        </Button>
        <Button className="cta mt-2" onClick={()=>handleRole(3)}>
          Engineering
        </Button>
      </div>
    </>
  );
};

export default GetStarted;


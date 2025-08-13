"use client";
import React, { useState, useEffect } from "react";
import AuthLayout from "../../component/AuthLayout";
import { Form } from "react-bootstrap";
import Image from "next/image";
import images from "../../../../public/assets/images";
import { useRouter } from "next/navigation";

const PasswordSuccessful = () => {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/");
    }, 3000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <>
      <AuthLayout>
        <Form>
          <div className="password_update">
            <Image src={images.updated} alt="Go Back" />
            <h2 className="loginHeading mb-2">Password Updated!</h2>
            <p className="desc">Your password has been updated successfully!</p>
          </div>
        </Form>
      </AuthLayout>
    </>
  );
};

export default PasswordSuccessful;

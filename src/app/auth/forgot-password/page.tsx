"use client";
import React, { useState } from "react";
import AuthLayout from "../../component/AuthLayout";
import { Button, Form } from "react-bootstrap";
import Link from "next/link";
import Image from "next/image";
import images from "../../../../public/assets/images";
import { useRouter } from "next/navigation";
import InputField from "@/app/component/InputField";
import { useDispatch, useSelector } from "react-redux";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import { set } from "date-fns";

const goBack = () => {
  window.history.back();
};
const ForgotPassword = () => {
  const [email, setEmail] = useState();
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const nextPage = () => {
    router.push(`/auth/verification?email=${encodeURIComponent(email)}`);
  };

  const validateEmail = (email: string): boolean => {
    return /\S+@\S+\.\S+/.test(email);
  };
  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) {
      toast.error("Email is required");
      return;
    }

    if (!validateEmail(email)) {
      toast.error("Please enter a valid email address");
      return;
    }

    setIsLoading(true);
    const body = {
      email: email,
    };
    const { response, error } = await apiHelper(
      "POST",
      "auth/forgot-password",
      {},
      body
    );
    if (response) {
      setIsLoading(false);
      console.log(response);
      toast.success(response?.data?.message);
      nextPage();
    } else {
      setIsLoading(false);
      console.log(error);
      const errorMessage =
        error?.response?.data?.message || "User not Found";
      toast.error(errorMessage);
    }
  };

  return (
    <>
      <AuthLayout>
        <Form>
          <button onClick={goBack} className="backBtn hover:opacity-80">
            <Image src={images.previous} alt="Go Back" />
          </button>
          <h2 className="loginHeading mb-2">Forgot Password?</h2>
          <p className="authTitle mb-2">
            Enter your email to reset your password and swiftly resume your
            experience.
          </p>
          <InputField
            label="Email"
            type="email"
            placeholder="info.abcautocare.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Button className="cta mt-2" onClick={onSubmit} disabled={isLoading}>
            {isLoading ? "Loading..." : "Send"}
          </Button>
        </Form>
      </AuthLayout>
    </>
  );
};

export default ForgotPassword;

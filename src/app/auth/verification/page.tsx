"use client";
import React, { useEffect, useState } from "react";
import AuthLayout from "../../component/AuthLayout";
import { Button, Form } from "react-bootstrap";
import Link from "next/link";
import Image from "next/image";
import images from "../../../../public/assets/images";
import { useRouter } from "next/navigation";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import { useSearchParams } from "next/navigation";

const goBack = (e) => {
  e.preventDefault();
  window.history.back();
};

const Verification = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [resendTimer, setResendTimer] = useState(0);
  const router = useRouter();
  const searchParams = useSearchParams();
  const emailFromQuery = searchParams.get("email");
  const fullNameFromQuery = searchParams.get("fullName");
  const idFromQuery = searchParams.get("id");
  const [email, setEmail] = useState(emailFromQuery || "");
  const [fullName, setfullName] = useState(fullNameFromQuery || "");
  const [id, setId] =  useState(idFromQuery || "");
  console.log("sdfsdfs,f",id, fullName)

  useEffect(() => {
    if (resendTimer > 0) {
      const interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [resendTimer]);

  const handleOtpChange = (e, index) => {
    const value = e.target.value;
    if (/^[0-9]?$/.test(value)) {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      if (value && index < 5) {
        document.getElementById(`otp-input-${index + 1}`)?.focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      document.getElementById(`otp-input-${index - 1}`)?.focus();
    }
  };

  const handleOtpPaste = (e) => {
    const pasted = e.clipboardData.getData("text").trim();
    if (/^\d{6}$/.test(pasted)) {
      const newOtp = pasted.split("");
      setOtp(newOtp);
      document.getElementById("otp-input-5")?.focus();
    }
  };

  const onSubmit = async () => {
    setIsLoading(true);
    const body = {
      email: email,
      otp: otp.join(""),
    };

    const { response, error } = await apiHelper(
      "POST",
      "auth/verify-otp",
      {},
      body
    );
    setIsLoading(false);

    if (response) {
      toast.success(response?.data?.message || "OTP Verified!");
      router.push(`/auth/update-password?id=${response.data.data.userId}&email=${email}&fullName=${fullName}`);
      console.log(response.data.data)
    } else {
      toast.error(error?.data?.message || "Invalid OTP.");
    }
  };

  const resendOtp = async () => {
    if (resendTimer > 0) return;

    const resendBody = {
      email,
    };

    const { response, error } = await apiHelper(
      "POST",
      "auth/resend-otp",
      {},
      resendBody
    );

    if (response) {
      toast.success(response?.data?.message || "OTP resent successfully.");
      setResendTimer(45);
    } else {
      toast.error(error?.data?.message || "Failed to resend OTP.");
    }
  };

  return (
    <AuthLayout>
      <Form>
        <button onClick={goBack} className="backBtn hover:opacity-80">
          <Image src={images.previous} alt="Go Back" />
        </button>
        <h2 className="loginHeading mb-2">Verification</h2>
        <p className="authTitle">
          Please enter the code that we sent to your email <b>{email}</b>, to
          reset your password.
        </p>

        <div className="otp-input-container">
          {otp.map((digit, index) => (
            <input
              key={index}
              id={`otp-input-${index}`}
              type="text"
              className="otp-input"
              maxLength={1}
              value={digit}
              onChange={(e) => handleOtpChange(e, index)}
              onKeyDown={(e) => handleKeyDown(e, index)}
              onPaste={handleOtpPaste}
              inputMode="numeric"
              pattern="[0-9]"
            />
          ))}
        </div>

        <Button className="cta mt-2" onClick={onSubmit} disabled={isLoading}>
          {isLoading ? "Verifying..." : "Next"}
        </Button>

        <p className="text-start my-2">
          Didn't receive the code?
          <button
            type="button"
            className="links border-0 bg-transparent"
            onClick={resendOtp}
            disabled={resendTimer > 0}
          >
            {resendTimer > 0 ? `Resend in ${resendTimer}s` : "Resend now"}
          </button>
        </p>
      </Form>
    </AuthLayout>
  );
};

export default Verification;

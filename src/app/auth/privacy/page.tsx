"use client";
import React, { useState, useEffect } from "react";
import AuthLayout from "../../component/AuthLayout";
import { Button, Form } from "react-bootstrap";
import Link from "next/link";
import Image from "next/image";
import images from "../../../../public/assets/images";
import InputField from "@/app/component/InputField";
import { useRouter } from "next/navigation";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";

const goBack = () => {
  window.history.back();
};

const UpdatePassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [userId, setUserId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  return (
    <AuthLayout>
      <div className="termsPage">
        <h2 className="loginHeading mb-2 text-center">Privacy Policy</h2>
        <div className="termsContent">
          <p className="para">No Content Available</p>
        
        </div>
      </div>
    </AuthLayout>
  );
};

export default UpdatePassword;

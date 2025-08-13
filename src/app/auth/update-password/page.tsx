"use client";
import React, { useState, useEffect } from "react";
import AuthLayout from "../../component/AuthLayout";
import { Button, Form } from "react-bootstrap";
import Link from "next/link";
import Image from "next/image";
import images from "../../../../public/assets/images";
import InputField from "@/app/component/InputField";
import { useRouter, useSearchParams } from "next/navigation";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";

const goBack = () => {
  window.history.back();
};

const UpdatePassword = () => {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [userId, setUserId] = useState<any>("");
  const [userName, setUserName] = useState<any>("");
  const [userEmail, setUserEmail] = useState<any>("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  useEffect(() => {
    const id = searchParams.get("id");
    const name = searchParams.get("name");
    const email = searchParams.get("email");
    console.log("User Info:", id, name, email);
      setUserId(id);
      setUserName(name);
      setUserEmail(email);
    console.log(userEmail);

  }, []);

  const onSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      setIsLoading(false);
      return;
    }

    const body = {
      userId,
      newPassword: password,
    };

    const { response, error } = await apiHelper(
      "POST",
      "auth/update-password",
      {},
      body
    );

    if (response) {
      toast.success(response?.data?.message);
      router.push("/auth/password-successful");
    } else {
      console.log(error);
      toast.error("Failed to update password");
    }

    setIsLoading(false);
  };

  return (
    <AuthLayout>
      <Form onSubmit={onSubmit}>
        <button type="button" onClick={goBack} className="backBtn hover:opacity-80">
          <Image src={images.previous} alt="Go Back" />
        </button>
        <h2 className="loginHeading mb-2">Update Password</h2>

        <div className="loginProfile my-5">
          <Image src={images.loginProfile} alt="Profile" />
          <span>
            <p className="name">{userName}</p>
            <p className="desc">{userEmail}</p>
          </span>
        </div>

        <InputField
          label="New Password"
          type="password"
          placeholder="Enter Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <InputField
          label="Confirm Password"
          type="password"
          placeholder="Re-enter Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />
        <Button className="cta mt-2" type="submit" disabled={isLoading}>
          {isLoading ? "Updating..." : "Update Password"}
        </Button>
      </Form>
    </AuthLayout>
  );
};

export default UpdatePassword;

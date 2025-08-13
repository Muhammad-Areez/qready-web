"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Back from "@/app/component/Back";
import { Col, Row, Button } from "react-bootstrap";
import InputField from "@/app/component/InputField";
import React, { useState, useEffect } from "react";
import { apiHelper } from "../../../services";
import { toast } from "react-toastify";

export default function ChangePassword() {
  const router = useRouter();

  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleChanged = async () => {
    if (!oldPassword || !newPassword || !confirmPassword) {
      toast.error("All fields are required");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("New Password and Confirm Password do not match");
      return;
    }
    const body = {
      oldPassword: oldPassword.trim(),
      newPassword: newPassword.trim(),
    }

    try {
      const { response, error } = await apiHelper(
        "POST",
        "settings/change-password",
        {},
        body
      );
      console.log("API Response:", body);
      if (response) {
        toast.success(
          response?.data?.message || "Password changed successfully"
        );
        // setTimeout(() => {
        //   router.push("/auth/update-password");
        // }, 2000);
      } else {
        toast.error(
          error?.response?.data?.message || "Failed to change password"
        );
        console.error("API Error:", error);
      }
    } catch (err) {
      toast.error("Unexpected error occurred");
      console.error("Exception:", err);
    }
  };

  return (
    <>
      <div className="bg">
        <h2 className="heading my-3">Change Password</h2>
        <Row className="mt-5">
          <Col xs={12} md={6} lg={6}>
            <InputField
              label="Old Password"
              type="password"
              placeholder="Enter old password"
              required
              value={oldPassword}
              onChange={(e) => setOldPassword(e.target.value)}
            />

            <InputField
              label="New Password"
              type="password"
              placeholder="Enter new password"
              required
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </Col>
          <Col xs={12} md={6} lg={6}>
            <InputField
              label="Confirm New Password"
              type="password"
              placeholder="Confirm new password"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </Col>
          <div className="d-flex justify-content-end mt-4">
            <Button className="bg-custom-brown w-25" onClick={handleChanged}>
              Save
            </Button>
          </div>
        </Row>
      </div>
    </>
  );
}

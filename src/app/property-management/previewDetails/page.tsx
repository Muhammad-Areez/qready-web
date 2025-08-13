"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import Back from "@/app/component/Back";
import { Button } from "react-bootstrap";
import InputField from "@/app/component/InputField";
import React, { useState, useEffect } from "react";
import GlobalModal from "@/app/component/GlobalModal";
import images from "../../../../public/assets/images";
import Image from "next/image";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";

export default function PreviewDetails() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [employeeData, setEmployeeData] = useState(null);
  const [loader, setLoader] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("employeeData");
    if (stored) {
      setEmployeeData(JSON.parse(stored));
    }
  }, []);

  const handleGenerate = async () => {
    if (!employeeData) return;
    console.log(JSON.stringify(employeeData))
    console.log("Sending payload:", JSON.stringify(employeeData, null, 2));
    console.log("typeof type:", typeof employeeData.type);
    console.log("value of type:", `"${employeeData.type}"`);
    
    try {
      setLoader(true);
      const { response, error } = await apiHelper(
        "POST",
        "admin/users",
        {},
        employeeData,
      );

      if (response) {
        setLoader(false);
        toast.success(response?.data?.message || "Employee added successfully");
        setModalOpen(true);
        localStorage.removeItem("employeeData");

        setTimeout(() => {
          router.push("/property-management/dashboard");
        }, 2000);
      } else {
        setLoader(false);
        const errorMsg = error?.response?.data?.message;

        if (
          errorMsg?.toLowerCase().includes("email") &&
          errorMsg?.toLowerCase().includes("already")
        ) {
          toast.error("Email is already registered");
          console.error("Email already exists:", errorMsg);
        } else {
          toast.error(error);
        }

        console.error("API Error:", error);
      }
    } catch (err) {
      setLoader(false);
      toast.error("Unexpected error occurred");
      console.error("Exception:", err);
    }
  };

  useEffect(() => {
    const stored = localStorage.getItem("employeeData");
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        console.log("Parsed data:", parsed);
        setEmployeeData(parsed);
      } catch (e) {
        console.error("Failed to parse employeeData:", e);
      }
    }
  }, []);
  

  if (!employeeData) return null;

  return (
    <DashboardLayout>
      <Back title={"Back to Employee Credentials Management"} />
      <div className="PreviewBox bg">
        <h2 className="heading my-2">Preview Details</h2>
        <p className="desc mb-2">
          Please ensure the accuracy of the information provided. Incorrect
          details may result in the employee not receiving their credentials.
        </p>

        <InputField
          label="Employee Name"
          type="text"
          value={employeeData.fullName}
          readOnly
        />
        <InputField
          label="Employee Email"
          type="email"
          value={employeeData.email}
          readOnly
        />

        <Button className="cta mt-2" onClick={handleGenerate} disabled={loader}>
          {loader ? "Generating..." : "Generate Credentials"}
        </Button>
      </div>

      <GlobalModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        closeBtn={true}
      >
        <div className="select-date-modal">
          <Image
            src={images.key}
            alt="img"
            style={{ cursor: "pointer" }}
            onClick={() => router.push("/property-management/dashboard")}
          />
          <p className="desc">
            The employee credentials have been successfully created. The new
            employee can now log in with their assigned username and password.
          </p>
        </div>
      </GlobalModal>
    </DashboardLayout>
  );
}

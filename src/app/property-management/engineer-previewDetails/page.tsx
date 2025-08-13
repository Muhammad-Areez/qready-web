"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import Back from "@/app/component/Back";
import { Button } from "react-bootstrap";
import InputField from "@/app/component/InputField";
import React, { useState } from "react";
import GlobalModal from "@/app/component/GlobalModal";
import images from "../../../../public/assets/images";
import Image from "next/image";

export default function DailyTask() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);

  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };
  const nextPage = () => {
    router.push("/property-management/engineering-employees");
  };
  return (
    <DashboardLayout>
      <Back title={"Back to Employee Crenditials Management"} />
      <div className="PreviewBox bg">
        <h2 className="heading my-2"> Preview Details</h2>
        <p className="desc mb-2">
          Please ensure the accuracy of the information provided. Incorrect
          details may result in the employee not receiving their credentials.
        </p>
        <InputField
          label="Employee Name"
          type="text"
          placeholder="Mike Smith"
          required
        />
        <InputField
          label="Employee Email"
          type="email"
          placeholder="mikesmith@gmail.com"
          required
        />
        <Button
          className="cta mt-2"
          onClick={(e) => {
            e.stopPropagation();
            toggleModal();
          }}
        >
          Generate Credentials
        </Button>
      </div>
      <GlobalModal isOpen={modalOpen} onClose={toggleModal} closeBtn={true}>
        <div className="select-date-modal">
          <Image src={images.key} alt="img" onClick={nextPage} style={{cursor:"pointer"}}/>
          <p className="desc">
            The employee credentials have been successfully created. The new
            employee can now log in with their assigned username and password.
          </p>
          {/* <button onClick={toggleModal}>Ok</button> */}
        </div>
      </GlobalModal>
    </DashboardLayout>
  );
}

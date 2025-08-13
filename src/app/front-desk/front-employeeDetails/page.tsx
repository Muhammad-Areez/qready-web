"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import images from "../../../../public/assets/images";
import Image from "next/image";
import Back from "@/app/component/Back";
import { Col, Row, Button } from "react-bootstrap";
import InputField from "@/app/component/InputField";
import Selects from "@/app/component/Selects";
import React, { useState } from "react";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRocketchat } from "@fortawesome/free-brands-svg-icons";

export default function EmployeeDetails() {
  const router = useRouter();

  return (
    <DashboardLayout>
      <div className="bg">
        <Back title={"Back to Front Desk Staff"} />

        <h2 className="heading my-3">Employee Details</h2>
        <Row className="">
          <Col xs={12} md={6} lg={6} sm={6}>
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
            <Selects
              label="Job Title"
              placeholder="Select Role"
              options={[
                { value: "1", label: "Staff" },
                { value: "2", label: " Manager" },
              ]}
            />
          </Col>
          <Col xs={12} md={6} lg={6} sm={6}>
            <InputField
              label="Employee Id"
              type="number"
              placeholder="0000"
              required
            />
            <InputField
              label="Phone Number"
              type="number"
              placeholder="+1 000 000 0000"
              required
            />
            <InputField
              label="Date of Joining"
              type="date"
              placeholder="Task Name"
              required
            />
          </Col>
        </Row>
      </div>
      {/* <Button className="cta taskbtn mt-2" onClick={nextPage}>
        Save
      </Button> */}
    </DashboardLayout>
  );
}

"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import images from "../../../../public/assets/images";
import Image from "next/image";
import Back from "@/app/component/Back";
import { Col, Row, Button } from "react-bootstrap";
import InputField from "@/app/component/InputField";
import React, { useState } from "react";

export default function RoomDetails() {
  const router = useRouter();
  const nextPage = () => {
    router.push("/auth/update-password");
  };
  const [text, setText] = useState();
  return (
    <DashboardLayout>
      <div className="bg">
        <div className="d_flexBetween">
          <Back title={"Back to Rooms List"} />
          <span className=" editId">
            <Button className="cta btn1 mt-2">
              Under Msintainance
            </Button>
          </span>
        </div>
        <h2 className="heading my-3">Open Task details</h2>
        <Row>
          <Col xs={12} md={6} lg={6} sm={6}>
            <InputField
              label="Issue Reported"
              type="text"
              placeholder="AC Malfunction"
              required
            />
            <InputField
              label="Reporter’s Department"
              type="text"
              placeholder="HouseKeeping"
              required
            />
            <InputField
              label="Task Responder’s Department"
              type="text"
              placeholder="HouseKeeping"
              required
            />
            <InputField
              label="Claim Time"
              type="number"
              placeholder="11:30 AM"
              required
            />
            <InputField
              label="Time Taken"
              type="number"
              placeholder="-"
              required
            />
          </Col>
          <Col xs={12} md={6} lg={6} sm={6}>
            <InputField
              label="Issue Reported"
              type="text"
              placeholder="AC Malfunction"
              required
            />
            <InputField
              label="Task Responder"
              type="text"
              placeholder="HouseKeeping"
              required
            />
            <InputField
              label="Order Opened"
              type="text"
              placeholder="HouseKeeping"
              required
            />
            <InputField
              label="Completion Time"
              type="number"
              placeholder="11:30 AM"
              required
            />
          </Col>
        </Row>
        <div className="issue">
          <p className="text">Issue Reported</p>
          <p className="para text-start">
            The air conditioning unit in Room 308 is experiencing multiple
            issues. The system is not cooling the room effectively, leading to
            uncomfortable temperatures for guests. Additionally, there are
            unusual noises coming from the unit, indicating potential mechanical
            problems. Immediate inspection and repair are required to resolve
            these issues and ensure guest comfort.
          </p>
        </div>
        <p className="text">Images of The Reported Issue</p>
        <div className="issueImages d_flex">
          <Image src={images.issue1} alt="" />
          <Image src={images.issue2} alt="" />
          <Image src={images.issue3} alt="" />
          <Image src={images.issue4} alt="" />
          <Image src={images.issue5} alt="" />
        </div>
      </div>
      {/* <Button className="cta taskbtn mt-2" onClick={nextPage}>
        Save
      </Button> */}
    </DashboardLayout>
  );
}

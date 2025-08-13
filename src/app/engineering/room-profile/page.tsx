"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import images from "../../../../public/assets/images";
import Image from "next/image";
import Back from "@/app/component/Back";
import { Col, Row, Button } from "react-bootstrap";
import InputField from "@/app/component/InputField";
import Textarea from "@/app/component/Textarea";
import React, { useState } from "react";

export default function RoomProfile() {
  const router = useRouter();
  // const nextPage = () => {
  //   router.push("/auth/update-password");
  // };
  const editPage = () => {
    router.push("/house-keeping/edit-Roomprofile");
  };

  const [text, setText] = useState();
  return (
    <DashboardLayout>
      <div className="bg">
        <div className="d_flexBetween">
          <Back title={"Back to Rooms List"} />
          <span className=" editId">
            <Button className="cta btn1 mt-2" onClick={editPage}>
              <Image src={images.edit2} alt="" />
              Edit
            </Button>
          </span>
        </div>
        <h2 className="heading my-3">Room Profile</h2>
        <Row>
          <Col xs={12} md={6} lg={6} sm={6}>
            <InputField
              label="Room Number"
              type="number"
              placeholder="01"
              required
            />
            <InputField
              label="Room Type"
              type="text"
              placeholder="Deluxe"
              required
            />
            <InputField
              label="Loacation"
              type="text"
              placeholder="Loacation 1"
              required
            />
          </Col>
          <Col xs={12} md={6} lg={6} sm={6}>
            <InputField
              label="Room Name"
              type="text"
              placeholder="Platinum Retreat"
              required
            />
            <InputField
              label="Floor Number "
              type="number"
              placeholder="01"
              required
            />
          </Col>
          <Textarea
            label="Description"
            placeholder="Add Details"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        </Row>
      </div>
      <div className="bg mt-3 qr_scan">
        <div className="d_flexBetween">
          <h2 className="heading my-3">Room’s QR Code</h2>
          <span className=" editId">
            <Button className="cta btn1 mt-2">Download</Button>
          </span>
        </div>
        {/* <h2 className="heading my-3">Room’s QR Code</h2> */}
        <div className="d_flex">
          <Image src={images.qr} alt="" />
          <p className="desc">
            This QR code is linked to the room's details. Housekeeping staff can
            scan it to access their to-do list for this room.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}

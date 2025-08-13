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
  const nextPage = () => {
    router.push("/house-keeping/room-profile");
  };

  const [text, setText] = useState();
  return (
    <DashboardLayout>
      <div className="bg">
        <Back title={"Back to Room Details"} />

        <h2 className="heading my-3">Edit Room Details</h2>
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
      <Button className="cta taskbtn mt-2" onClick={nextPage}>
        Save
      </Button>
    </DashboardLayout>
  );
}

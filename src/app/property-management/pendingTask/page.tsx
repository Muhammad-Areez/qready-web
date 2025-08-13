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
import Textarea from "@/app/component/Textarea";
import React, { useState } from "react";
import Link from "next/link";

export default function PendingTask() {
  const router = useRouter();
  const nextPage = () => {
    router.push("/auth/update-password");
  };
  const editPage = () => {
    router.push("/property-management/edit-employees");
  };
  const [text, setText] = useState();
  return (
    <DashboardLayout>
      <div className="bg">
        <div className="d_flexBetween">
          <Back title={"Back to Tasks"} />
          <span className="d_flex editId">
            <Button className="cta pendingBtn mt-2" onClick={nextPage}>
              Pending
            </Button>
          </span>
        </div>
        <h2 className="heading my-3"> Task Details</h2>
        <Row className="">
          <Col xs={12} md={6} lg={6} sm={6}>
            <InputField
              label="Equipment Name"
              type="text"
              placeholder="Boiler A"
              required
            />
            <InputField
              label="Location"
              type="text"
              placeholder="Basement"
              required
            />
            <InputField
              label="Reported By"
              type="text"
              placeholder="William Smith"
              required
            />
            <InputField
              label="Deferral Time"
              type="text"
              placeholder="11:00 AM"
              required
            />
            <InputField
              label="Task Resume Time"
              type="text"
              placeholder="12 Jan, 2024"
              required
            />
          </Col>
          <Col xs={12} md={6} lg={6} sm={6}>
            <InputField
              label="Equipment Id"
              type="Boiler A"
              placeholder="BOILER4567"
              required
            />
            <InputField
              label="Task Type"
              type="text"
              placeholder="Gas Supply Issue"
              required
            />
            <InputField
              label="Deferred By"
              type="text"
              placeholder="Jack Jordan"
              required
            />
            <InputField
              label="Deferral Reason"
              type="text"
              placeholder="Awaiting Instruments"
              required
            />
            <InputField
              label="Task Resume Date"
              type="text"
              placeholder="12 Jan, 2024"
              required
            />
          </Col>
        </Row>
        <Textarea
          label="Description"
          placeholder="Add Details"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Link href={"/"} className="d_flex links">
          <Image src={images.download} alt="download icon" />
          Import To-Do-List
        </Link>
      </div>
    </DashboardLayout>
  );
}

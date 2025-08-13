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

export default function EditTask() {
  const router = useRouter();
  const nextPage = () => {
    router.back();
  };
  const [text, setText] = useState();
  return (
    <DashboardLayout>
      <div className="bg">
        <Back title={"Back to Task Details"} />
        <h2 className="heading my-3">Edit Task</h2>
        <Row className="">
          <Col xs={12} md={6} lg={6} sm={6}>
            <Selects
              label="Equipment Name"
              placeholder="Select room name"
              options={[
                { value: "1", label: "1" },
                { value: "2", label: " 2" },
                { value: "3", label: " 3" },
              ]}
            />
            <InputField
              label="Equipment Id"
              placeholder="Boiler"
              type="text"
              required

            />
            <InputField
              label="Task Name"
              type="text"
              placeholder="Task Name"
              required
            />
            <Selects
              label="Recurring Cycle"
              placeholder="Recurring days"
              showIcon={true}
              options={[
                { value: "1", label: "Daily" },
                { value: "2", label: " Monthly" },
                { value: "3", label: " Quaterly" },
                { value: "4", label: " Bi-annually" },
                { value: "5", label: " Annually" },
                { value: "6", label: " Custom" },
              ]}
            />
          </Col>
          <Col xs={12} md={6} lg={6} sm={6}>
            <Selects
              label="Room Number"
              placeholder="Select room number"
              showIcon={false}
              options={[
                { value: "1", label: "Room A" },
                { value: "2", label: " Room B" },
                { value: "3", label: " Room C" },
              ]}
            />
            <Selects
              label="Floor Number"
              placeholder="Select room type"
              options={[
                { value: "1", label: "01" },
                { value: "2", label: " 02" },
                { value: "3", label: " 03" },
              ]}
            />
            <InputField
              label="Due Date"
              type="date"
              placeholder="Task Name"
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
        <Link href={""} className="d_flex links">
          <Image src={images.download} alt="download icon" />
          Import To-Do-List
        </Link>
      </div>
      <Button className="cta taskbtn mt-2" onClick={nextPage}>
        Save
      </Button>
    </DashboardLayout>
  );
}

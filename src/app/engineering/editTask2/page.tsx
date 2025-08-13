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
  const goBack = () => {
    window.history.back();
  };
  const [text, setText] = useState();
  const [imported, setImported] = useState(false);

  return (
    <DashboardLayout>
      <div className="bg">
        <Back title={"Back to Dashboard"} />
        <h2 className="heading my-3">Edit Task</h2>
        <Row className="">
          <Col xs={12} md={6} lg={6} sm={6}>
            <InputField
              label="Equipment Type"
              type="text"
              placeholder="Boiler"
              required
            />
            <InputField
              label="Equipment Type"
              type="text"
              placeholder="Boiler2456"
              required
            />
            <InputField
              label="Task Priority"
              type="text"
              placeholder="-"
              required
            />
            <InputField
              label="Task Type"
              type="number"
              placeholder="Gas Supply Issue"
              required
            />
            <Selects
              label="Assignee"
              placeholder="Smith"
              showIcon={true}
              options={[
                { value: "1", label: "Jhon" },
                { value: "2", label: " Doe" },
              ]}
            />
          </Col>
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
              label="Due Date"
              type="date"
              placeholder="Task Name"
              required
            />
            <InputField
              label="Task Category"
              type="text"
              placeholder="-"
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
        {/* <Link href={"/"} className="d_flex links">
          <Image src={images.download} alt="download icon" />
          Import To-Do-List
        </Link> */}
        <div className="d_flex links">
          {!imported ? (
            <Link
              href="#"
              className="d_flex links"
              onClick={(e) => {
                e.preventDefault();
                setImported(true);
              }}
            >
              <Image src={images.download} alt="download icon" />
              Import To-Do-List
            </Link>
          ) : (
            <div className="d_flex links">
              <span>To-Do-List-Imported</span>
              <Image
                src={images.cancel}
                alt="cancel icon"
                className="cancel-list"
                onClick={() => setImported(false)}
                style={{ cursor: "pointer", marginLeft: "8px" }}
              />
            </div>
          )}
        </div>
      </div>
      <Button className="cta taskbtn mt-2" onClick={goBack}>
        Save
      </Button>
    </DashboardLayout>
  );
}

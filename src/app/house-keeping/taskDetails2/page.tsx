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
import Link from "next/link";
export default function TaskDetails2() {
  const router = useRouter();
  // const nextPage = () => {
  //   router.push("/auth/update-password");
  // };
  const editPage = () => {
    router.push("/house-keeping/editTask");
  };
  const [text, setText] = useState();
  return (
    <DashboardLayout>
      <div className="bg">
        <div className="d_flexBetween">
          <Back title={"Back to My Tasks"} />
          <span className="d_flex editId">
            <Button className="cta pendingBtn mt-2">Pending</Button>
            <Button className="cta mt-2" onClick={editPage}>
              <Image src={images.edit2} alt="" />
              Edit
            </Button>
          </span>
        </div>
        <h2 className="heading my-3"> Task Details</h2>
        <Row className="">
          <Col xs={12} md={6} lg={6} sm={6}>
            <div className="input-field mb-3">
              <label>Room Number</label>
              <div className="form-control">09</div>
            </div>
            <div className="input-field mb-3">
              <label>Room Type</label>
              <div className="form-control">Deluxe</div>
            </div>
            <div className="input-field mb-3">
              <label>Task Creation Date</label>
              <div className="form-control">Jan 12, 2024</div>
            </div>
            <div className="input-field mb-3">
              <label>Resolved By</label>
              <div className="form-control">Jack Jordan</div>
            </div>
            <div className="input-field mb-3">
              <label>Completion Time</label>
              <div className="form-control">-</div>
            </div>
            <div className="input-field mb-3">
              <label>Task Category</label>
              <div className="form-control">-</div>
            </div>
            <div className="input-field mb-3">
              <label>Due Date</label>
              <div className="form-control">-</div>
            </div>
          </Col>
          <Col xs={12} md={6} lg={6} sm={6}>
            <div className="input-field mb-3">
              <label>Room Name</label>
              <div className="form-control">AC Malfunction</div>
            </div>
            <div className="input-field mb-3">
              <label>Floor Number</label>
              <div className="form-control">07</div>
            </div>
            <div className="input-field mb-3">
              <label>Task Type</label>
              <div className="form-control">AC Malfunction</div>
            </div>
            <div className="input-field mb-3">
              <label>Claim Time</label>
              <div className="form-control">-</div>
            </div>
            <div className="input-field mb-3">
              <label>Time Taken</label>
              <div className="form-control">-</div>
            </div>
            <div className="input-field mb-3">
              <label>Task Category</label>
              <div className="form-control">-</div>
            </div>
            <div className="input-field mb-3">
              <label>Assignee</label>
              <div className="form-control">-</div>
            </div>
          </Col>
        </Row>
        <Textarea
          label="Description"
          placeholder="Add Details"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <Link
          href={"/house-keeping/housekeeping-list"}
          className="d_flex links"
        >
          <Image src={images.download} alt="download icon" />
          Import To-Do-List
        </Link>
      </div>
    </DashboardLayout>
  );
}

"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import images from "../../../../public/assets/images";
import Image from "next/image";
import Back from "@/app/component/Back";
import { Col, Row, Button } from "react-bootstrap";
import ListingTable from "@/app/component/ListingTable";

import InputField from "@/app/component/InputField";
import Textarea from "@/app/component/Textarea";
import React, { useState } from "react";
import Link from "next/link";

export default function RoomProfileDetails() {
  const router = useRouter();
  // const nextPage = () => {
  //   router.push("/auth/update-password");
  // };
  const editPage = () => {
    router.push("/property-management/edit-Roomprofile");
  };
  const employeeColumns = [
    { key: "issue", label: "Issue Reported" },
    { key: "issueBy", label: "Issue Reported By" },
    { key: "department", label: "Reporter’s Department" },
    { key: "order", label: "Order opened" },
    { key: "task", label: "Task Responder" },
    { key: "responder", label: "Task Responder’s Department" },
    { key: "actions", label: "Actions" },
  ];

  const employeeData = [
    {
      issue: "AC Malfunction",
      issueBy: "John Mike",
      department: "Housekeeping",
      order: "3 hours ago",
      task: "William Smith",
      responder: "William Smith",
      actions: (
        <Link href="/property-management/roomDetails" className="installink">
          Download
        </Link>
      ),
    },
  ];
  const [text, setText] = useState();
  return (
    <DashboardLayout>
      <div className="bg mb-3">
        <div className="d_flexBetween">
          <Back title={"Back to Rooms List"} />
          <span className=" editId">
            <Button className="cta btn1 mt-2" onClick={editPage}>
              Under Msintainance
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

      <div className="homePage bg">
        <ListingTable
          heading={"Open Task"}
          columns={employeeColumns}
          data={employeeData}
          showButton={false}
        />
      </div>
      <div className="bg mt-3 qr_scan">
        <h2 className="heading my-3">Room’s QR Code</h2>

        <div className="d_flex">
          <Image src={images.qr} alt="" className="scanImg" />
          <p className="desc">
            This QR code is linked to the room's details. Housekeeping staff can
            scan it to access their to-do list for this room.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}

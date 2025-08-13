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
import ListingTable from "@/app/component/ListingTable";
import FilterOptions from "@/app/component/FilterOptions";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRocketchat } from "@fortawesome/free-brands-svg-icons";

export default function DailyTaskDetails() {
  const router = useRouter();
  const nextPage = () => {
    router.push("/auth/update-password");
  };
  const editPage = () => {
    router.push("/property-management/edit-employees");
  };

  const employeeColumns = [
    { key: "date", label: "Last Completion Date" },
    { key: "name", label: "Equipment Name" },
    { key: "id", label: "Equipment" },
    { key: "location", label: "Location" },
    { key: "type", label: "Task Type" },
    { key: "tasks", label: "Number of Tasks" },
  ];

  const employeeData = [
    {
      date: "01 Jan, 2024",
      name: "ABC",
      id: "000000",
      location: "Basement",
      type: "AC Malfunctioning",
      tasks: "02",
    },
    {
      date: "01 Jan, 2024",
      name: "ABC",
      id: "000000",
      location: "Basement",
      type: "AC Malfunctioning",
      tasks: "02",
    },
    {
      date: "01 Jan, 2024",
      name: "ABC",
      id: "000000",
      location: "Basement",
      type: "AC Malfunctioning",
      tasks: "02",
    },
    {
      date: "01 Jan, 2024",
      name: "ABC",
      id: "000000",
      location: "Basement",
      type: "AC Malfunctioning",
      tasks: "02",
    },
    {
      date: "01 Jan, 2024",
      name: "ABC",
      id: "000000",
      location: "Basement",
      type: "AC Malfunctioning",
      tasks: "02",
    },
    {
      date: "01 Jan, 2024",
      name: "ABC",
      id: "000000",
      location: "Basement",
      type: "AC Malfunctioning",
      tasks: "02",
    },
    {
      date: "01 Jan, 2024",
      name: "ABC",
      id: "000000",
      location: "Basement",
      type: "AC Malfunctioning",
      tasks: "02",
    },
  ];
  return (
    <DashboardLayout>
      <div className="bg">
        <div className="d_flexBetween headingSec">
          <Back title={"Back to Employee Credentials Management"} />
          <span className="d_flex editId">
            <Link href={`/property-management/chat`} className="d_flex messageIcon">
              <FontAwesomeIcon icon={faRocketchat } />
            </Link>
            <Button className="cta btn1 mt-2" onClick={editPage}>
              <Image src={images.edit2} alt="" />
              Edit
            </Button>
            <Button className="cta btn2 mt-2" onClick={nextPage}>
              Generate Credentials
            </Button>
          </span>
        </div>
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
            <InputField
              label="Date of Joining"
              type="date"
              placeholder="Task Name"
              required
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
            <Selects
              label="Employee Department"
              placeholder="Select Department"
              options={[
                { value: "1", label: "Housekeeping " },
                { value: "2", label: " Engineering " },
                { value: "3", label: " Front Desk " },
              ]}
            />
          </Col>
        </Row>
      </div>
      <div className="homePage bg mt-3">
        <div className="d_flexBetween headingSec">
          <h2 className="heading mt-3">Daily Task List</h2>
          <FilterOptions />
        </div>
        <ListingTable
          heading={false}
          columns={employeeColumns}
          data={employeeData}
          showButton={false}
          showSearch={false}
        />
      </div>
    </DashboardLayout>
  );
}

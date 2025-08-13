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

export default function DailyTaskDetails2() {
  const router = useRouter();
  const nextPage = () => {
    router.push("/engineering/engineering-taskDetails");
  };
  const editPage = () => {
    router.push("/property-management/edit-employees");
  };

  const statusColors = {
    Pending: { color: "#FFA500", background: "#FFF4E5" },
    "In-progress": { color: "#007BFF", background: "#E5F2FF" },
    Completed: { color: "#28A745", background: "#E5F8E5" },
  };

  const employeeColumns = [
    { key: "name", label: "Last Completion Date" },
    { key: "rnumber", label: "Room Number" },
    { key: "rname", label: "Room Name" },
    {
      key: "rtype",
      label: (
        <select>
          <option>Room Type</option>
          <option>Deluxe</option>
          <option>Manager</option>
        </select>
      ),
    },
    { key: "number", label: "Floor Number" },
    { key: "type", label: "Task Type" },
    { key: "scantime", label: "Scan Time" },
    { key: "comtime", label: "Completion Time" },
    { key: "timetaken", label: "Time Taken" },
    { key: "status", label: "Status" },
  ];

  const employeeData = [
    {
      name: "01 Jan, 2024",
      rnumber: "55",
      rname: "Platinum Retreat",
      rtype: "Deluxe",
      number: "55",
      type: "To-Do-List",
      scantime: "-",
      comtime: "-",
      timetaken: "-",
      status: (
        <span
          style={{
            color: statusColors["Pending"].color,
            background: statusColors["Pending"].background,
            padding: "6px 12px",
            borderRadius: "12px",
            fontWeight: "bold",
          }}
        >
          Pending
        </span>
      ),
    },
    {
      name: "01 Jan, 2024",
      rnumber: "55",
      rname: "Platinum Retreat",
      rtype: "Deluxe",
      number: "55",
      type: "To-Do-List",
      scantime: "11:30 AM",
      comtime: "-",
      timetaken: "-",
      status: (
        <span
          style={{
            color: statusColors["In-progress"].color,
            background: statusColors["In-progress"].background,
            padding: "6px 12px",
            borderRadius: "12px",
            fontWeight: "bold",
          }}
        >
          In-progress
        </span>
      ),
    },
    {
      name: "01 Jan, 2024",
      rnumber: "55",
      rname: "Platinum Retreat",
      rtype: "Deluxe",
      number: "55",
      type: "To-Do-List",
      scantime: "11:30 AM",
      comtime: "12:30 AM",
      timetaken: "1hr",
      status: (
        <span
          style={{
            color: statusColors["Completed"].color,
            background: statusColors["Completed"].background,
            padding: "6px 12px",
            borderRadius: "12px",
            fontWeight: "bold",
          }}
        >
          Completed
        </span>
      ),
    },
    {
      name: "01 Jan, 2024",
      rnumber: "55",
      rname: "Platinum Retreat",
      rtype: "Deluxe",
      number: "55",
      type: "To-Do-List",
      scantime: "-",
      comtime: "-",
      timetaken: "-",
      status: (
        <span
          style={{
            color: statusColors["Pending"].color,
            background: statusColors["Pending"].background,
            padding: "6px 12px",
            borderRadius: "12px",
            fontWeight: "bold",
          }}
        >
          Pending
        </span>
      ),
    },
    {
      name: "01 Jan, 2024",
      rnumber: "55",
      rname: "Platinum Retreat",
      rtype: "Deluxe",
      number: "55",
      type: "To-Do-List",
      scantime: "11:30 AM",
      comtime: "-",
      timetaken: "-",
      status: (
        <span
          style={{
            color: statusColors["In-progress"].color,
            background: statusColors["In-progress"].background,
            padding: "6px 12px",
            borderRadius: "12px",
            fontWeight: "bold",
          }}
        >
          In-progress
        </span>
      ),
    },
    {
      name: "01 Jan, 2024",
      rnumber: "55",
      rname: "Platinum Retreat",
      rtype: "Deluxe",
      number: "55",
      type: "To-Do-List",
      scantime: "11:30 AM",
      comtime: "12:30 AM",
      timetaken: "1hr",
      status: (
        <span
          style={{
            color: statusColors["Completed"].color,
            background: statusColors["Completed"].background,
            padding: "6px 12px",
            borderRadius: "12px",
            fontWeight: "bold",
          }}
        >
          Completed
        </span>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div className="bg">
        <div className="headingSec d_flexBetween">
          <Back title={"Back to Engineering Staff"} />
           {/* <span className="d_flex editId">
         <Link href={`/property-management/chat`} className="d_flex messageIcon">
              <FontAwesomeIcon icon={faRocketchat } />
            </Link>
            <Button className="cta btn1 mt-2" onClick={editPage}>
              <Image src={images.edit2} alt="" />
              Edit
            </Button>
            <Button className="cta btn2 mt-2">
              Generate Credentials
            </Button>
          </span> */}
        </div>
        <h2 className="heading my-3">Employee Details</h2>
        <Row className="">
          <Col xs={12} md={6} sm={6} lg={6}>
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
          <Col xs={12} md={6} sm={6} lg={6}>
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
        <div className="headingSec d_flexBetween">
          <h2 className="heading">Daily Task List</h2>
          <FilterOptions/>
        </div>
        <ListingTable
          heading={false}
          columns={employeeColumns}
          data={employeeData}
          showButton={false}
          showSearch={false}
          onRowClick={nextPage}
        />
      </div>
    </DashboardLayout>
  );
}

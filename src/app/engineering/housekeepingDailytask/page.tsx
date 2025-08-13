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
    router.push("/engineering/equipment-to-do");
  };
  const editPage = () => {
    router.push("/engineering/edit-employees");
  };

  const statusColors = {
    Pending: { color: "#FFA500", background: "#FFF4E5" },
    "In-progress": { color: "#007BFF", background: "#E5F2FF" },
    Completed: { color: "#28A745", background: "#E5F8E5" },
  };

  const employeeColumns = [
    { key: "name", label: "Last Completion Date" },
    { key: "rnumber", label: "Equipment Id" },
    { key: "rname", label: "Equipment Name" },
    {
      key: "rtype",
      label: (
        <select>
          <option>Equipment Type</option>
          <option>ABC</option>
          <option>DEF</option>
        </select>
      ),
    },
    { key: "number", label: "Location" },
    { key: "type", label: "Task Type" },
    { key: "category", label: "Task Category" },
    { key: "scantime", label: "Scan Time" },
    { key: "comtime", label: "Completion Time" },
    { key: "timetaken", label: "Time Taken" },
    { key: "status", label: "Status" },
  ];

  const employeeData = [
    {
      name: "01 Jan, 2024",
      rnumber: "Boiler001",
      rname: "ABC",
      rtype: "ABC",
      number: "Basement",
      type: "To-Do-List",
      category: "-",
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
      rnumber: "Boiler001",
      rname: "ABC",
      rtype: "ABC",
      number: "Basement",
      type: "To-Do-List",
      category: "-",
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
      rnumber: "Boiler001",
      rname: "ABC",
      rtype: "ABC",
      number: "Basement",
      type: "To-Do-List",
      category: "-",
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
      rnumber: "Boiler001",
      rname: "ABC",
      rtype: "ABC",
      number: "Basement",
      type: "To-Do-List",
      category: "-",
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
      rnumber: "Boiler001",
      rname: "ABC",
      rtype: "ABC",
      number: "Basement",
      type: "To-Do-List",
      category: "-",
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
      rnumber: "Boiler001",
      rname: "ABC",
      rtype: "ABC",
      number: "Basement",
      type: "To-Do-List",
      category: "-",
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
          <Back title={"Back to Dashboard"} />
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
          {/* <Col xs={12} md={6} sm={6} lg={6}>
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
              <InputField
              label="Date of Joining"
              type="date"
              placeholder="Task Name"
              required
            />
          
          </Col> */}

          <Col xs={12} md={6} sm={6} lg={6}>
            <div className="input-field mb-3">
              <label>Employee Name</label>
              <div className="form-control">Mike Smith</div>
            </div>
            <div className="input-field mb-3">
              <label>Employee Email</label>
              <div className="form-control">mikesmith@gmail.com</div>
            </div>
            <div className="input-field mb-3">
              <label>Job Title</label>
              <div className="form-control">Manager</div>
            </div>
          </Col>

          <Col xs={12} md={6} sm={6} lg={6}>
            <div className="input-field mb-3">
              <label>Employee Id</label>
              <div className="form-control">0000</div>
            </div>
            <div className="input-field mb-3">
              <label>Phone Number</label>
              <div className="form-control">+1 000 000 0000</div>
            </div>
            <div className="input-field mb-3">
              <label>Date of Joining</label>
              <div className="form-control">Task Name</div>
            </div>
          </Col>
        </Row>
      </div>
      <div className="homePage bg mt-3">
        <div className="headingSec d_flexBetween">
          <h2 className="heading">Daily Task List</h2>
          <FilterOptions />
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

"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import Back from "@/app/component/Back";
import { Col, Row, Button } from "react-bootstrap";
import InputField from "@/app/component/InputField";
import React, { useState } from "react";
import ListingTable from "@/app/component/ListingTable";
import FilterOptions from "@/app/component/FilterOptions";
import CheckinNumber from "@/app/component/CheckinNumber";
export default function ReportEqDetails() {
  const router = useRouter();
  const nextPage = () => {
    router.push("/property-management/dailyTask");
  };
  const [text, setText] = useState();

  const employeeColumns = [
    { key: "date", label: "Issue Reported Date" },
    { key: "issue", label: "Reported Issue " },

    { key: "name", label: "Reported By " },
    { key: "stime", label: "Start Time" },
    { key: "etime", label: "Completion Time" },
    { key: "ttime", label: "Time Taken" },
  ];

  const employeeData = [
    {
      date: "01 Jan, 2024",
      issue: "Pressure Valve Failure",
      name: "Ethan Liam",
      stime: "10:30am",
      etime: "11:00am",
      ttime: "30min",
    },
    {
      date: "01 Jan, 2024",
      issue: "Pressure Valve Failure",
      name: "Ethan Liam",
      stime: "3:00am",
      etime: "4:45am",
      ttime: "1hr,45min",
    },
    {
      date: "01 Jan, 2024",
      issue: "Pressure Valve Failure",
      name: "Ethan Liam",
      stime: "10:30am",
      etime: "11:00am",
      ttime: "30min",
    },
    {
      date: "01 Jan, 2024",
      issue: "Pressure Valve Failure",
      name: "Ethan Liam",
      stime: "3:00am",
      etime: "4:45am",
      ttime: "1hr,45min",
    },
    {
      date: "01 Jan, 2024",
      issue: "Pressure Valve Failure",
      name: "Ethan Liam",
      stime: "10:30am",
      etime: "11:00am",
      ttime: "30min",
    },
    {
      date: "01 Jan, 2024",
      issue: "Pressure Valve Failure",
      name: "Ethan Liam",
      stime: "3:00am",
      etime: "4:45am",
      ttime: "1hr,45min",
    },
    {
      date: "01 Jan, 2024",
      issue: "Pressure Valve Failure",
      name: "Ethan Liam",
      stime: "10:30am",
      etime: "11:00am",
      ttime: "30min",
    },
  ];
  return (
    <DashboardLayout>
      <div className="bg">
        <Back title={"Back to Engineering Maintenance Task"} />

        <h2 className="heading my-3">Equipment Details</h2>
        <Row>
          <Col xs={12} md={6} lg={6}>
            <InputField
              label="Equipment Type"
              type="text"
              placeholder="Boiler"
              required
            />
            <InputField
              label="Equipment Name"
              type="text"
              placeholder="Boiler A"
              required
            />
          </Col>
          <Col xs={12} md={6} lg={6}>
            <InputField
              label="Equipment ID"
              type="text"
              placeholder="A1038"
              required
            />
            <InputField
              label="Location"
              type="text"
              placeholder="Ground Floor"
              required
            />
          </Col>
        </Row>
      </div>
      <div className="bg mt-3">
        <div className="d_flexBetween">
          <span>
            <h2 className="heading mt-3">Daily Task List</h2>
            <FilterOptions />
          </span>
          <span className="d_flex">
            <CheckinNumber heading="08" title="No. of Issue Reported" />
            <CheckinNumber heading="04" title="No. of Maintenance" />
          </span>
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

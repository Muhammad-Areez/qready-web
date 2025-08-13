"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import images from "../../../../public/assets/images";
import Image from "next/image";
import Back from "@/app/component/Back";
import { Col, Row, Button } from "react-bootstrap";
import InputField from "@/app/component/InputField";
import React, { useState } from "react";
import Link from "next/link";
import ListingTable from "@/app/component/ListingTable";
import FilterOptions from "@/app/component/FilterOptions";
import CheckinNumber from "@/app/component/CheckinNumber";
export default function ReportRoomDetails() {
  const router = useRouter();
  const nextPage = () => {
    router.push("/property-management/room-dailyTask");
  };
  const [text, setText] = useState();

  const employeeColumns = [
    { key: "date", label: "Cleaning Date" },
    { key: "name", label: "Housekeeper " },
    { key: "stime", label: "Start Time" },
    { key: "etime", label: "Completion Time" },
    { key: "ttime", label: "Time Taken" },
  ];

  const employeeData = [
    {
      date: "01 Jan, 2024",
      name: "Ethan Liam",
      stime: "10:30am",
      etime: "11:00am",
      ttime: "30min",
    },
    {
      date: "01 Jan, 2024",
      name: "Ethan Liam",
      stime: "3:00am",
      etime: "4:45am",
      ttime: "1hr,45min",
    },
    {
      date: "01 Jan, 2024",
      name: "Ethan Liam",
      stime: "10:30am",
      etime: "11:00am",
      ttime: "30min",
    },
    {
      date: "01 Jan, 2024",
      name: "Ethan Liam",
      stime: "3:00am",
      etime: "4:45am",
      ttime: "1hr,45min",
    },
    {
      date: "01 Jan, 2024",
      name: "Ethan Liam",
      stime: "10:30am",
      etime: "11:00am",
      ttime: "30min",
    },
    {
      date: "01 Jan, 2024",
      name: "Ethan Liam",
      stime: "3:00am",
      etime: "4:45am",
      ttime: "1hr,45min",
    },
    {
      date: "01 Jan, 2024",
      name: "Ethan Liam",
      stime: "10:30am",
      etime: "11:00am",
      ttime: "30min",
    },
  ];
  return (
    <DashboardLayout>
      <div className="bg">
        <Back title={"Back to Cleanliness Report List"} />

        <h2 className="heading my-3">Room Details</h2>
        <Row>
          <Col xs={12} md={6} lg={6}>
            <InputField
              label="Room Number"
              type="text"
              placeholder="01"
              required
            />
            <InputField
              label="Room Type"
              type="text"
              placeholder="Deluxe"
              required
            />
          </Col>
          <Col xs={12} md={6} lg={6}>
            <InputField
              label="Room Name"
              type="text"
              placeholder="Platinum Retreat"
              required
            />
            <InputField
              label="Floor No"
              type="text"
              placeholder="01"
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
            <CheckinNumber heading="03" title="No. Check In/Check-Out" />
            <CheckinNumber heading="04" title="No. of Cleanings" />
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
        <div className="d_flex">
          <Image src={images.cameraIcon} alt="" />
        </div>
      </div>
    </DashboardLayout>
  );
}

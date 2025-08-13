"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import images from "../../../../public/assets/images";
import Image from "next/image";
import Back from "@/app/component/Back";
import { Button } from "react-bootstrap";

import React, { useState } from "react";
import Link from "next/link";
import EquipmentTable from "@/app/component/EquipmentTable";

export default function EquipmentList() {
  const router = useRouter();
  // const nextPage = () => {
  //   router.push("/auth/update-password");
  // };
  const editPage = () => {
    router.push("/property-management/edit-Roomprofile");
  };
  const headers1 = ["#", "Title", "Min", "Max"];
  const data1 = [
    [1, "Gas (PSI)", 10, 80],
    [2, "Intake Water Temperature (Fahrenheit)", 10, 80],
    [3, "Intake Water Pressure (PSI)", 10, 80],
    [4, "Discharge Water Temperature (Fahrenheit)", 10, 80],
    [5, "Discharge Water Temperature (PSI)", 10, 80],
    [6, "Boiler Room Walkthrough", 10, 80],
    [7, "Check for Leaks", 10, 80],
    [8, "Control Set As Auto", 10, 80],
    [9, "Water Testing Completed", 10, 80],
  ];

  const headers2 = ["#", "Title", "Task"];
  const data2 = [
    [1, "Discharge Water Temperature (PSI)", "Mark as Completed"],
    [2, "Boiler Room Walkthrough", "Mark as Completed"],
    [3, "Check for Leaks", "Mark as Completed"],
    [4, "Control Set As Auto", "Mark as Completed"],
    [5, "Water Testing Completed", "Mark as Completed"],
  ];

  const [text, setText] = useState();
  return (
    <DashboardLayout>
      <div className="bg equipmentList">
        <Back title={"Back to To-Do-List"} />
        <h2 className="heading mt-2">To-Do-List</h2>
        <p className=" heading2 mb-2">Equipment Name</p>
        <div className="d_flex editId mb-2">
          <Button className="cta btn1 mt-2">Equipment ID: 000000</Button>
          <Button className="cta btn1 mt-2">Location: Basement</Button>
        </div>
        <p className="title2 my-3">Custom Checklist</p>
        <EquipmentTable
          headers={headers1}
          data={data1}
          emptyMessage="No data available"
        />
        <p className="title2 my-3">Range</p>
        <EquipmentTable
          headers={headers2}
          data={data2}
          emptyMessage="Your custom checklist is empty. Start adding tasks to keep everything on track!"
        />
      </div>
    </DashboardLayout>
  );
}

"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import Back from "@/app/component/Back";
import QrCodesTable from "@/app/component/QrCodesTable";
import Tabs from "@/app/component/Tabs";
import { Button } from "react-bootstrap";
import Image from "next/image";
import images from "../../../../public/assets/images";



export default function QrCodes() {
  const router = useRouter();
  const nextPage = () => {
    router.push("/property-management/room-profile");
  };

  const employeeData = [
    {
      rnumber: "Boiler ABC",
      rname: "A123-001",
      rtype: "Ground Floor",
      fnumber: "April 20, 2024",
    },
    {
      rnumber: "Boiler ABC",
      rname: "A123-001",
      rtype: "Ground Floor",
      fnumber: "April 20, 2024",
    },
    {
      rnumber: "Boiler ABC",
      rname: "A123-001",
      rtype: "Ground Floor",
      fnumber: "April 20, 2024",
    },
    {
      rnumber: "Boiler ABC",
      rname: "A123-001",
      rtype: "Ground Floor",
      fnumber: "April 20, 2024",
    },
    {
      rnumber: "Boiler ABC",
      rname: "A123-001",
      rtype: "Ground Floor",
      fnumber: "April 20, 2024",
    },
  ];

  const employeeColumns = [
    { key: "rnumber", label: "Equipment Name" },
    { key: "rname", label: "Equipment Id" },
    { key: "rtype", label: "Location" },
    { key: "fnumber", label: "Equipment Added Date" },
    { key: "code", label: "QR Code" },
    // { key: "actions", label: "Actions" },
  ];
  const tabsData = [
    {
      label: "Boiler",
      content: (
        <QrCodesTable
          data={employeeData}
          columns={employeeColumns}
        />
      ),
    },
    {
      label: "Water Softener",
      content: (
        <QrCodesTable
          data={employeeData}
          columns={employeeColumns}
        />
      ),
    },
    {
      label: "Pumps",
      content: (
        <QrCodesTable
          data={employeeData}
          columns={employeeColumns}
        />
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div className="homePage bg">
        <Back title={"Back to Plant Control Panel"} />
        <div className="headingSec d_flexBetween">
          <h2 className="heading my-3">Equipment QR Codes</h2>
          <Button className="cta">
           
            Download QR Codes
          </Button>
        </div>

        <div className="searchField">
          <Image src={images.searchIcon} alt="Search" />
          <input type="search" placeholder="Search here" />
        </div>

        <Tabs tabsData={tabsData} />
      </div>
    </DashboardLayout>
  );
}

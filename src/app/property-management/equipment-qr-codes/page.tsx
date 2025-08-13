"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import Back from "@/app/component/Back";
import QrCodesTable from "@/app/component/QrCodesTable";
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
      rname: "A123-223",
      rtype: "Ground Floor",
      fnumber: "April 20,2024",
    },
    {
      rnumber: "Boiler ABC",
      rname: "A123-223",
      rtype: "Ground Floor",
      fnumber: "April 20,2024",
    },
    {
      rnumber: "Boiler ABC",
      rname: "A123-223",
      rtype: "Ground Floor",
      fnumber: "April 20,2024",
    },
    {
      rnumber: "Boiler ABC",
      rname: "A123-223",
      rtype: "Ground Floor",
      fnumber: "April 20,2024",
    },
    {
      rnumber: "Boiler ABC",
      rname: "A123-223",
      rtype: "Ground Floor",
      fnumber: "April 20,2024",
    },
    {
      rnumber: "Boiler ABC",
      rname: "A123-223",
      rtype: "Ground Floor",
      fnumber: "April 20,2024",
    },
    {
      rnumber: "Boiler ABC",
      rname: "A123-223",
      rtype: "Ground Floor",
      fnumber: "April 20,2024",
    },
    { rnumber: "58", rname: "Platinum Retreat", rtype: "Suite", fnumber: "02" },
  ];

  const employeeColumns = [
    { key: "rnumber", label: "Equipment Name" },
    { key: "rname", label: "Equipment Id" },
    { key: "rtype", label: "Location" },
    { key: "fnumber", label: "Equipment Edit Date" },
    { key: "code", label: "QR Code" },
    // { key: "actions", label: "Actions" },
  ];

  return (
    <DashboardLayout>
      <div className="homePage bg">
        <Back title={"Back to Plant Control"} />
        <div className="headingSec d_flexBetween">
          <h2 className="heading my-3"> Equipment QR Codes</h2>
          <Button className="cta">
            {/* <Image src={images.add} alt="" width={20} height={20} /> */}
            Download QR Codes
          </Button>
        </div>

        <div className="searchField">
          <Image src={images.searchIcon} alt="Search" />
          <input type="search" placeholder="Search here" />
        </div>

        <QrCodesTable
          data={employeeData}
          columns={employeeColumns}
          // heading="Rooms QR Codes"
        />
      </div>
    </DashboardLayout>
  );
}

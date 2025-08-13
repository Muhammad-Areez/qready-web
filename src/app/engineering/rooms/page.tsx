"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import Image from "next/image";
import DashboardLayout from "@/app/component/DashboardLayout";
import Back from "@/app/component/Back";
import images from "../../../../public/assets/images";
import { useRouter } from "next/navigation";
import GlobalModal from "@/app/component/GlobalModal";
import { useState } from "react";
import Link from "next/link";
import ListingTable from "@/app/component/ListingTable";

export default function Rooms() {
  const router = useRouter();

  const nextPage = () => {
    router.push("/house-keeping/room-profile");
  };
  const handleEditClick = (event) => {
    event.stopPropagation(); // Stops the row click event
    router.push("/house-keeping/edit-Roomprofile");
  };
  const employeeColumns = [
    { key: "rdate", label: "Room Added Date" },

    {
      key: "rnumber",
      label: (
        <select>
          <option>Room Number</option>
          <option>01</option>
          <option>02</option>
          <option>03</option>
        </select>
      ),
    },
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
    { key: "fnumber", label: "Floor Number" },
    { key: "link", label: "Qr Code" },
    { key: "action", label: "Action" },
  ];

  const employeeData = [
    {
      rdate: "April 24, 2024",
      rnumber: "01",
      rname: "Platinum Retreat",
      rtype: "Deluxe Room",
      fnumber: "01",
      link: (
        <Link href="/download/qr-code" className="installink">
          Download
        </Link>
      ),
      action: (
        <div className="deleteId" onClick={handleEditClick}>
          <Image src={images.edit} alt="Edit" width={20} height={20} />
        </div>
      ),
    },
    {
      rdate: "April 24, 2024",
      rnumber: "01",
      rname: "Platinum Retreat",
      rtype: "Family Room",
      fnumber: "01",
      link: (
        <Link href="/download/qr-code" className="installink">
          Download
        </Link>
      ),
      action: (
        <div className="deleteId" onClick={handleEditClick}>
          <Image src={images.edit} alt="Edit" width={20} height={20} />
        </div>
      ),
    },
    {
      rdate: "April 24, 2024",
      rnumber: "01",
      rname: "Platinum Retreat",
      rtype: "Suite",
      fnumber: "01",
      link: (
        <Link href="/download/qr-code" className="installink">
          Download
        </Link>
      ),
      action: (
        <div className="deleteId" onClick={handleEditClick}>
          <Image src={images.edit} alt="Edit" width={20} height={20} />
        </div>
      ),
    },
    {
      rdate: "April 24, 2024",
      rnumber: "01",
      rname: "Platinum Retreat",
      rtype: "Deluxe Room",
      fnumber: "01",
      link: (
        <Link href="/download/qr-code" className="installink">
          Download
        </Link>
      ),
      action: (
        <div className="deleteId" onClick={handleEditClick}>
          <Image src={images.edit} alt="Edit" width={20} height={20} />
        </div>
      ),
    },
    {
      rdate: "April 24, 2024",
      rnumber: "01",
      rname: "Platinum Retreat",
      rtype: "Suite",
      fnumber: "01",
      link: (
        <Link href="/download/qr-code" className="installink">
          Download
        </Link>
      ),
      action: (
        <div className="deleteId" onClick={handleEditClick}>
          <Image src={images.edit} alt="Edit" width={20} height={20} />
        </div>
      ),
    },
    {
      rdate: "April 24, 2024",
      rnumber: "01",
      rname: "Platinum Retreat",
      rtype: "Deluxe Room",
      fnumber: "01",
      link: (
        <Link href="/download/qr-code" className="installink">
          Download
        </Link>
      ),
      action: (
        <div className="deleteId" onClick={handleEditClick}>
          <Image src={images.edit} alt="Edit" width={20} height={20} />
        </div>
      ),
    },
    {
      rdate: "April 24, 2024",
      rnumber: "01",
      rname: "Platinum Retreat",
      rtype: "Suite",
      fnumber: "01",
      link: (
        <Link href="/download/qr-code" className="installink">
          Download
        </Link>
      ),
      action: (
        <div className="deleteId" onClick={handleEditClick}>
          <Image src={images.edit} alt="Edit" width={20} height={20} />
        </div>
      ),
    },
    {
      rdate: "April 24, 2024",
      rnumber: "01",
      rname: "Platinum Retreat",
      rtype: "Deluxe Room",
      fnumber: "01",
      link: (
        <Link href="/download/qr-code" className="installink">
          Download
        </Link>
      ),
      action: (
        <div className="deleteId" onClick={handleEditClick}>
          <Image src={images.edit} alt="Edit" width={20} height={20} />
        </div>
      ),
    },
  ];
  return (
    <DashboardLayout>
      <div className="bg">
        <Back title={"Back to Dashboard"} />
        <ListingTable
          heading={"Rooms List"}
          showButton={true}
          columns={employeeColumns}
          data={employeeData}
          showSearch={true}
          onRowClick={nextPage}
          buttonText={"Download QR Codes"}
          buttonRoute={"/house-keeping/qr-codes"}
        />
      </div>
    </DashboardLayout>
  );
}

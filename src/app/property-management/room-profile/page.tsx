"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter, useSearchParams } from "next/navigation";
import images from "../../../../public/assets/images";
import Image from "next/image";
import Back from "@/app/component/Back";
import { Col, Row, Button } from "react-bootstrap";
import InputField from "@/app/component/InputField";
import Textarea from "@/app/component/Textarea";
import React, { useEffect, useState } from "react";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import QRCode from "react-qr-code";

export default function RoomProfile() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const [roomData, setRoomData] = useState({
    roomNumber: "",
    roomType: "",
    location: "",
    roomName: "",
    floorNumber: "",
    description: "",
    qrCode: "",
    occupancyStatus: "",
  });

  useEffect(() => {
    console.log("useEffect triggered. ID:", id);
    fetchRoomData();
  }, [id]);
  
  const fetchRoomData = async () => {
    if (!id) {
      console.log("No ID found in URL. Skipping API call.");
      return;
    }
  
    const { response, error } = await apiHelper("GET", `/rooms/${id}`, {}, null);
  
    if (response && response.data) {
      console.log("API success:", response.data.data);
      const data = response.data.data;
      setRoomData({
        roomNumber: data.roomNumber || "",
        roomType: data.roomType || "",
        location: data.location || "",
        roomName: data.roomName || "",
        floorNumber: data.floorNumber || "",
        description: data.description || "",
        qrCode: data.qrCode || "",
        occupancyStatus: data.occupancyStatus || "",
      });
    } else {
      console.error("API error:", error);
      toast.error("Failed to fetch room data");
    }
  };
  
  
  const editPage = (e, id) => {
    e.stopPropagation();
    router.push(`/property-management/edit-room?id=${id}`);
  };
  return (
    <DashboardLayout>
      <div className="bg">
        <div className="d_flexBetween">
          <Back title={"Back to Dashboard"} />
          <span className="editId">
            {/* <Button className="cta btn1 mt-2" onClick={editPage}>
              <Image src={images.edit2} alt="edit" />
              Edit
            </Button> */}
          </span>
        </div>
        <h2 className="heading my-3">Room Profile</h2>
        <Row>
          <Col xs={12} md={6}>
            <div className="input-field mb-3">
              <label>Room Number</label>
              <div className="form-control">{roomData.roomNumber}</div>
            </div>
            <div className="input-field mb-3">
              <label>Room Type</label>
              <div className="form-control">{roomData.roomType}</div>
            </div>
            <div className="input-field mb-3">
              <label>Location</label>
              <div className="form-control">{roomData.location}</div>
            </div>
          </Col>

          <Col xs={12} md={6}>
            <div className="input-field mb-3">
              <label>Room Name</label>
              <div className="form-control">{roomData.roomName}</div>
            </div>
            <div className="input-field mb-3">
              <label>Floor Number</label>
              <div className="form-control">{roomData.floorNumber}</div>
            </div>
            <div className="input-field mb-3">
              <label>Occupancy Status</label>
              <div className="form-control">{roomData.occupancyStatus}</div>
            </div>
          </Col>

          <Textarea
            label="Description"
            placeholder="Add Details"
            value={roomData.description}
            readOnly
          />
        </Row>
      </div>

      <div className="bg mt-3 qr_scan">
        {/* <div className="d_flexBetween"> */}
          <h2 className="heading my-3">Room’s QR Code</h2>
          {/* <span className="editId">
            <Button className="cta btn1 mt-2">Download</Button>
          </span> */}
        {/* </div> */}
        <div className="d_flex">
          {roomData.qrCode ? (
            <QRCode value={roomData.qrCode} size={150} />
          ) : (
            <p>No QR code available.</p>
          )}
          <p className="desc ms-3">
            This QR code is linked to the room's details. Housekeeping staff can
            scan it to access their to-do list for this room.
          </p>
        </div>
      </div>
    </DashboardLayout>
  );
}

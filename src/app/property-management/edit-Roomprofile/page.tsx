'use client';
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter, useSearchParams } from "next/navigation";
import Back from "@/app/component/Back";
import { Col, Row, Button } from "react-bootstrap";
import InputField from "@/app/component/InputField";
import Textarea from "@/app/component/Textarea";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { apiHelper } from "../../../../services";

export default function RoomProfile() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const selectedId = searchParams.get("id");

  const [roomNumber, setRoomNumber] = useState("");
  const [roomName, setRoomName] = useState("");
  const [roomType, setRoomType] = useState("");
  const [floorNumber, setFloorNumber] = useState("");
  const [qrCode, setQrCode] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    const fetchRoomDetails = async () => {
      if (!selectedId) return;

      try {
        const { response, error } = await apiHelper("GET", `room/${selectedId}`, {}, null);
        const data = response?.data;

        if (data) {
          setRoomNumber(data.roomNumber || "");
          setRoomName(data.roomName || "");
          setRoomType(data.roomType || "");
          setFloorNumber(data.floorNumber?.toString() || "");
          setQrCode(data.qrCode || "");
          setDescription(data.description || "");
        } else {
          toast.error("No data returned from API");
        }
      } catch (err) {
        console.error("API error:", err);
        toast.error("Failed to fetch room details");
      }
    };

    fetchRoomDetails();
  }, [selectedId]);

  const handleUpdate = async () => {
    const payload = {
      roomNumber,
      roomName,
      roomType,
      floorNumber: parseInt(floorNumber),
      qrCode,
      description, 
    };

    try {
      const { response } = await apiHelper("PUT", `room/${selectedId}`, {}, payload);

      if (response?.data) {
        toast.success("Room updated successfully");
        router.push("/property-management/rooms");
      } else {
        toast.error("Failed to update room");
      }
    } catch (err) {
      console.error("Update error:", err);
      toast.error(err?.data?.message || "Failed to update room");
    }
  };

  return (
    <DashboardLayout>
      <div className="bg">
        <Back title={"Back to Rooms Profile"} />
        <h2 className="heading my-3">Edit Room Profile</h2>
        <Row>
          <Col xs={12} md={6}>
            <InputField
              label="Room Number"
              type="text"
              placeholder="01"
              required
              value={roomNumber}
              onChange={(e) => setRoomNumber(e.target.value)}
            />
            <InputField
              label="Room Type"
              type="text"
              placeholder="Deluxe"
              required
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
            />
          </Col>
          <Col xs={12} md={6}>
            <InputField
              label="Room Name"
              type="text"
              placeholder="Platinum Retreat"
              required
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
            />
            <InputField
              label="Floor Number"
              type="text"
              placeholder="01"
              required
              value={floorNumber}
              onChange={(e) => setFloorNumber(e.target.value)}
            />
          </Col>
          <Textarea
            label="Description"
            placeholder="Add Details"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Row>
      </div>
      <Button className="cta taskbtn mt-2" onClick={handleUpdate}>
        Save
      </Button>
    </DashboardLayout>
  );
}

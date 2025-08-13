"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter, useSearchParams } from "next/navigation";
import { Col, Row, Button } from "react-bootstrap";
import InputField from "@/app/component/InputField";
import Textarea from "@/app/component/Textarea";
import React, { useState, useEffect } from "react";
import Back from "@/app/component/Back";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import Selects from "@/app/component/Selects";
export default function EngineeringTaskDetails() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const idFromQuery = searchParams.get("id");

  const [selectedId, setSelectedId] = useState("");
  const [roomNumber, setRoomNumber] = useState("");
  const [roomType, setRoomType] = useState("");
  const [location, setLocation] = useState("");
  const [roomName, setRoomName] = useState("");
  const [floorNumber, setFloorNumber] = useState("");
  const [occupancyStatus, setOccupancyStatus] = useState("");
  const [description, setDescription] = useState("");

  useEffect(() => {
    if (idFromQuery) {
      fetchRoomDetails(idFromQuery);
    }
  }, [idFromQuery]);

  const fetchRoomDetails = async (id) => {
    const { response, error } = await apiHelper("GET", `rooms/${id}`, {}, null);

    if (response?.data) {
      const room = response.data.data;
      setSelectedId(room._id || id); // use _id or fallback to idFromQuery
      setRoomNumber(room.roomNumber);
      setRoomType(room.roomType);
      setLocation(room.location);
      setRoomName(room.roomName);
      setFloorNumber(room.floorNumber);
      setOccupancyStatus(room.occupancyStatus);
      setDescription(room.description);
    } else {
      toast.error("Failed to fetch room data");
    }
  };

  const handleEdit = async () => {
    if (!selectedId) {
      toast.error("No room selected for update");
      return;
    }

    const payload = {
      roomNumber,
      roomType,
      location,
      roomName,
      floorNumber,
      occupancyStatus,
      description,
    };

    const { response, error } = await apiHelper(
      "PUT",
      `rooms/${selectedId}`,
      {},
      payload
    );

    if (!error && response?.data) {
      toast.success("Room updated successfully");
      router.push("/property-management/rooms");
    } else {
      toast.error(error?.data?.message || "Failed to update room");
    }
  };

  return (
    <DashboardLayout>
      <div className="bg">
        <div className="d_flexBetween">
          <Back title="Back to Tasks" />
          <span className="d_flex editId"></span>
        </div>
        <h2 className="heading my-3">Edit Room Details</h2>
        <Row>
          <Col xs={12} md={6}>
            <InputField
              label="Room Number"
              type="text"
              placeholder="Room 101"
              value={roomNumber}
              onChange={(e) => setRoomNumber(e.target.value)}
              required
            />
            {/* <InputField
              label="Room Type"
              type="text"
              placeholder="Deluxe"
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
              required
            /> */}
            <Selects
              label="Room Type"
              placeholder="Select Room Type"
              options={[
                { value: "suite", label: "Suite" }, 
                { value: "deluxe", label: "Deluxe" },
                { value: "family", label: "Family" },
              ]}
              value={roomType}
              handleChange={(e) => {
                const value = e.target.value;
                setRoomType(value);
                saveDraft({ roomType : value });
              }}
            />
            <InputField
              label="Location"
              type="text"
              placeholder="North Wing"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </Col>
          <Col xs={12} md={6}>
            <InputField
              label="Room Name"
              type="text"
              placeholder="Executive Suite"
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              required
            />
            <InputField
              label="Floor Number"
              type="number"
              placeholder="1"
              value={floorNumber}
              onChange={(e) => setFloorNumber(Number(e.target.value))}
              required
            />
            <InputField
              label="Occupancy Status"
              type="text"
              placeholder="Vacant"
              value={occupancyStatus}
              onChange={(e) => setOccupancyStatus(e.target.value)}
              required
            />
          </Col>
        </Row>
        <Textarea
          label="Description"
          placeholder="Add Details"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <Button className="cta taskbtn mt-3" onClick={handleEdit}>
          Save
        </Button>
      </div>
    </DashboardLayout>
  );
}

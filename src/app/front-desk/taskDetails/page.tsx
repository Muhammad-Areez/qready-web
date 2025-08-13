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
import React, { useState, useEffect } from "react";
import { debounce, set } from "lodash";
import { toast } from "react-toastify";
import { apiHelper } from "../../../../services";
import Link from "next/link";
import { useParams } from "next/navigation";
import { stat } from "fs";

export default function TaskDetails() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const idFromQuery = searchParams.get("id");
  const [selectedId, setSelectedId] = useState("");
  const [roomNumber, setRoomNumber] = useState("");
  const [roomType, setRoomType] = useState("");
  const [roomName, setRoomName] = useState("");
  const [floorNumber, setFloorNumber] = useState("");
  const [occupancyStatus, setOccupancyStatus] = useState("");
  const [priority, setPriority] = useState("");
  const [location, setLocation] = useState("");
  const [taskName, setTaskName] = useState("");
  const [taskType, setTaskType] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");
  const [deferredReason, setDeferredReason] = useState("");
  const [reportedBy, setReportedBy] = useState("");
  const [deferredBy, setDeferredBy] = useState("");
  const [createdAt, setCreatedAt] = useState("");
  const [updatedAt, setUpdatedAt] = useState("");

  const params = useParams();
  const taskId = params.id;
  const nextPage = () => {
    router.push("/auth/update-password");
  };

  const editPage = () => {
    router.push("/front-desk/editTask");
  };
  const [text, setText] = useState();
  useEffect(() => {
    if (idFromQuery) {
      fetchTask(idFromQuery);
    }
  }, [idFromQuery]);

  const fetchTask = async (id) => {
    const { response, error } = await apiHelper("GET", `tasks/${id}`, {}, null);

    if (response?.data) {
      const emp = response.data.data;
      setSelectedId(emp._id);
      setRoomNumber(emp.roomId.roomNumber);
      setRoomName(emp.roomId.roomName);
      setRoomType(emp.roomId.roomType);
      setFloorNumber(emp.roomId.floorNumber);
      setTaskName(emp.taskName);
      setTaskType(emp.type);
      setDescription(emp.description);
      setStatus(emp.status);
      setLocation(emp.roomId.location);
      setOccupancyStatus(emp.roomId.occupancyStatus);
      setPriority(emp.priority);
      setUpdatedAt(emp.updatedAt);
      setCreatedAt(emp.createdAt);
    } else {
      toast.error("Failed to fetch Task Details");
    }
  };

  return (
    <DashboardLayout>
      <div className="bg">
        <div className="d_flexBetween">
          <Back title={"Back to Tasks"} />
          <span className="d_flex editId">
            <Button
              className={`cta mt-2 ${
                status.toLowerCase() === "pending"
                  ? "pendingBtn"
                  : status.toLowerCase() === "assigned"
                  ? "assignedBtn"
                  : status.toLowerCase() === "complete"
                  ? "completedBtn"
                  : ""
              }`}
            >
              {status}
            </Button>
          </span>
        </div>
        <h2 className="heading my-3"> Task Details</h2>
        <Row className="">
          <Col xs={12} md={6} lg={6} sm={6}>
            <InputField
              label="Room Number"
              type="text"
              placeholder="09"
              value={roomNumber}
              onChange={(e) => setRoomNumber(e.target.value)}
              readonly
              disabled
            />
            <InputField
              label="Room Type"
              type="text"
              placeholder="Deluxe"
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
              required
              disabled
            />
            <InputField
              label="Floor Number"
              type="number"
              placeholder="07"
              value={floorNumber}
              onChange={(e) => setFloorNumber(e.target.value)}
              required
              disabled
            />
            <InputField
              label="Location"
              type="text"
              placeholder="floor 1"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
            <InputField
              label="Occupancy Status"
              type="text"
              placeholder="-"
              value={occupancyStatus}
              onChange={(e) => setOccupancyStatus(e.target.value)}
              required
              disabled
            />
            <InputField
              label="Task Type"
              type="text"
              placeholder="-"
              value={taskType}
              onChange={(e) => setTaskType(e.target.value)}
              required
              disabled
            />
          </Col>
          <Col xs={12} md={6} lg={6} sm={6}>
            <InputField
              label="Room Name"
              type="text"
              placeholder="AC Malfunction"
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
              required
              disabled
            />
            <InputField
              label="Priority"
              type="text"
              placeholder="-"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              required
              disabled
            />
            <InputField
              label="Status"
              type="text"
              placeholder="-"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              required
              disabled
            />
            <InputField
              label="Created At"
              type="text"
              placeholder="-"
              value={createdAt}
              onChange={(e) => setCreatedAt(e.target.value)}
              required
              disabled
            />
            <InputField
              label="Updated At"
              type="text"
              placeholder="-"
              value={updatedAt}
              onChange={() => setUpdatedAt(editPage.target.value)}
              required
              disabled
            />
          </Col>
        </Row>

        <Textarea
          label="Description"
          placeholder="Add Details"
          value={description}
          disabled
        />
      </div>
      {/* <Link href={""} className="d_flex links">
          <Image src={images.download} alt="download icon" />
          Import To-Do-List
        </Link> */}
    </DashboardLayout>
  );
}

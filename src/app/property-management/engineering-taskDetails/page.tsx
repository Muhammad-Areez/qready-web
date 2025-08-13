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
import Link from "next/link";
import React, { useState, useEffect } from "react";
import { debounce, set } from "lodash";
import { toast } from "react-toastify";
import { apiHelper } from "../../../../services";
import { useParams } from "next/navigation";

export default function EngineeringTaskDetails() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const idFromQuery = searchParams.get("id");
  const [selectedId, setSelectedId] = useState("");
  const [equipmentType, setEquipmentType] = useState("");
  const [equipmentId, setEquipmentId] = useState("");
  const [equipmentName, setEquipmentName] = useState("");
  const [location, setLocation] = useState("");
  const [createdAt, setCreatedAt] = useState("");
  const [updatedAt, setUpdatedAt] = useState("");
  const [taskType, setTaskType] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("");

  const params = useParams();
  const taskId = params.id;
  const nextPage = () => {
    router.push("/auth/update-password");
  };

  const editPage = () => {
    router.push("/property-management/editTask");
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
      setEquipmentType(emp.equipmentId.equipmentType);
      setEquipmentId(emp.equipmentId.equipmentId);
      setEquipmentName(emp.equipmentId.equipmentName);
      setTaskType(emp.type);
      setDescription(emp.description);
      setStatus(emp.status);
      setLocation(emp.equipmentId.location);
      setUpdatedAt(emp.updatedAt);
      setCreatedAt(emp.createdAt);
    } else {
      toast.error("Failed to fetch Task Details");
    }
  };

  return (
    <DashboardLayout>
      <div className="bg">
        <div className=" d_flexBetween">
          <Back title={"Back to Tasks"} />
          <span className="d_flex editId">
            {/* <Button className="cta pendingBtn mt-2">{status}</Button> */}
            {/* <Button className="cta mt-2" onClick={editPage}>
              <Image src={images.edit2} alt="" />
              Edit
            </Button> */}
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
              label="Equipment Number"
              type="text"
              placeholder="09"
              value={equipmentType}
              onChange={(e) => setEquipmentType(e.target.value)}
              required
              disabled
            />
            <InputField
              label="Equipment Id"
              type="text"
              value={equipmentId}
              onChange={(e) => setEquipmentId(e.target.value)}
              required
              disabled
            />
            <InputField
              label="Created At"
              value={createdAt}
              onChange={(e) => setCreatedAt(e.target.value)}
              type="text"
              placeholder="Jan 12, 2024"
              required
              disabled
            />

            <InputField
              label="Updated At"
              value={updatedAt}
              onChange={(e) => setUpdatedAt(e.target.value)}
              type="text"
              placeholder="-"
              required
              disabled
            />
          </Col>
          <Col xs={12} md={6} lg={6} sm={6}>
            <InputField
              label="Equipment Name"
              value={equipmentName}
              onChange={(e) => setEquipmentName(e.target.value)}
              type="text"
              placeholder="AC Malfunction"
              required
            />
            <InputField
              label="Location"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              type="text"
              placeholder="floor 1"
              required
              disabled
            />
            <InputField
              label="Task Type"
              type="text"
              value={taskType}
              onChange={(e) => setTaskType(e.target.value)}
              placeholder="AC Malfunction"
              required
              disabled
            />
            <InputField
              label="Status"
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              type="text"
              placeholder="-"
              required
              disabled
            />
          </Col>
        </Row>
        <Textarea
          label="Description"
          placeholder="Add Details"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
    </DashboardLayout>
  );
}

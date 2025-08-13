"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter, useSearchParams } from "next/navigation";
import images from "../../../../public/assets/images";
import Image from "next/image";
import Back from "@/app/component/Back";
import { Col, Row, Button } from "react-bootstrap";
import InputField from "@/app/component/InputField";
import React, { useState, useEffect } from "react";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";

export default function EditEquipment() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const idFromQuery = searchParams.get("id");

  const [selectedId, setSelectedId] = useState("");
  const [equipmentName, setEquipmentName] = useState("");
  const [equipmentId, setEquipmentId] = useState("");
  const [equipmentType, setEquipmentType] = useState("");
  const [location, setLocation] = useState("");
  const [description, setDescription] = useState("");
  const [addedDate, setAddedDate] = useState("");

  useEffect(() => {
    if (idFromQuery) {
      fetchEquipment(idFromQuery);
    }
  }, [idFromQuery]);

  const fetchEquipment = async (id: string) => {
    const { response, error } = await apiHelper(
      "GET",
      `equipments/${id}`,
      {},
      null
    );
    if (response?.data) {
      const item = response.data.data;
      setSelectedId(item._id);
      setEquipmentName(item.equipmentName);
      setEquipmentId(item.equipmentId || item._id); // fallback
      setEquipmentType(item.equipmentType);
      setLocation(item.location);
      setDescription(item.description);
      setAddedDate(new Date(item.createdAt).toISOString().split("T")[0]); // Assuming createdAt is used
    } else {
      toast.error("Failed to fetch equipment data");
    }
  };

  const handleEdit = async () => {
    if (selectedId === "") {
      toast.error("No equipment selected for update");
      return;
    }

    const payload = {
      equipmentName,
      equipmentType,
      location,
      description,
    };

    const { response, error } = await apiHelper(
      "PUT",
      `equipments/${selectedId}`,
      {},
      payload
    );

    if (!error && response?.data) {
      toast.success("Equipment updated successfully");
      window.history.back();
      // router.push("/property-management/dashboard");
    } else {
      toast.error(error?.data?.message || "Failed to update equipment");
    }
  };

  const goBack = () => {
    window.history.back();
  };

  return (
    <DashboardLayout>
      <div className="bg">
        <Back title="Back to Equipment Details" />
        <h2 className="heading my-3">Edit Equipment Details</h2>
        <Row>
          <Col xs={12} md={6}>
            <InputField
              label="Equipment Name"
              type="text"
              value={equipmentName}
              onChange={(e) => setEquipmentName(e.target.value)}
              required
            />
            <InputField
              label="Location"
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </Col>
          <Col xs={12} md={6}>
            <InputField
              label="Equipment ID"
              type="text"
              value={equipmentId}
              disabled
              required
            />
            <InputField
              label="Equipment Type"
              type="text"
              value={equipmentType}
              onChange={(e) => setEquipmentType(e.target.value)}
              required
            />
          </Col>
          <Col xs={12}>
            {/* <InputField
              label="Equipment Type"
              type="text"
              value={equipmentType}
              onChange={(e) => setEquipmentType(e.target.value)}
              required
            /> */}
            {/* <InputField
              label="Description"
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            /> */}
          </Col>
        </Row>
      </div>
      <Button className="cta taskbtn mt-3" onClick={handleEdit}>
        Save
      </Button>
    </DashboardLayout>
  );
}

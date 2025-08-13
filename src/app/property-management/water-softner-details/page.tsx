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
import Link from "next/link";
import { useParams } from "next/navigation";
import { toast } from "react-toastify";
import { apiHelper } from "../../../../services";
export default function BoilerDetails() {
  const router = useRouter();
  // const nextPage = () => {
  //   router.push("/auth/update-password");
  // };
  const handleEdit = (e: any, id: string) => {
    e.stopPropagation();
    router.push(`/property-management/edit-equipment/?id=${id}`);
  };

  const searchParams = useSearchParams();
  const idFromQuery = searchParams.get("id");
  const [equipmentName, setEquipmentName] = useState("");
  const [equipmentType, setEquipmentType] = useState("");
  const [location, setLocation] = useState("");
  const [equipmentId, setEquipmentId] = useState("");
  const [loading, setLoading] = useState(false);

  const params = useParams();
  const taskId = params.id;
  useEffect(() => {
    if (idFromQuery) {
      fetchTask(idFromQuery);
    }
  }, [idFromQuery]);

  const fetchTask = async (id) => {
    setLoading(true);

    const { response, error } = await apiHelper(
      "GET",
      `equipments/${id}`,
      {},
      null
    );
    setLoading(false);

    if (response?.data) {
      const emp = response.data.data;
      setEquipmentId(emp._id);
      setEquipmentType(emp.equipmentType);
      setEquipmentName(emp.equipmentName);
      setLocation(emp.location);
    } else {
      toast.error("Failed to fetch Task Details");
    }
  };
  const [text, setText] = useState();
  return (
    <DashboardLayout>
      <div className="bg">
        <div className="d_flexBetween">
          <Back title={"Back to Plant Control Panel"} />
          <span className=" editId">
            {equipmentId && (
              <span className=" editId">
                <Button
                  className="cta mt-2"
                  onClick={(e) => handleEdit(e, equipmentId)}
                >
                  Edit
                </Button>
              </span>
            )}
          </span>
        </div>
        <h2 className="heading my-3">Water Softner Details</h2>
        <Row>
          <Col xs={12} md={6} lg={6} sm={6}>
            <div className="input-field mb-3">
              <label>Equipment Name</label>
              <div className="form-control">{equipmentName}</div>
            </div>
            <div className="input-field mb-3">
              <label>Location</label>
              <div className="form-control">{location}</div>
            </div>
          </Col>

          <Col xs={12} md={6} lg={6} sm={6}>
            <div className="input-field mb-3">
              <label>Equipment ID</label>
              <div className="form-control">{equipmentId}</div>
            </div>
            <div className="input-field mb-3">
              <label>Equipment Type </label>
              <div className="form-control">{equipmentType}</div>
            </div>
          </Col>
        </Row>
        <Link
          href={"/property-management/equipment-to-do"}
          className="d_flex links"
        >
          View-To-Do-List
        </Link>
      </div>
      {/* <div className="bg mt-3 qr_scan">
        <div className="d_flexBetween">
          <h2 className="heading my-3">Equipment QR Code</h2>
          <span className=" editId">
            <Button className="cta btn1 mt-2">Download</Button>
          </span>
        </div>
        <div className="d_flex">
          <Image src={images.qr} alt="" className="scanImg" />
          <p className="desc">
            This QR code is linked to the boiler's details. Engineering staff
            can scan it to access their to-do list for this boiler.
          </p>
        </div>
      </div> */}
    </DashboardLayout>
  );
}

"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import images from "../../../../public/assets/images";
import Image from "next/image";
import Back from "@/app/component/Back";
import { Col, Row } from "react-bootstrap";
import Textarea from "@/app/component/Textarea";
import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { apiHelper, ASSET_URL } from "../../../../services";
import { useParams, useSearchParams } from "next/navigation";
import QRCode from "react-qr-code";

export default function DailyTask() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const taskId = searchParams.get("id");

  const [equipmentName, setEquipmentName] = useState("");
  const [equipmentType, setEquipmentType] = useState("");
  const [equipmentId, setEquipmentId] = useState("");
  const [location, setLocation] = useState("");
  const [status, setStatus] = useState("");
  const [createdAt, setCreatedAt] = useState("");
  const [updatedAt, setUpdatedAt] = useState("");
  const [lastIssueReported, setLastIssueReported] = useState("");
  const [lastIssueReportedBy, setLastIssueReportedBy] = useState("");
  const [description, setDescription] = useState("");
  const [totalIssuesReported, setTotalIssuesReported] = useState();
  const [lastIssueSolvedBy, setLastIssueSolvedBy] = useState("");
  const [images, setImages] = useState([])

  const fetchTask = async (id) => {
    const { response, error } = await apiHelper(
      "GET",
      `reports/${id}`,
      {},
      null
    );

    if (response?.data) {
      const data = response.data.data;
      setEquipmentName(data.equipmentId?.equipmentName || "");
      setEquipmentType(data.equipmentId?.equipmentType || "");
      setEquipmentId(data.equipmentId?.equipmentId || "");
      setLocation(data.equipmentId?.location || "");
      setCreatedAt(
        data.equipmentId?.createdAt
          ? new Date(data.createdAt).toLocaleString()
          : ""
      );

      setUpdatedAt(
        data.equipmentId?.updatedAt
          ? new Date(data.updatedAt).toLocaleString()
          : ""
      );
      setStatus(data.roomId?.status || "");
      setLastIssueReported(data.lastIssueReported || "");
      setLastIssueReportedBy(data.lastIssueReportedBy || "");

      setTotalIssuesReported(data.totalIssuesReported || "");
      setDescription(data.description || "");
      setLastIssueSolvedBy(data.lastIssueSolvedBy || "");
      setImages(data?.photo)
    } else {
      toast.error("Failed to fetch Task Details");
    }
  };
  useEffect(() => {
    if (taskId) {
      fetchTask(taskId);
    }
  }, [taskId]);

  return (
    <DashboardLayout>
      <div className="bg">
        <Back title={"Back to Daily Task List"} />
        <h2 className="heading my-3">Daily Task Details</h2>
        <Row>
          <Col xs={12} md={6} lg={6} sm={6}>
            <div className="input-field mb-3">
              <label>Equipment Name</label>
              <div className="form-control">{equipmentName}</div>
            </div>
            <div className="input-field mb-3">
              <label>Equipment Type</label>
              <div className="form-control">{equipmentType}</div>
            </div>
            <div className="input-field mb-3">
              <label>Location</label>
              <div className="form-control">{location}</div>
            </div>
            <div className="input-field mb-3">
              <label>Created At</label>
              <div className="form-control">{createdAt}</div>
            </div>
            <div className="input-field mb-3">
              <label>Updated At</label>
              <div className="form-control">{updatedAt}</div>
            </div>
          </Col>
          <Col xs={12} md={6} lg={6} sm={6}>
            <div className="input-field mb-3">
              <label>Status</label>
              <div className="form-control">{status}</div>
            </div>
            <div className="input-field mb-3">
              <label>Last Issue Reported</label>
              <div className="form-control">{lastIssueReported}</div>
            </div>
             <div className="input-field mb-3">
              <label>Last Issue Reported By</label>
              <div className="form-control">{lastIssueReportedBy}</div>
            </div>
            <div className="input-field mb-3">
              <label>Last Issue Solved By</label>
              <div className="form-control">{lastIssueSolvedBy}</div>
            </div>
            <div className="input-field mb-3">
              <label>Total Issues Reported</label>
              <div className="form-control">{totalIssuesReported}</div>
            </div>
          </Col>
        </Row>

        {/* <Textarea
          label="Description"
          placeholder="Add Details"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        /> */}

        <div className="issueImages d_flex">
                  {
                    images.length > 0 ? 
                    (
                      images.map((item,index)=>(
                        <Image src={item ? `${ASSET_URL}${item}` : images.issue1} alt="" width={100} height={100}/> 
                      ))
                    ) : (
                      <p>No Photos available.</p>
                    )
                  }
                </div>
      </div>
    </DashboardLayout>
  );
}

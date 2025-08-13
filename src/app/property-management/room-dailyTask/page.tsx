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
import moment from "moment";

export default function DailyTask() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const taskId = searchParams.get("id");

  const [roomNumber, setRoomNumber] = useState("");
  const [roomName, setRoomName] = useState("");
  const [roomType, setRoomType] = useState("");
  const [floorNumber, setFloorNumber] = useState("");
  const [numberOfCleanings, setNumberOfCleanings] = useState("");
  const [checkInDate, setCheckInDate] = useState("11:00 AM");
  const [checkOutDate, setCheckOutDate] = useState("30 min");
  const [lastHousekeeper, setLastHousekeeper] = useState("Jack Jordan");
  const [completionTime, setCompletionTime] = useState("11:00 AM");
  const [description, setDescription] = useState("");
  const [totalIssuesReported, setTotalIssuesReported] = useState();
  const [images, setImages] = useState([])
  const [qrCode, setQrCode] = useState("");

  const fetchTask = async (id) => {
    const { response, error } = await apiHelper(
      "GET",
      `reports/${id}`,
      {},
      null
    );

    if (response?.data) {
      const data = response.data.data;
      setRoomNumber(data.roomId?.roomNumber || "");
      setRoomName(data.roomId?.roomName || "");
      setRoomType(data.roomId?.roomType || "");
      setFloorNumber(data.roomId?.floorNumber || "");
      setCheckInDate(
        data.cleaningDate ? moment(data.cleaningDate).format('DD/MM/YYYY') : ""
      );

      setCheckOutDate(
        data.createdAt ? moment(data.createdAt).format('DD/MM/YYYY') : ""
      );

      setNumberOfCleanings(data.numberOfCleanings || "");
      setLastHousekeeper(data.userId?.fullName || "");
      setTotalIssuesReported(data.totalIssuesReported || "");
      setDescription(data.description || "");
      setQrCode(data.roomId?.qrCode || "");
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
          <Col xs={12} md={6}>
            <div className="input-field mb-3">
              <label>Room Number</label>
              <div className="form-control">{roomNumber}</div>
            </div>
            <div className="input-field mb-3">
              <label>Room Type</label>
              <div className="form-control">{roomType}</div>
            </div>
            <div className="input-field mb-3">
              <label>No of . Cleaning</label>
              <div className="form-control">{numberOfCleanings}</div>
            </div>
            <div className="input-field mb-3">
              <label>Check In Date</label>
              <div className="form-control">{checkInDate}</div>
            </div>
            
          </Col>

          <Col xs={12} md={6}>
            <div className="input-field mb-3">
              <label>Room Name</label>
              <div className="form-control">{roomName}</div>
            </div>
            <div className="input-field mb-3">
              <label>Floor Number</label>
              <div className="form-control">{floorNumber}</div>
            </div>
            <div className="input-field mb-3">
              <label>Last Housekeeper</label>
              <div className="form-control">{lastHousekeeper}</div>
            </div>
            <div className="input-field mb-3">
              <label>Check Out Date</label>
              <div className="form-control">{checkOutDate}</div>
            </div>
          </Col>
        </Row>

        <Textarea
          label="Description"
          placeholder="Add Details"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        {/* <div className="my-3 mx-auto">
          {qrCode ? (
            <QRCode value={qrCode} size={150} />
          ) : (
            <p>No Photos available.</p>
          )}
        </div> */}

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

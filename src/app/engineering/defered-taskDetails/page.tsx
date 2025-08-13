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
import Link from "next/link";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";

export default function EngineeringTaskDetails() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [data, setData] = useState([]);

  const getDeferedTaskDetails = async () => {
    const { response, error } = await apiHelper(
      "GET",
      `deffer/tasks/${id}`,
      {},
      null
    );
    if (response) {
      console.log(response.data.data);
      setData(response.data.data);
    } else {
      console.log(error);
      toast.error("Failed to fetch deferred tasks details.");
    }
  };

  useEffect(() => {
    getDeferedTaskDetails();
  }, []);

  const editPage = () => {
    router.push("/engineering/equipment-taskEdit");
  };
  const [text, setText] = useState();
  return (
    <DashboardLayout>
      <div className="bg">
        <div className=" d_flexBetween">
          <Back title={"Back to Tasks"} />
          <span className="d_flex editId">
            {/* <Button className="cta pendingBtn mt-2">{data?.category}</Button> */}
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
            {/* <div className="input-field mb-3">
              <label>Equipment Number</label>
              <div className="form-control">09</div>
            </div> */}
            <div className="input-field mb-3">
              <label>Equipment Id</label>
              <div className="form-control">{data?._id}</div>
            </div>
            <div className="input-field mb-3">
              <label>Task Name</label>
              <div className="form-control">{data?.taskName}</div>
            </div>
            <div className="input-field mb-3">
              <label>Task Priority</label>
              <div className="form-control">{data?.priority}</div>
            </div>
            <div className="input-field mb-3">
              <label>Defered Time</label>
              <div className="form-control">
                {new Date(data?.createdAt).toLocaleTimeString()}
              </div>
            </div>
            <div className="input-field mb-3">
              <label>Task Resume Time</label>
              <div className="form-control">
                {new Date(data?.deferredUntil).toLocaleTimeString()}
              </div>
            </div>
          </Col>

          <Col xs={12} md={6} lg={6} sm={6}>
            {/* <div className="input-field mb-3">
              <label>Equipment Id</label>
              <div className="form-control">{data?._id}</div>
            </div> */}
            <div className="input-field mb-3">
              <label>Task Type</label>
              <div className="form-control">{data?.type}</div>
            </div>
            <div className="input-field mb-3">
              <label>Status</label>
              <div className="form-control">{data?.status}</div>
            </div>
            <div className="input-field mb-3">
              <label>Deferal Reason</label>
              <div className="form-control">{data?.deferredReason}</div>
            </div>
            <div className="input-field mb-3">
              <label>Task Resume Date</label>
              <div className="form-control">
                {new Date(data?.deferredUntil).toLocaleDateString()}
              </div>
            </div>
          </Col>
        </Row>
        <Textarea
          label="Description"
          placeholder="Add Details"
          value={data?.description}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
    </DashboardLayout>
  );
}

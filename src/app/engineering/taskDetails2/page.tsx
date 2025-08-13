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

export default function TaskDetails2() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");
  const [task, setTasks] = useState(null);
  const [loading, setLoading] = useState(true);
  // const nextPage = () => {
  //   router.push("/auth/update-password");
  // };
  const editPage = () => {
    router.push("/engineering/editTask");
  };
  useEffect(() => {
    const fetchTasks = async () => {
      setLoading(true);
      const { response, error } = await apiHelper("GET", `/tasks/${id}`);
      setLoading(false);

      if (response) {
        setTasks(response.data?.data);
        toast.success("Employee details fetched successfully");
      } else {
        toast.error("Failed to fetch task details.");
      }
    };

    fetchTasks();
  }, [id]);
  const [text, setText] = useState();
  
  return (
    <DashboardLayout>
      <div className="bg">
        <div className="d_flexBetween">
          <Back title={"Back to My Tasks"} />
          <span className="d_flex editId">
            <Button className="cta pendingBtn mt-2">Pending</Button>
            <Button className="cta mt-2" onClick={editPage}>
              <Image src={images.edit2} alt="" />
              Edit
            </Button>
          </span>
        </div>
        <h2 className="heading my-3"> Task Details</h2>
        <Row className="">
          <Col xs={12} md={6} lg={6} sm={6}>
            <InputField
              label="Room Number"
              type="text"
              value={task?.roomNumber || ""}
              required
            />
            <InputField
              label="Room Type"
              type="text"
              placeholder="Deluxe"
              required
            />
            <InputField
              label="Task Creation Date"
              type="text"
              value={task?.createdAt ? new Date(task.createdAt).toLocaleDateString() : ""}
              required
            />
            <InputField
              label="Resolved By"
              type="text"
              placeholder="Jack Jordan"
              required
            />
            <InputField
              label="Completion Time"
              type="text"
              placeholder="-"
              required
            />
            <InputField
              label="Task Category"
              type="text"
              placeholder="-"
              required
            />
          </Col>
          <Col xs={12} md={6} lg={6} sm={6}>
            <InputField
              label="Room Name"
              type="text"
              placeholder="AC Malfunction"
              required
            />
            <InputField
              label="Floor Number"
              type="number"
              placeholder="07"
              required
            />
            <InputField
              label="Task Type"
              type="text"
              placeholder="AC Malfunction"
              required
            />
            <InputField
              label="Claim Time"
              type="text"
              placeholder="-"
              required
            />
            <InputField
              label="Time Taken"
              type="text"
              placeholder="-"
              required
            />
            <InputField
              label="Task Category"
              type="text"
              placeholder="-"
              required
            />
          </Col>
        </Row>
        <Textarea
          label="Description"
          placeholder="Add Details"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
      </div>
    </DashboardLayout>
  );
}

"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import Back from "@/app/component/Back";
import { Col, Row, Button, Form } from "react-bootstrap";
import InputField from "@/app/component/InputField";
import Selects from "@/app/component/Selects";
import React, { useState } from "react";
import { toast } from "react-toastify";

export default function AddEmployees() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [dateOfJoining, setDateOfJoining] = useState("");
  const [role, setRole] = useState("");

  const generateEmployeeId = () => {
    return "ME" + Math.floor(1000 + Math.random() * 9000); // e.g., ME2344
  };

  const onSubmit = (e) => {
    e.preventDefault();
    if (
      !fullName ||
      !email ||
      !phone ||
      !jobTitle ||
      !department ||
      !dateOfJoining
    ) {
      toast.error("Please fill in all required fields.");
      return;
    }

    const employeeData = {
      type: department.toLowerCase(),
      role: jobTitle === "Staff" ? "employee" : "supervisor",
      fullName,
      email,
      phone,
      dateOfJoining,
      employeeId: generateEmployeeId(),
      status: "on-duty",
    };

    localStorage.setItem("employeeData", JSON.stringify(employeeData));
    router.push("/property-management/previewDetails");
  };

  return (
    <DashboardLayout>
      <div className="bg">
        <Back title={"Back to Dashboard"} />
        <h2 className="heading my-3">Add Employee Details</h2>
        <Form onSubmit={onSubmit}>
          <Row>
            <Col xs={12} md={6} lg={6}>
              <InputField
                label="Employee Name"
                type="text"
                placeholder="Mike Smith"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
              />
              <InputField
                label="Employee Email"
                type="email"
                placeholder="mikesmith@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
              <Selects
                label="Job Title"
                placeholder="Select Job Title"
                value={jobTitle}
                handleChange={(e) => setJobTitle(e.target.value)}
                options={[
                  { value: "Staff", label: "Staff" },
                  { value: "Manager", label: "Manager" },
                ]}
              />
            </Col>
            <Col xs={12} md={6} lg={6}>
              <InputField
                label="Phone Number"
                type="text"
                placeholder="+1 000 000 0000"
                value={phone}
                onChange={(e) => {
                  const onlyNums = e.target.value.replace(/\D/g, ""); // non-digit hatao
                  if (onlyNums.length <= 11) {
                    setPhone(onlyNums);
                  }
                }}
                required
              />
              <Selects
                label="Department"
                placeholder="Select Department"
                value={department}
                handleChange={(e) => setDepartment(e.target.value)}
                options={[
                  { value: "Housekeeping", label: "Housekeeping" },
                  { value: "Engineering", label: "Engineering" },
                  { value: "Front-Desk", label: "Front-Desk" },
                ]}
              />
              <InputField
                label="Date of Joining"
                type="date"
                value={dateOfJoining}
                onChange={(e) => setDateOfJoining(e.target.value)}
                required
              />
              {/* <Selects
              label="Role"
              placeholder="Select Role"
              value={role}
              handleChange={(e) => setRole(e.target.value)}
              options={[
                { value: "Housekeeping", label: "Housekeeping" },
                { value: "Engineering", label: "Engineering" },
                { value: "Front-Desk", label: "Front-Desk" },
              ]}
            /> */}
            </Col>
          </Row>
          <Button className="cta taskbtn mt-3" type="submit">
            Next
          </Button>
        </Form>
      </div>
    </DashboardLayout>
  );
}

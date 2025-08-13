"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter, useSearchParams } from "next/navigation";
import Back from "@/app/component/Back";
import { Col, Row, Button } from "react-bootstrap";
import InputField from "@/app/component/InputField";
import Selects from "@/app/component/Selects";
import React, { useState, useEffect } from "react";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";

export default function EditEmployees() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const idFromQuery = searchParams.get("id");

  const [selectedId, setSelectedId] = useState("");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [dateOfJoining, setDateOfJoining] = useState("");

  useEffect(() => {
    if (idFromQuery) {
      fetchEmployee(idFromQuery);
    }
  }, [idFromQuery]);

  const fetchEmployee = async (id) => {
    const { response, error } = await apiHelper(
      "GET",
      `employees/${id}`,
      {},
      null
    );

    if (response?.data) {
      const emp = response.data.data;
      setSelectedId(emp._id);
      setFullName(emp.fullName);
      setEmail(emp.email);
      setPhone(emp.phone);
      setJobTitle(emp.jobTitle);
      setDepartment(emp.department);
      const formattedDate = new Date(emp.dateOfJoining)
        .toISOString()
        .split("T")[0];
      setDateOfJoining(formattedDate);
      console.log("Employee Data:", emp); // Debugging
    } else {
      toast.error("Failed to fetch employee data");
    }
  };

  const handleEdit = async () => {
    if (selectedId === "") {
      toast.error("No employee selected for update");
      return;
    }

    const payload = {
      fullName,
      phone,
      jobTitle,
      department,
    };

    const { response, error } = await apiHelper(
      "PUT",
      `admin/users/${selectedId}`,
      {},
      payload
    );

    if (!error && response?.data) {
      toast.success("Employee updated successfully");
      router.push("/property-management/dashboard");
    } else {
      toast.error(error?.data?.message || "Failed to update employee");
    }
  };

  return (
    <DashboardLayout>
      <div className="bg">
        <Back title={"Back to Employee Credentials Management"} />
        <h2 className="heading my-3">Edit Employee Details</h2>
        <Row>
          <Col xs={12} md={6}>
            <InputField
              label="Employee Name"
              type="text"
              placeholder="Johnathan Doe"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />

            <InputField
              label="Employee Email"
              type="email"
              placeholder="johnathan.doe@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            {/* <Selects
              label="Job Title"
              placeholder="Select Role"
              value={jobTitle}
              handleChange={(e) => setJobTitle(e.target.value)}
              options={[
                { value: "Staff", label: "Staff" },
                { value: "Front Desk", label: "Front Desk" },
                { value: "Manager", label: "Manager" },
              ]}
            /> */}
            {/* <InputField
              label="Job Title"
              type="text"
              value={jobTitle}
              onChange={(e) => setJobTitle(e.target.value)}
              required
            /> */}
            <Selects
              label="Job Title"
              placeholder="Select Job Title"
              value={jobTitle}
              handleChange={(e) => setJobTitle(e.target.value)}
              options={[
                {
                  value: "Housekeeping Employee",
                  label: "Housekeeping Employee",
                },
                {
                  value: "Engineering Employee",
                  label: "Engineering Employee",
                },
                { value: "Front Desk Employee", label: "Front Desk Employee" },
              ]}
            />

            <InputField
              label="Date of Joining"
              type="date"
              value={dateOfJoining}
              onChange={(e) => setDateOfJoining(e.target.value)}
              required
            />
          </Col>

          <Col xs={12} md={6}>
            <InputField
              label="Employee ID"
              type="text"
              placeholder="0000"
              value={selectedId}
              disabled={true}
              required
            />

            <InputField
              label="Phone Number"
              type="text"
              placeholder="+9876543210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />

            <Selects
              label="Employee Department"
              placeholder="Select Department"
              value={department}
              handleChange={(e) => setDepartment(e.target.value)}
              options={[
                { value: "Housekeeping", label: "Housekeeping" },
                { value: "Engineering", label: "Engineering" },
                { value: "Front Desk", label: "Front Desk" },
              ]}
            />
          </Col>
        </Row>
      </div>
      <Button className="cta taskbtn mt-3" onClick={handleEdit}>
        Save
      </Button>
    </DashboardLayout>
  );
}

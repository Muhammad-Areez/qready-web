"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import Tabs from "@/app/component/Tabs";
import EquipmentCard from "@/app/component/EquipmentCard";
import { Container, Row, Col, Button } from "react-bootstrap";
import { toast } from "react-toastify";
import { apiHelper } from "../../../../services";
import { Pagination } from "@mui/material";
import { useEffect, useMemo, useState } from "react";

export default function EngineeringList() {
  const router = useRouter();
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [type, setType] = useState("Boiler");

  const nextPage1 = (equipment) => {
    router.push(
      `/front-desk/equipment-to-do?id=${equipment.id}&equipmentId=${equipment.equipmentId}`
    );
  };

  const nextPage2 = (equipment) => {
    router.push(
      `/front-desk/waterSoftner-to-do?id=${equipment.id}&equipmentId=${equipment.equipmentId}`
    );
  };
  const nextPage3 = (equipment) => {
    router.push(
      `/front-desk/pumps-to-do?id=${equipment.id}&equipmentId=${equipment.equipmentId}`
    );
  };

  const formatData = (data: any) =>
    data.map((item: any) => ({
      id: item._id,
      equipmentName: item.equipmentName,
      equipmentId: item.equipmentId,
      equipmentType: item.equipmentType,
      location: item.location,
      status: item.status || "-",
      createdAt: item.createdAt,
      updatedAt: item.updatedAt,
    }));

  const EmployeesData = async (page = 1) => {
    const { response, error } = await apiHelper(
      "GET",
      `equipments?page=${page}&equipmentType=${type}`,
      {},
      null
    );
    if (response) {
      const results = response.data?.data?.results || [];
      setEmployees(formatData(results));
      setTotalPages(response.data?.data?.totalPages || 1);
    } else {
      setEmployees([]);
      setFilteredEmployees([]);
      setTotalPages(1);
      toast.error("Failed to fetch equipment.");
    }
  };

  const handlePageChange = (event, newPage) => {
    setCurrentPage(newPage);
    setSearch("");
    EmployeesData(newPage);
  };

  useEffect(() => {
    EmployeesData(currentPage);
  }, [type]);
  const handleChange = (label: string) => {
    if (label === "Boiler") {
      setType("Boiler");
    } else if (label === "Water Softener") {
      setType("Water Softener");
    } else if (label === "Pumps") {
      setType("Pumps");
    }
  };

  const tabsData = [
    {
      label: "Boiler",
      content: (
        <Container>
          <Row>
            {employees.map((equipment, index) => (
              <Col lg={4} md={6} sm={12} key={index}>
                <EquipmentCard
                  equipmentList={[equipment]}
                  showCheckbox={false}
                  onCardClick={nextPage1}
                />
              </Col>
            ))}
          </Row>
        </Container>
      ),
    },
    {
      label: "Water Softener",
      content: (
        <Container>
          <Row>
            {employees.map((equipment, index) => (
              <Col lg={4} md={6} sm={12} key={index}>
                <EquipmentCard
                  equipmentList={[equipment]}
                  showCheckbox={false}
                  onCardClick={nextPage2}
                />
              </Col>
            ))}
          </Row>
        </Container>
      ),
    },
    {
      label: "Pumps",
      content: (
        <Container>
          <Row>
            {employees.map((equipment, index) => (
              <Col lg={4} md={6} sm={12} key={index}>
                <EquipmentCard
                  equipmentList={[equipment]}
                  showCheckbox={false}
                  onCardClick={nextPage3}
                />
              </Col>
            ))}
          </Row>
        </Container>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div className="bg">
        <h2 className="heading my-3">To-Do-List</h2>
        <p className="desc mb-2">
          Create a personalized to-do list for the equipment. Manage tasks
          efficiently and stay organized.
        </p>
        <Tabs tabsData={tabsData} onTabChange={handleChange} />

        <div className="d-flex justify-content-between align-items-center mt-3">
          <span>
            Page {currentPage} of {totalPages}
          </span>
          <Pagination
            count={totalPages}
            page={currentPage}
            onChange={handlePageChange}
            color="primary"
            variant="outlined"
            shape="rounded"
          />
        </div>
      </div>
    </DashboardLayout>
  );
}

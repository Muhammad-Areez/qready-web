"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import Image from "next/image";
import DashboardLayout from "@/app/component/DashboardLayout";
import Employes from "@/app/component/Employes";
import images from "../../../../public/assets/images";
import { useRouter } from "next/navigation";
import { Button } from "react-bootstrap";
import GlobalModal from "@/app/component/GlobalModal";
import Link from "next/link";
import ListingTable from "@/app/component/ListingTable";
import Tabs from "@/app/component/Tabs";
import Schedule from "@/app/component/schedule";
import { useEffect, useState, useMemo } from "react";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import { debounce } from "lodash";
import moment from "moment";
export default function Home() {
  const router = useRouter();
  const nextPage2 = (row) => {
    router.push(`/engineering/employeeDetails?id=${row.id}`);
  };
  // Navigation
  const navigateTo = (path: string) => router.push(path);

  const [modalOpen2, setModalOpen2] = useState(false);
  const [supervisorCount, setSupervisorCount] = useState(0);
  const [employeeCount, setEmployeeCount] = useState(0);
  const [employees2, setEmployees2] = useState([]);
  const [plantControlData, setPlantControlData] = useState([]);
  const [employeeSearchKeyword, setEmployeeSearchKeyword] = useState("");
  const [plantControlSearchKeyword, setPlantControlSearchKeyword] =
    useState("");
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [type, setType] = useState("Boiler");
  const [createTaskModal, setCreateTaskModal] = useState(false);
  const [createTaskModalSec, setCreateTaskModalSec] = useState(false);

  const toggleCreateModal = () => {
    setCreateTaskModal((prev) => !prev);
  };

  const toggleCreateModalSec = () => {
    setCreateTaskModalSec((prev) => !prev);
  };

  const employeeColumns = [
    { key: "equipmentName", label: "Equipment Name" },
    { key: "equipmentId", label: "Equipment ID" },
    { key: "equipmentType", label: "Equipment Type" },
    { key: "location", label: "Location" },
    { key: "status", label: "Status" },
    { key: "createdAt", label: "Created At" },
    { key: "updatedAt", label: "Updated At" },
    { key: "actions", label: "Actions" },
  ];

  const formatData = (data: any) =>
    data.map((item: any) => ({
      id: item._id,
      equipmentName: item.equipmentName,
      equipmentId: item._id,
      equipmentType: item.equipmentType,
      location: item.location,
      status: item.description || "-",
      createdAt: moment(item.createdAt).format("DD/MM/YYYY, h:mm A"),
      updatedAt: moment(item.updatedAt).format("DD/MM/YYYY, h:mm A"),
      actions: (
        <div className="deleteId">
          <button
            onClick={(e) => openDeleteModal(e, item._id)}
            className="actionBtn"
          >
            <Image src={images.delete} alt="Delete" width={20} height={20} />
          </button>
          <button
            className="actionBtn"
            onClick={(e) => handleEdit(e, item._id)}
          >
            <Image src={images.edit} alt="Edit" width={20} height={20} />
          </button>
        </div>
      ),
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
      setFilteredEmployees(formatData(results));

      setTotalPages(response.data?.data?.totalPages || 1);
    } else {
      setEmployees([]);
      // setFilteredEmployees([]);
      setTotalPages(1);
      toast.error("Failed to fetch equipment.");
    }
  };

  const fetchSearchResults = async (keyword = "", page = 1) => {
    const { response, error } = await apiHelper(
      "GET",
      `equipments/search?keyword=${keyword}&page=${page}`,
      {},
      null
    );
    if (!error && response?.data?.results) {
      setFilteredEmployees(formatData(response.data.results));
    } else {
      toast.error("Search failed.");
    }
  };

  const debouncedSearch = useMemo(() => debounce(fetchSearchResults, 500), []);
  const handleSearchChange2 = (e) => {
    const keyword = e.target.value;
    setSearch(keyword);

    if (keyword.trim() === "") {
      setFilteredEmployees(employees);
    } else {
      console.log("employees", employees);
      const filtered = employees.filter(
        (emp) =>
          (emp.name &&
            emp.name.toLowerCase().includes(keyword.toLowerCase())) ||
          (emp.id && emp.id.toLowerCase().includes(keyword.toLowerCase())) ||
          (emp.job && emp.job.toLowerCase().includes(keyword.toLowerCase()))
      );
      setFilteredEmployees(filtered);
    }
  };
  const handleSearchChange = (e) => {
    const keyword = e.target.value;
    setSearch(keyword);

    if (keyword.trim() === "") {
      setFilteredEmployees(employees);
    } else {
      const filtered = employees.filter(
        (item) =>
          item.equipmentName?.toLowerCase().includes(keyword.toLowerCase()) ||
          item.equipmentId?.toLowerCase().includes(keyword.toLowerCase()) ||
          item.equipmentType?.toLowerCase().includes(keyword.toLowerCase()) ||
          item.location?.toLowerCase().includes(keyword.toLowerCase()) ||
          item.status?.toLowerCase().includes(keyword.toLowerCase())
      );
      setFilteredEmployees(filtered);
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

  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };

  const handleEdit = (e: any, id: string) => {
    e.stopPropagation();
    router.push(`/engineering/edit-equipment/?id=${id}`);
  };

  const handleDelete = async () => {
    if (selectedId === "") return;
    const { response, error } = await apiHelper(
      "DELETE",
      `equipments/${selectedId}`,
      {},
      null
    );
    if (!error && response?.data) {
      toast.success("Equipment deleted successfully");
      EmployeesData(currentPage);
      toggleModal();
    } else {
      toast.error(error?.data?.message || "Failed to delete Equipment");
    }
  };

  const openDeleteModal = (e: any, id: string) => {
    e.stopPropagation();
    setSelectedId(id);
    toggleModal();
  };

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
        <>
          <ListingTable
            heading={false}
            columns={employeeColumns}
            data={filteredEmployees}
            showButton={false}
            onRowClick={(item) =>
              router.push(`/engineering/boiler-details?id=${item.id}`)
            }
          />
        </>
      ),
    },
    {
      label: "Water Softener",
      content: (
        <ListingTable
          heading={false}
          columns={employeeColumns}
          data={filteredEmployees}
          showButton={false}
          onRowClick={(item) =>
            router.push(`/engineering/water-softner-details?id=${item.id}`)
          }
        />
      ),
    },
    {
      label: "Pumps",
      content: (
        <ListingTable
          heading={false}
          columns={employeeColumns}
          data={filteredEmployees}
          showButton={false}
          onRowClick={(item) => router.push(`/engineering/pumps?id=${item.id}`)}
        />
      ),
    },
  ];
  const toggleModal2 = () => setModalOpen2((prev) => !prev);

  const handleEdit2 = (e: any, id: string) => {
    e.stopPropagation();
    router.push(`/engineering/edit-employees?${id}`);
    };

  const openDeleteModal2 = (e: any, id: string) => {
    e.stopPropagation();
    setSelectedId(id);
    toggleModal2();
  };

  const getProfileCounts = async () => {
    try {
      const [supervisorRes, equipmentRes] = await Promise.all([
        apiHelper("GET", "profiles/count?role=engineeringEmployees", {}, null),
        apiHelper("GET", "profiles/count?role=equipments", {}, null),
      ]);

      setSupervisorCount(
        supervisorRes?.response?.data?.data?.global.engineeringEmployees || 0
      );
      setEmployeeCount(equipmentRes?.response?.data?.data?.global.equipments || 0);
    } catch (error) {
      toast.error("Error fetching profile counts.");
    }
  };

  const handleDelete2 = async () => {
    if (!selectedId) return;

    const { response, error } = await apiHelper(
      "DELETE",
      `admin/users/${selectedId}`,
      {},
      null
    );
    if (!error && response?.data) {
      toast.success("Employee deleted successfully");
      fetchEmployees();
      toggleModal2();
    } else {
      toast.error(error?.data?.message || "Failed to delete employee");
    }
  };

  const fetchEmployees = async (page = 1) => {
    const { response } = await apiHelper(
      "GET",
      `employees?status=on-duty&page=${page}`,
      {},
      null
    );
    if (response) {
      const results = response.data?.data?.results || [];
      const formatted = results.map((item: any) => ({
        name: item.fullName,
        id: item._id,
        job: item.jobTitle,
        contact: (
          <>
            {item.email}
            <br />
            {item.phone}
          </>
        ),
        joining: moment(item.dateOfJoining).format("DD/MM/YYYY"),

        actions: (
          <div className="deleteId">
            <button
              className="actionBtn"
              onClick={(e) => openDeleteModal2(e, item._id)}
            >
              <Image src={images.delete} alt="Delete" width={20} height={20} />
            </button>
            <button
              className="actionBtn"
              onClick={(e) => handleEdit2(e, item._id)}
            >
              <Image src={images.edit} alt="Edit" width={20} height={20} />
            </button>
          </div>
        ),
      }));
      setEmployees2(formatted);
    } else {
      toast.error("Failed to fetch employees.");
    }
  };

  const fetchPlantControlData = async () => {
    try {
      const { response } = await apiHelper("GET", "equipments", {}, null);
      console.log("Equipments API response:", response);

      // Attempt to find results array in common places:
      const results =
        response?.data?.data?.results ||
        response?.data?.results ||
        response?.results ||
        response?.data ||
        [];

      if (Array.isArray(results) && results.length > 0) {
        const formatted = results.map((item: any) => ({
          name: item.equipmentName || "N/A",
          id: item.equipmentId || item._id || "N/A",
          equipmentType: item.equipmentType,
          location: item.location || "N/A",
          status: item.description || item.date || "N/A",
          link: (
            <Link
              href={`/download/qr-code/${item._id || item.equipmentId}`}
              className="installink"
            >
              Download
            </Link>
          ),
        }));
        setPlantControlData(formatted);
      } else {
        setPlantControlData([]);
        toast.info("No equipment data found");
      }
    } catch (error) {
      toast.error("Error fetching plant control equipment.");
    }
  };

  useEffect(() => {
    getProfileCounts();
    fetchEmployees();
    fetchPlantControlData();
  }, []);

  const employeeColumns2 = [
    { key: "name", label: "Employee Name" },
    { key: "id", label: "Employee ID" },
    {
      key: "job",
      label: (
        <select>
          <option>Job Title</option>
          <option>Staff</option>
          <option>Manager</option>
        </select>
      ),
    },
    { key: "contact", label: "Contact" },
    { key: "joining", label: "Date of Joining" },
    { key: "actions", label: "Actions" },
  ];

  const equipmentColumns = [
    { key: "name", label: "Equipment Name" },
    { key: "id", label: "Equipment ID" },
    { key: "equipmentType", label: "Equipment Type" },
    { key: "location", label: "Location" },
    { key: "link", label: "Qr Code" },
  ];

  const filterByKeyword = (keyword: string) => {
    const filtered = plantControlData.filter((item) =>
      item.name?.toLowerCase().includes(keyword.toLowerCase())
    );
    // If filtered list is empty, fallback to full list
    return filtered.length > 0 ? filtered : plantControlData;
  };

  return (
    <DashboardLayout>
      <div className="homePage">
        <div className="d_flexBetween usersHead">
          <div style={{ display: "flex", gap: "10px" }}>
            <Employes
              image={images.user2}
              name={supervisorCount}x
              desc="Engineering Staff"
            />
            <Employes
              image={images.room}
              name={employeeCount}
              desc="Total Equipment"
            />
          </div>
          <Button className="cta mt-2" onClick={toggleCreateModal}>
            <Image src={images.add} alt="Add" />
            Create Task
          </Button>
        </div>

        <Schedule hasTasks={false} />

        <div className="bg my-3">
          <ListingTable
            heading="Engineering Staff"
            columns={employeeColumns2}
            data={employees2}
            showButton={false}
            showSearch={true}
            onRowClick={nextPage2}
            // showViewDetails={true}
            onSearchChange={handleSearchChange2}
          />
          <div className="text-center mt-3">
            <Button
              variant="link"
              onClick={() => navigateTo("/engineering/engineering-staff")}
              style={{ color: "#d04023" }}
            >
              View All
            </Button>
          </div>
        </div>

        <div className="bg">
          <h2 className="heading my-3">Plant Control Panel</h2>
          <div className="searchField mb-3">
            <Image src={images.searchIcon} alt="Search" />
            <input
              type="search"
              placeholder="Search here"
              value={search}
              onChange={handleSearchChange}
            />
          </div>

          <Tabs tabsData={tabsData} onTabChange={handleChange} />

          <div className="text-center mt-3">
            <Button
              variant="link"
              onClick={() => navigateTo("/engineering/plant-control")}
              style={{ color: "#d04023" }}
            >
              View All
            </Button>
          </div>
        </div>
      </div>

      {/* Delete Confirmation Modal */}
      {/* <GlobalModal
        isOpen={modalOpen2}
        onClose={toggleModal2}
        closeBtn={true}
        modalBodyClass="create-task-modal"
      >
        <div className="ctask-modal-inner">
          <p>Are you sure you want to delete this employee?</p>
          <div className="text-center mt-3">
            <Button variant="danger" onClick={handleDelete2}>
              Yes, Delete
            </Button>{" "}
            <Button variant="secondary" onClick={toggleModal2}>
              Cancel
            </Button>
          </div>
        </div>
      </GlobalModal> */}
      <GlobalModal
        isOpen={modalOpen2}
        onClose={toggleModal2}
        closeBtn={false}
        modalBodyClass="remove-modal-main"
      >
        <div className="remove-modal">
          <h5>Delete Employee</h5>
          <p>Are you sure you want to delete this employee?</p>
          <div>
            <button onClick={toggleModal2}>Cancel</button>
            <button onClick={handleDelete2}>Remove</button>
          </div>
        </div>
      </GlobalModal>

      <GlobalModal
        isOpen={createTaskModal}
        onClose={toggleCreateModal}
        closeBtn={true}
        modalBodyClass="create-task-modal"
      >
        <div className="ctask-modal-inner">
          <p>For which department would you like to create a task?</p>
          <div>
            <Link
              href={{
                pathname: "/engineering/newTask",
                query: { isHousekeeping: true },
              }}
            >
              For Housekeeping
            </Link>
            <Link
              href={"#"}
              onClick={(e) => {
                e.preventDefault();
                toggleCreateModal();
                toggleCreateModalSec();
              }}
            >
              For Engineering
            </Link>
          </div>
        </div>
      </GlobalModal>

      {/* Second Modal */}
      <GlobalModal
        isOpen={createTaskModalSec}
        onClose={toggleCreateModalSec}
        closeBtn={true}
        modalBodyClass="create-task-modal"
      >
        <div className="ctask-modal-inner">
          <p>Would you like to create a task for:</p>
          <div>
            <Link
              href={{
                pathname: "/engineering/newTask",
                query: { isHousekeeping: false },
              }}
            >
              Room
            </Link>
            <Link
              href={{
                pathname: "/engineering/equipment-newTask",
                query: { isEngineering: true },
              }}
            >
              Equipment
            </Link>
          </div>
        </div>
      </GlobalModal>
    </DashboardLayout>
  );
}

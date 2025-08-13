"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import Image from "next/image";
import DashboardLayout from "@/app/component/DashboardLayout";
import Employes from "@/app/component/Employes";
import images from "../../../../public/assets/images";
import { useRouter } from "next/navigation";
import { Button } from "react-bootstrap";
import GlobalModal from "@/app/component/GlobalModal";
import { useEffect, useState } from "react";
import Link from "next/link";
import ListingTable from "@/app/component/ListingTable";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import EmployeesTable from "@/app/component/EmployeesTableFront";
import { useParams } from "next/navigation";
import { Pagination } from "@mui/material";
import moment from "moment";
import { useDispatch } from "react-redux";
import { clearTaskFormDraft } from "../../../../redux/slices/userSlice";
export default function Home() {
  const router = useRouter();

  const [modalOpen, setModalOpen] = useState(false);
  const [modalOpen2, setModalOpen2] = useState(false);
  const [modalOpenThird, setModalOpenThird] = useState(false);
  const [search, setSearch] = useState("");
  const [rooms, setRooms] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [supervisorCount, setSupervisorCount] = useState(0);
  const [employeeCount, setEmployeeCount] = useState(0);
  const [employees2, setEmployees2] = useState([]);
  const [qrImage, setQrImage] = useState("");
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [loadingEmployees, setLoadingEmployees] = useState(true);
  const dispatch = useDispatch();
  const params = useParams();
  const id = params.id;

  const nextPage = (item) => {
    router.push(`/front-desk/room-profile?id=${item._id}`);
  };
  const nextPage6 = (row) => {
    router.push(`/front-desk/employeeDetails?id=${row.id}`);
  };
  const toggleModal = () => setModalOpen((prev) => !prev);
  const toggleModalThird = () => setModalOpenThird((prev) => !prev);
  const openSecondModal = () => {
    setModalOpen(false);
    setModalOpen2(true);
  };
  const closeSecondModal = () => setModalOpen2(false);

  const openQrModal = (e, qrCodeValue) => {
    e.stopPropagation();
    setQrImage(qrCodeValue);
    setQrModalOpen(true);
  };

  const openDeleteModal = (e, id) => {
    e.stopPropagation();
    toast.info(`Delete modal for ID: ${id}`);
  };

  const handleEdit = (e, id) => {
    e.stopPropagation();
    router.push(`/front-desk/rooms/edit/${id}`);
  };

  const formatData = (list) =>
    list.map((item) => ({
      _id: item._id,
      rdate: new Date(item.createdAt).toLocaleDateString(),
      rnumber: item.roomNumber,
      rname: item.roomName,
      rtype: item.roomType,
      fnumber: item.floorNumber,
    }));

  const fetchRoomsData = async () => {
    const { response, error } = await apiHelper("GET", "rooms", {}, null);
    if (response) {
      const results = response.data?.data?.results || [];
      const formatted = formatData(results);
      setRooms(formatted);
      setFilteredRooms(formatted);
    } else {
      setRooms([]);
      setFilteredRooms([]);
      toast.error("Failed to fetch rooms.");
    }
  };
  const handleSearchChange2 = (e) => {
    const keyword = e.target.value;
    setSearch(keyword);

    if (keyword.trim() === "") {
      setFilteredEmployees(employees2);
    } else {
      console.log("employees", employees2);
      const filtered = employees2.filter(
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
    if (!keyword.trim()) {
      setFilteredRooms(rooms);
    } else {
      const filtered = rooms.filter((room) =>
        Object.values(room).some((val) =>
          val?.toString().toLowerCase().includes(keyword.toLowerCase())
        )
      );
      setFilteredRooms(filtered);
    }
  };

  useEffect(() => {
    fetchRoomsData();
  }, []);

  const getEmployees = async () => {
    try {
      const [supervisorRes] = await Promise.all([
        apiHelper("GET", "profiles/count", {}, null),
      ]);

      if (supervisorRes.response) {
        setSupervisorCount(
          supervisorRes.response.data.data.global.frontDeskSupervisors
        );
        setEmployeeCount(supervisorRes.response.data.data.global.frontDeskEmployees);
      } else {
        toast.error("Failed to fetch supervisor count.");
      }
    } catch (error) {
      toast.error("Error fetching profile counts.");
    }
  };
  useEffect(() => {
    getEmployees();
  }, []);
  const toggleModal2 = () => {
    setModalOpen2((prev) => !prev);
  };

  const openDeleteModal2 = (e: any, id: any) => {
    e.stopPropagation();
    setSelectedId(id);
    console.log("Selected ID:", id, selectedId);
    toggleModal2();
  };
  const formatData2 = (data: any) =>
    data.results.map((item: any) => ({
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
      joining: item?.dateOfJoining
        ? moment(item.dateOfJoining).format("DD/MM/YYYY")
        : "-",
      actions: (
        <div className="deleteId">
          <button
            onClick={(e) => {
              e.stopPropagation();
              console.log("Delete button clicked");
              openDeleteModal2(e, item._id);
            }}
            className="actionBtn"
          >
            <Image src={images.delete} alt="Delete" width={20} height={20} />
          </button>
          <button
            className="actionBtn"
            onClick={(e) => handleEdit2(e, item._id)} // <-- Fix here
          >
            <Image src={images.edit} alt="Edit" width={20} height={20} />
          </button>
        </div>
      ),
    }));
  const roomColumns = [
    { key: "rdate", label: "Room Added Date" },
    {
      key: "rnumber",
      label: (
        <select>
          <option>Room Number</option>
          <option>01</option>
          <option>02</option>
          <option>03</option>
        </select>
      ),
    },
    { key: "rname", label: "Room Name" },
    {
      key: "rtype",
      label: (
        <select>
          <option>Room Type</option>
          <option>Deluxe</option>
          <option>Manager</option>
        </select>
      ),
    },
    { key: "fnumber", label: "Floor Number" },
  ];

  const staffColumns = [
    { key: "name", label: "Employee Name" },
    { key: "id", label: "Employee ID" },
    { key: "dep", label: "Department" },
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
  ];

  const staffData = [
    {
      name: "Ethan Liam",
      id: "0000",
      dep: "Front Desk",
      job: "Receptionist",
      contact: (
        <>
          ethan@email.com
          <br />
          +1 000-000-0000
        </>
      ),
      joining: "Jul 26, 2024",
    },
  ];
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
    // { key: "actions", label: "Actions" },
  ];
  const EmployeesData2 = async (page = 1) => {
    const { response, error } = await apiHelper(
      "GET",
      `employees?page=${page}&jobTitle=Front Desk Employee`,
      {},
      null
    );
    if (response) {
      const results = response.data?.data || [];
      setEmployees2(formatData2(results));
      setFilteredEmployees(formatData2(results));
      setTotalPages(response.data?.data?.totalPages || 1);
    } else {
      setEmployees2([]);
      toast.error("Failed to fetch employees.");
    }
  };

  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [employees, setEmployees] = useState([]);

  const handlePageChange = (event, page) => {
    setCurrentPage(page);

    EmployeesData2(page);
  };

  const handleDelete2 = async () => {
    if (selectedId === "") {
      console.log("No ID selected for deletion", selectedId);
    }
    console.log(selectedId);
    const { response, error } = await apiHelper(
      "DELETE",
      `admin/users/${selectedId}`,
      {},
      null
    );
    if (!error && response?.data) {
      // setEmployees(response.data);
      toast.success("Employee deleted successfully");
      EmployeesData2();
      toggleModal2();
    } else {
      toast.error(error?.data?.message || "Failed to delete employee");
    }
  };
  useEffect(() => {
    EmployeesData2();
  }, []);

  return (
    <DashboardLayout>
      <div className="homePage">
        <div className="d_flexBetween usersHead">
          <div style={{ display: "flex", gap: "10px" }}>
            <Employes
              image={images.user1}
              name={supervisorCount}
              desc="Supervisors"
            />
            <Employes
              image={images.user2}
              name={employeeCount}
              desc="Employees"
            />
          </div>
          <Button className="cta mt-2" onClick={toggleModal}>
            <Image src={images.add} alt="Add Task" />
            Create Task
          </Button>
        </div>

        <div className="bg my-3">
          <ListingTable
            heading={"Rooms"}
            showButton={false}
            columns={roomColumns}
            data={filteredRooms}
            showSearch={true}
            onRowClick={nextPage}
            onSearchChange={handleSearchChange}
          />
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
          <div className="text-center mt-3">
            <Button
              variant="link"
              onClick={() => router.push("/front-desk/rooms")}
              style={{ color: "#d04023" }}
            >
              View All
            </Button>
          </div>
        </div>

        <div className="bg">
          {/* <EmployeesTable
            heading="Front Desk Staff"
            buttonText="Add Employee"
            // buttonRoute="/property-management/add-employees"
            onRowClick={nextPage2}
            showButton={false}
            showViewDetails={false}
          /> */}
          <ListingTable
            heading="Front Desk Staff"
            columns={employeeColumns2}
            data={filteredEmployees}
            showButton={false}
            showSearch={true}
            onRowClick={nextPage6}
            onSearchChange={handleSearchChange2}
          />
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
          <div className="text-center mt-3">
            <Button
              variant="link"
              onClick={() => router.push("/front-desk/front-desk")}
              style={{ color: "#d04023" }}
            >
              View All
            </Button>
          </div>
        </div>
      </div>

      {/* Modals */}
      <GlobalModal
        isOpen={modalOpen}
        onClose={toggleModal}
        closeBtn
        modalBodyClass="create-task-modal"
      >
        <div className="ctask-modal-inner">
          <p>For which department would you like to create a task?</p>
          <div>
            <Link
              href={{
                pathname: "/front-desk/newTask",
                query: { isHousekeeping: true },
              }}
              onClick={() => {
                dispatch(clearTaskFormDraft());
                toggleModal();
              }}
            >
              For Housekeeping
            </Link>
            <Link
              href="#"
              onClick={(e) => {
                e.preventDefault();
                toggleModal();
                toggleModalThird();
                setEngineering(true);
                dispatch(clearTaskFormDraft());
              }}
            >
              For Engineering
            </Link>
          </div>
        </div>
      </GlobalModal>

      <GlobalModal
        isOpen={modalOpenThird}
        onClose={toggleModalThird}
        closeBtn
        modalBodyClass="create-task-modal"
      >
        <div className="ctask-modal-inner">
          <p>Would you like to create a task for:</p>
          <div>
            <Link
              href={{
                pathname: "/front-desk/newTask",
                query: { isHousekeeping: false },
              }}
              onClick={() => {
                dispatch(clearTaskFormDraft());
                setEngineering(false);
              }}
            >
              Room
            </Link>
            <Link
              href={{
                pathname: "/front-desk/equipment-newTask",
                query: { isEngineering: true },
              }}
              onClick={() => {
                dispatch(clearTaskFormDraft());
                setEngineering(true);
              }}
            >
              Equipment
            </Link>
          </div>
        </div>
      </GlobalModal>
      <GlobalModal
        isOpen={modalOpen2}
        onClose={toggleModal2}
        closeBtn={false}
        modalBodyClass="remove-modal-main"
      >
        <div className="remove-modal">
          <h5>Remove Credentials</h5>
          <p>Are you sure you want to remove this credentials?</p>
          <div>
            <button onClick={toggleModal2}>Cancel</button>
            <button onClick={handleDelete2}>Remove</button>
          </div>
        </div>
      </GlobalModal>
    </DashboardLayout>
  );
}

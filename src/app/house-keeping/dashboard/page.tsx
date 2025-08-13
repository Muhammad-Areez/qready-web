"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import Image from "next/image";
import DashboardLayout from "@/app/component/DashboardLayout";
import Employes from "@/app/component/Employes";
import images from "../../../../public/assets/images";
import { useRouter, useParams } from "next/navigation";
import { Button } from "react-bootstrap";
import GlobalModal from "@/app/component/GlobalModal";
import { useEffect, useState, useMemo, useRef } from "react";
import Link from "next/link";
import ListingTable from "@/app/component/ListingTable";
import Schedule from "@/app/component/schedule";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import debounce from "lodash/debounce";
import QRCode from "react-qr-code";
import { toPng } from "html-to-image";
import Pagination from "@mui/material/Pagination";
import moment from "moment";

export default function Home() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;
  const nextLink = () => {
    router.push("/house-keeping/rooms");
  };
  const nextLink2 = () => {
    router.push("/house-keeping/housekeeping-employee");
  };
  const nextPage = (item) => {
    router.push(`/house-keeping/room-profile?id=${item._id}`);
  };
  const nextPage6 = (row) => {
    router.push(`/house-keeping/employeeDetails?id=${row.id}`);
  };

  const nextPage2 = () => {
    router.push("/house-keeping/housekeepingDailytask");
  };
  const nextPage4 = () => {
    router.push("/house-keeping/newTask?isHousekeeping=true");
  };
  const nextPage5 = () => {
    router.push("/property-management/edit-Roomprofile");
  };
  const [modalOpen, setModalOpen] = useState(false);
  const [modalOpen2, setModalOpen2] = useState(false);
  const [search, setSearch] = useState("");
  const [search2, setSearch2] = useState("");
  const [employees, setEmployees] = useState([]);
  const [employees2, setEmployees2] = useState([]);
  const [qrCode, setQrCode] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [qrImage, setQrImage] = useState("");
  const qrRef = useRef(null);
  const qrCodeOnlyRef = useRef(null);
  const [loading, setLoading] = useState(false);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [filteredEmployees2, setFilteredEmployees2] = useState([]);
  const [currentRoomPage, setCurrentRoomPage] = useState(1);
  const [totalRoomPages, setTotalRoomPages] = useState(1);
  const [currentEmployeePage, setCurrentEmployeePage] = useState(1);
  const [totalEmployeePages, setTotalEmployeePages] = useState(1);

  const openQrModal = (e, qrCodeValue) => {
    e.stopPropagation();
    setQrImage(qrCodeValue);
    setQrModalOpen(true);
  };

  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };
  const toggleModal2 = () => {
    setModalOpen2((prev) => !prev);
  };

  const openSecondModal = () => {
    setModalOpen(false);
    setModalOpen2(true);
  };

  const closeSecondModal = () => {
    setModalOpen2(false);
  };

  const employeeColumns = [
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
    { key: "link", label: "Qr Code" },
    { key: "actions", label: "Actions" },
  ];
  const formatData = (data: any) =>
    data.results.map((item: any) => ({
      _id: item._id,

      rdate: moment(item.createdAt).format("DD/MM/YYYY hh:mm A"),
      rnumber: item.roomNumber,
      rname: item.roomName,
      rtype: item.roomType,
      fnumber: item.floorNumber,
      link: (
        <button
          className="view-qr-btn"
          onClick={(e) => {
            e.stopPropagation();
            openQrModal(e, item.qrCode);
          }}
          style={{
            color: "#d04023",
            border: "none",
            background: "none",
            cursor: "pointer",
          }}
        >
          View QR Code
        </button>
      ),
      actions: (
        <div
          className="deleteId"
          onClick={(e) => {
            e.stopPropagation();
          }}
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              openDeleteModal(e, item._id);
            }}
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
      `rooms?page=${page}`,
      {},
      null
    );
    if (response) {
      const results = response.data?.data || [];
      setEmployees(formatData(results));
      setTotalRoomPages(response.data?.totalPages || 1); // or use correct key
    } else {
      setEmployees([]);
      toast.error("Failed to fetch employees.");
    }
  };

  // Fetch search results
  const fetchEmployees = async (keyword = "") => {
    const { response, error } = await apiHelper(
      "GET",
      `employee/search?keyword=${keyword}`,
      {},
      null
    );
    if (!error && Array.isArray(response?.data)) {
      setEmployees(response.data);
    } else {
      console.log(error);
      toast.error(error);
    }
  };

  // const debouncedSearch = useMemo(() => debounce(fetchEmployees, 500), []);
  const handleSearchChange = (e) => {
    const keyword = e.target.value;
    setSearch(keyword);

    if (keyword.trim() === "") {
      setFilteredEmployees([]);
    } else {
      console.log(employees)
      const filtered = employees.filter((emp) =>
        (emp.rdate && emp.rdate.toString().toLowerCase().includes(keyword.toLowerCase())) ||
        (emp.rnumber && emp.rnumber.toString().toLowerCase().includes(keyword.toLowerCase())) ||
        (emp.rname && emp.rname.toLowerCase().includes(keyword.toLowerCase())) ||
        (emp.rtype && emp.rtype.toLowerCase().includes(keyword.toLowerCase())) ||
        (emp.fnumber && emp.fnumber.toString().toLowerCase().includes(keyword.toLowerCase()))
      );
      console.log(filtered)
      setFilteredEmployees(filtered);
    }
  };

  const handleSearchChangeSec = (e) => {
    const keyword = e.target.value
    setSearch2(keyword);

    if (keyword.trim() === "") {
      setFilteredEmployees([]);
    } else {
      console.log(employees2)
      const filtered = employees2.filter((emp) =>
        (emp.name && emp.name.toString().toLowerCase().includes(keyword.toLowerCase())) ||
        (emp.jobTitle && emp.jobTitle.toString().toLowerCase().includes(keyword.toLowerCase())) ||
        (emp.id && emp.id.toString().toLowerCase().includes(keyword.toLowerCase()))
      );
      console.log(filtered)
      setFilteredEmployees2(filtered);
    }
  }

  const handleEdit = (e, id) => {
    e.stopPropagation();
    router.push(`/house-keeping/edit-room?id=${id}`);
  };

  const handleDelete = async () => {
    if (selectedId === "") {
      console.log("No ID selected for deletion", selectedId);
    }
    console.log(selectedId);
    const { response, error } = await apiHelper(
      "DELETE",
      `rooms/${selectedId}`,
      {},
      null
    );
    if (!error && response?.data) {
      // setEmployees(response.data);
      toast.success("Room deleted successfully");
      EmployeesData();
      toggleModal();
    } else {
      toast.error(error?.data?.message || "Failed to delete room");
    }
  };

  const openDeleteModal = (e: any, id: any) => {
    e.stopPropagation();
    setSelectedId(id);
    console.log("Selected ID:", id, selectedId);
    toggleModal();
  };
  useEffect(() => {
    EmployeesData();
  }, []);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const handlePageChange = (event, newPage) => {
    setCurrentPage(newPage);
    setSearch(""); // reset search on page change
    EmployeesData(newPage);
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
      joining: moment(item.dateOfJoining).format("DD/MM/YYYY"),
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

  const EmployeesData2 = async (page = 1) => {
    const { response, error } = await apiHelper(
      "GET",
      `employees?page=${page}&jobTitle=Housekeeping Employee`,
      {},
      null
    );
    if (response) {
      const results = response.data?.data || [];
      setEmployees2(formatData2(results));
      setTotalEmployeePages(response.data?.totalPages || 1); // or use correct key
    } else {
      setEmployees2([]);
      toast.error("Failed to fetch employees.");
    }
  };

  const handleEdit2 = (e, id) => {
    e.stopPropagation();
    router.push(`/house-keeping/edit-employees?id=${id}`);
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
      EmployeesData();
      toggleModal2();
    } else {
      toast.error(error?.data?.message || "Failed to delete employee");
    }
  };

  const openDeleteModal2 = (e: any, id: any) => {
    e.stopPropagation();
    setSelectedId(id);
    console.log("Selected ID:", id, selectedId);
    toggleModal2();
  };
  useEffect(() => {
    EmployeesData2();
  }, []);
  const handleRoomPageChange = (event, newPage) => {
    setCurrentRoomPage(newPage);
    setSearch(""); // Reset search if needed
    EmployeesData(newPage);
  };

  const handleEmployeePageChange = (event, newPage) => {
    setCurrentEmployeePage(newPage);
    EmployeesData2(newPage);
  };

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
  const handleDownload = async () => {
    if (!qrRef.current) {
      toast.error("QR code not available for download");
      return;
    }

    try {
      const dataUrl = await toPng(qrRef.current, { cacheBust: true });
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `room_qr_code.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      toast.success("QR code downloaded successfully");
    } catch (err) {
      console.error("Download error:", err);
      toast.error("Failed to download QR code");
    }
  };
  const [supervisorCount, setSupervisorCount] = useState(0);
  const [employeeCount, setEmployeeCount] = useState(0);

  const getEmployees = async () => {
    try {
      const [supervisorRes, employeeRes] = await Promise.all([
        apiHelper("GET", "profiles/count?role=housekeepingEmployees", {}, null),
        apiHelper("GET", "profiles/count?role=rooms", {}, null),
      ]);

      if (supervisorRes.response) {
        setSupervisorCount(supervisorRes.response.data.data.global.housekeepingEmployees);
      } else {
        toast.error("Failed to fetch supervisor count.");
      }

      if (employeeRes.response) {
        setEmployeeCount(employeeRes.response.data.data.global.rooms);
      } else {
        toast.error("Failed to fetch employee count.");
      }
    } catch (error) {
      toast.error("Error fetching profile counts.");
    }
  };
  useEffect(() => {
    getEmployees();
  }, []);
  return (
    <DashboardLayout>
      <div className="homePage">
        <div className="d_flexBetween usersHead">
          {/* <div style={{ display: "flex", gap: "10px" }}>
            <Employes
              image={images.user2}
              name="150"
              desc="Housekeeping Staff"
            />
            <Employes image={images.room} name="150" desc="Total Rooms" />
          </div> */}

          <div style={{ display: "flex", gap: "10px" }}>
            <Employes
              image={images.user2}
              name={supervisorCount}
              desc="Housekeeping Staff"
            />
            <Employes
              image={images.room}
              name={employeeCount}
              desc="Total Rooms"
            />
          </div>
          <Button className="cta mt-2" onClick={nextPage4}>
            <Image src={images.add} alt="Go Back" />
            Create Task
          </Button>
        </div>
        <Schedule hasTasks={false} />
        <div className="bg my-3">
          <ListingTable
            heading={"Rooms"}
            showSearch={true}
            onRowClick={nextPage}
            buttonText="Add Room"
            buttonRoute="/house-keeping/add-room"
            onSearchChange={handleSearchChange}
            columns={employeeColumns}
            data={search.trim() ? filteredEmployees : employees}
          />
          <div className="text-center mt-3">
            <Button
              variant="link"
              onClick={nextLink}
              style={{ color: "#d04023" }}
            >
              View Details
            </Button>
          </div>
        </div>
        <div className="bg">
          <ListingTable
            heading="Housekeeping Staff"
            columns={employeeColumns2}
            data={search2.trim() ? filteredEmployees2 : employees2 }
            showButton={false}
            showSearch={true}
            onRowClick={nextPage6}
            onSearchChange={handleSearchChangeSec}
            // onSearchChange={fetchSearchResults}
          />
          <div className="text-center mt-3">
            <Button
              variant="link"
              onClick={nextLink2}
              style={{ color: "#d04023" }}
            >
              View Details
            </Button>
          </div>
        </div>
      </div>

      <GlobalModal
        isOpen={modalOpen}
        onClose={toggleModal}
        closeBtn={false}
        modalBodyClass="remove-modal-main"
      >
        <div className="remove-modal">
          <h5>Remove Room</h5>
          <p>Are you sure you want to remove this Room?</p>
          <div>
            <button onClick={toggleModal}>Cancel</button>
            <button onClick={handleDelete}>Remove</button>
          </div>
        </div>
      </GlobalModal>

      {/* QR Code Modal */}
      <GlobalModal
        isOpen={qrModalOpen}
        onClose={() => setQrModalOpen(false)}
        closeBtn={true}
        modalBodyClass="remove-modal-main"
      >
        <div className="remove-modal qrModal">
          {qrImage && (
            <>
              <h4 className="mb-3">QR Code Preview</h4>
              <div ref={qrRef} className="qrCodePreview mb-3">
                <QRCode value={qrImage} size={200} />
              </div>
              <Button
                className="cta"
                onClick={() => setTimeout(handleDownload, 100)}
              >
                Download
              </Button>
            </>
          )}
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

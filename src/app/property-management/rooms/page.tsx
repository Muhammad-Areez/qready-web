"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import ListingTable from "@/app/component/ListingTable";
import Link from "next/link";
import images from "../../../../public/assets/images";
import Image from "next/image";
import { useEffect, useState, useMemo, useRef } from "react";
import GlobalModal from "@/app/component/GlobalModal";
import { toast } from "react-toastify";
import { apiHelper } from "../../../../services";
import debounce from "lodash/debounce";
import QRCode from "react-qr-code";
import { Button } from "react-bootstrap";
import { toPng } from "html-to-image";
import { useParams } from "next/navigation";
import { Pagination } from "@mui/material";
import moment from "moment";

export default function Rooms() {
  const [modalOpen, setModalOpen] = useState(false);
  const [roomData, setRoomData] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [modalOpen2, setModalOpen2] = useState(false);
  const router = useRouter();
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [qrCode, setQrCode] = useState("");
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [qrImage, setQrImage] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [search, setSearch] = useState("");

  const qrRef = useRef(null);
  const qrCodeOnlyRef = useRef(null);
  const params = useParams();
  const id = params.id;
  const openQrModal = (e, qrCodeValue) => {
    e.stopPropagation();
    setQrImage(qrCodeValue); // set the QR code string
    setQrModalOpen(true); // open QR modal
  };

  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };

  const openSecondModal = () => {
    setModalOpen(false);
    setModalOpen2(true);
  };

  const closeSecondModal = () => {
    setModalOpen2(false);
  };
  const nextPage = (item) => {
    router.push(`/property-management/room-profile?id=${item._id}`);
  };

  const employeeColumns = [
    { key: "createdAt", label: "Room Added Date" },

    { key: "roomNumber", label: "Room Number" },
    { key: "roomName", label: "Room Name" },
    { key: "roomType", label: "Room Type" },
    { key: "location", label: "Location" },
    { key: "floorNumber", label: "Floor Number" },
    { key: "link", label: "Qr Code" },
    { key: "actions", label: "Actions" },
  ];
  const formatData = (data: any) =>
    data.results.map((item: any) => ({
      _id: item._id,
      // createdAt: item.createdAt,
      createdAt: moment(item.createdAt).format("DD/MM/YYYY"),
      roomNumber: item.roomNumber,
      roomName: item.roomName,
      roomType: item.roomType,
      location: item.location,
      floorNumber: item.floorNumber,
      occupancyStatus: item.occupancyStatus,

      link: (
        <button
          className="view-qr-btn"
          onClick={(e) => openQrModal(e, item.qrCode)}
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
        <div className="deleteId">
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

  const EmployeesData = async () => {
    const { response, error } = await apiHelper("GET", "rooms", {}, null);
    if (response) {
      const results = response.data?.data || [];
      setEmployees(formatData(results));
      setFilteredEmployees(formatData(results));
    } else {
      setEmployees([]);
      setFilteredEmployees([]);
      toast.error("Failed to fetch employees.");
    }
  };

  // Fetch search results
  const fetchEmployees = async (keyword = "", page = 1) => {
    const { response, error } = await apiHelper(
      "GET",
      `employee/search?keyword=${keyword}&page=${page}`,
      {},
      null
    );
    if (response) {
      const { results, totalPages } = response.data?.data || {};
      setEmployees(formatData(results) || []);
      setFilteredEmployees(formatData(results) || []);
      setTotalPages(totalPages || 1);
      setLoading(false);
    } else {
      console.log(error);
      setEmployees([]);
      setFilteredEmployees([]);
      setTotalPages(1);
      setLoading(false);
    }
  };

  const handleSearchChange = (e) => {
    const keyword = e.target.value;
    setSearch(keyword);

    if (keyword.trim() === "") {
      setFilteredEmployees(employees);
    } else {
      console.log("employees", employees);
      const filtered = employees.filter(
        (emp) =>
          (emp.roomName &&
            emp.roomName.toLowerCase().includes(keyword.toLowerCase())) ||
          (emp.roomNumber && emp.roomNumber.toString().includes(keyword)) ||
          (emp.roomType &&
            emp.roomType.toLowerCase().includes(keyword.toLowerCase())) ||
          (emp.location &&
            emp.location.toLowerCase().includes(keyword.toLowerCase()))
      );
      setFilteredEmployees(filtered);
    }
  };

  const handlePageChange = (event, newPage) => {
    setCurrentPage(newPage);
    setSearch(""); // reset search on page change
    fetchEmployees(newPage);
  };

  const handleEdit = (e, id) => {
    e.stopPropagation();
    router.push(`/property-management/edit-room?id=${id}`);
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
      toast.success("Employee deleted successfully");
      EmployeesData();
      toggleModal();
    } else {
      toast.error(error?.data?.message || "Failed to delete employee");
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

  useEffect(() => {
    fetchEmployees(currentPage);
  }, []);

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
  return (
    <DashboardLayout>
      <div className="homePage bg">
        <ListingTable
          heading={"Rooms"}
          showSearch={true}
          buttonText={"Download QR Codes"}
          buttonRoute={"/property-management/qr-codes"}
          onRowClick={nextPage}
          // buttonText="Add Room"
          // buttonRoute="/property-management/qr-codes"
          onSearchChange={handleSearchChange}
          columns={employeeColumns}
          data={filteredEmployees}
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
      </div>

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
        isOpen={modalOpen}
        onClose={toggleModal}
        closeBtn={false}
        modalBodyClass="remove-modal-main"
      >
        <div className="remove-modal">
          <h5>Remove Room</h5>
          <p>Are you sure you want to remove this room?</p>
          <div>
            <button onClick={toggleModal}>Cancel</button>
            <button onClick={handleDelete}>Remove</button>
          </div>
        </div>
      </GlobalModal>
    </DashboardLayout>
  );
}

"use client";

import "bootstrap/dist/css/bootstrap.min.css";
import Image from "next/image";
import DashboardLayout from "@/app/component/DashboardLayout";
import Back from "@/app/component/Back";
import images from "../../../../public/assets/images";
import { useRouter , useParams} from "next/navigation";
import { Button } from "react-bootstrap";
import GlobalModal from "@/app/component/GlobalModal";
import { useEffect, useState, useMemo, useRef } from "react";
import ListingTable from "@/app/component/ListingTable";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import debounce from "lodash/debounce";
import QRCode from "react-qr-code";
import { toPng } from "html-to-image";
import Pagination from "@mui/material/Pagination";
import moment from "moment";

export default function Rooms() {
  const router = useRouter();
  const params = useParams();
  const id = params.id;
  const [modalOpen, setModalOpen] = useState(false);
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [qrImage, setQrImage] = useState("");
  const [employees, setEmployees] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const qrRef = useRef(null);

  const employeeColumns = [
    { key: "rdate", label: "Room Added Date" },
    {
      key: "rnumber",
      label: "Room Number"
    },
    { key: "rname", label: "Room Name" },
    {
      key: "rtype",
      label: "Room Type"
    },
    { key: "fnumber", label: "Floor Number" },
    { key: "link", label: "QR Code" },
    { key: "actions", label: "Actions" },
  ];

  const formatData = (data) =>
    data.results.map((item) => ({
      _id: item._id,

      rdate: moment(item.createdAt).format("DD/MM/YYYY hh:mm A"),
      rnumber: item.roomNumber,
      rname: item.roomName,
      rtype: item.roomType,
      fnumber: item.floorNumber,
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

  const EmployeesData = async () => {
    const { response, error } = await apiHelper("GET", "rooms", {}, null);
    if (response) {
      const results = response.data?.data || [];
      setEmployees(formatData(results));
    } else {
      setEmployees([]);
      toast.error("Failed to fetch employees.");
    }
  };

  const handleEdit = (e, id) => {
    e.stopPropagation();
    router.push(`/house-keeping/edit-room?id=${id}`);
  };

  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };

  const openDeleteModal = (e, id) => {
    e.stopPropagation();
    setSelectedId(id);
    toggleModal();
  };

  const handleDelete = async () => {
    if (!selectedId) return;
    const { response, error } = await apiHelper(
      "DELETE",
      `rooms/${selectedId}`,
      {},
      null
    );
    if (!error && response?.data) {
      toast.success("Room deleted successfully");
      EmployeesData();
      toggleModal();
    } else {
      toast.error(error?.data?.message || "Failed to delete room");
    }
  };

  const openQrModal = (e, qrCodeValue) => {
    e.stopPropagation();
    setQrImage(qrCodeValue);
    setQrModalOpen(true);
  };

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

  const handleSearchChange = (e) => {
    const keyword = e.target.value;
    setSearch(keyword);
    console.log(keyword)
    console.log()

    if (keyword.trim() === "") {
      setEmployees(employees);
    } else {
      console.log('employees', employees)
      const filtered = employees.filter((emp) =>
  
        (emp.rnumber && emp.rnumber.toString().includes(keyword)) ||
        (emp.rtype && emp.rtype.toLowerCase().includes(keyword.toLowerCase())) ||
        (emp.location && emp.location.toLowerCase().includes(keyword.toLowerCase()))
      );
      setEmployees(filtered);
    }
  };

  const handlePageChange = (event, newPage) => {
    setCurrentPage(newPage);
    setSearch("");
    EmployeesData(newPage);
  };

  useEffect(() => {
    EmployeesData();
  }, []);
 const nextPage = (item) => {
    router.push(`/house-keeping/room-profile?id=${item._id}`);
  };

  return (
    <DashboardLayout>
      <div className="bg">
        <Back title={"Back to Dashboard"} />
        <ListingTable
          heading={"Rooms List"}
          showSearch={true}
            onRowClick={nextPage}
          buttonText={"Download QR Codes"}
          buttonRoute={"/house-keeping/qr-codes"}
          onSearchChange={handleSearchChange}
          columns={employeeColumns}
          data={employees}
          showButton2={true}
          buttonText2={"Add Room"}
          buttonRoute2={"/house-keeping/add-room"}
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
          <p>Are you sure you want to remove this Room?</p>
          <div>
            <button onClick={toggleModal}>Cancel</button>
            <button onClick={handleDelete}>Remove</button>
          </div>
        </div>
      </GlobalModal>
    </DashboardLayout>
  );
}

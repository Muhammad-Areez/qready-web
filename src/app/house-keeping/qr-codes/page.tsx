"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import Back from "@/app/component/Back";
import QrCodesTable from "@/app/component/QrCodesTable";
import { Button } from "react-bootstrap";
import Image from "next/image";
import images from "../../../../public/assets/images";
import GlobalModal from "@/app/component/GlobalModal";
import { useEffect, useState, useMemo, useRef } from "react";
import Link from "next/link";
import ListingTable from "@/app/component/ListingTable";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import debounce from "lodash/debounce";
import QRCode from "react-qr-code";
import { toPng } from "html-to-image";

export default function QrCodes() {
  const router = useRouter();
  const nextPage = () => {
    router.push("/property-management/room-profile");
  };

  const [search, setSearch] = useState("");
  const [qrCode, setQrCode] = useState("");
  const [employees, setEmployees] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [qrModalOpen, setQrModalOpen] = useState(false);
  const [unFilteredEmp, setUnFilteredEmp] = useState([]);
  const [qrImage, setQrImage] = useState("");
  const qrRef = useRef(null);
  const qrCodeOnlyRef = useRef(null);
  const handleEditClick = (event) => {
    event.stopPropagation(); // Stops the row click event
    router.push("/house-keeping/edit-Roomprofile");
  };
  const toggleModal = () => {
    e.stopPropagation();

    setModalOpen((prev) => !prev);
  };
  const openQrModal = (e, qrCodeValue) => {
    e.stopPropagation();
    setQrImage(qrCodeValue);
    setQrModalOpen(true);
  };
  const employeeColumns = [
    {
      key: "displayRnumber", // not "rnumber"
      label: "Room Number",
    },
    { key: "rdate", label: "Room Added Date" },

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
    // { key: "actions", label: "Actions" },
  ];
  const formatData = (data: any) =>
    data.results.map((item: any) => ({
      rnumber: item.roomNumber,
      rdate: item.createdAt,
      rname: item.roomName,
      rtype: item.roomType,
      fnumber: item.roomNumber,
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
      // actions: (
      //   <div className="deleteId">
      //     <button
      //       onClick={(e) => {
      //         e.stopPropagation();
      //         openDeleteModal(e, item._id);
      //       }}
      //       className="actionBtn"
      //     >
      //       <Image src={images.delete} alt="Delete" width={20} height={20} />
      //     </button>
      //     <button
      //       className="actionBtn"
      //       onClick={(e) => handleEdit(e, item._id)}
      //     >
      //       <Image src={images.edit} alt="Edit" width={20} height={20} />
      //     </button>
      //   </div>
      // ),
    }));

  const EmployeesData = async () => {
    const { response, error } = await apiHelper("GET", "rooms", {}, null);
    if (response) {
      const results = response.data?.data || [];
      setEmployees(formatData(results));
      setUnFilteredEmp(formatData(results));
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
      // setEmployees(response.data);
      setEmployees(formatData({ results: response.data }));
    } else {
      console.log(error);
      toast.error(error);
    }
  };

  const debouncedSearch = useMemo(() => debounce(fetchEmployees, 500), []);

  // const handleSearchChange = (e) => {
  //   const keyword = e.target.value;
  //   setSearch(keyword);

  //   if (keyword.trim() !== "") {
  //     debouncedSearch(keyword);
  //   } else {
  //     EmployeesData();
  //   }
  // };
  const handleSearchChange = (e) => {
    const keyword = e.target.value;
    setSearch(keyword);
    console.log("keyword:", keyword);

    if (keyword.trim() === "") {
      setEmployees(unFilteredEmp);
      // console.log('employees', employees)
    } else {
      console.log("employees", employees);
      const filtered = employees.filter(
        (emp: any) =>
          (emp.rname &&
            emp.rname.toLowerCase().includes(keyword.toLowerCase())) ||
          (emp.rtype && emp.rtype.toLowerCase().includes(keyword.toLowerCase()))
      );
      setEmployees(filtered);
      // console.log(filtered)
    }
  };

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
      e.stopPropagation();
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
  useEffect(() => {
    EmployeesData();
  }, []);
  return (
    <DashboardLayout>
      <div className="homePage bg">
        <Back title={"Back to Room List"} />
        <div className="headingSec d_flexBetween">
          <h2 className="heading my-3">Rooms QR Codes</h2>
          {/* <Button className="cta">
            Rooms QR Codes
          </Button> */}
        </div>

        <div className="searchField mb-3">
          <Image src={images.searchIcon} alt="Search" />
          <input
            type="search"
            placeholder="Search here"
            value={search}
            onChange={handleSearchChange}
          />
        </div>

        <QrCodesTable
          columns={employeeColumns}
          data={employees}
          rawData={unFilteredEmp}
        />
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
    </DashboardLayout>
  );
}

"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import ListingTable from "@/app/component/ListingTable";
import Image from "next/image";
import images from "../../../../public/assets/images";
import { useState, useEffect } from "react";
import GlobalModal from "@/app/component/GlobalModal";
import Tabs from "@/app/component/Tabs";
import "react-calendar/dist/Calendar.css";
import { format } from "date-fns";
import Calendar from "react-calendar";
import { toast } from "react-toastify";
import { apiHelper } from "../../../../services";
import { Pagination } from "@mui/material";
import moment from "moment";

export default function Reports() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [employeesData2, setEmployeesData2] = useState([]);
  const [search, setSearch] = useState("");
  const [roomPage, setRoomPage] = useState(1);
  const [totalPagesRoom, setTotalPagesRoom] = useState(1);
  const [allEmployeesData2, setAllEmployeesData2] = useState([]);

  const formatData = (records) => {
    return records.map((item) => ({
      _id: item._id,
      cleaningDate: item?.cleaningDate ? moment(item.cleaningDate).format("DD/MM/YYYY hh:mm A") : "-",
      roomNumber: item?.roomId?.roomNumber || "-",
      roomName: item?.roomId?.roomName || "-",
      roomType: item?.roomId?.roomType || "-",
      floorNumber: item?.roomId?.floorNumber || "-",
      lastHousekeeper: item?.lastHousekeeper || "-",
      numberOfCleanings: item?.numberOfCleanings || "-",
      checkInDate: item?.checkInDate || "-",
      checkOutDate: item?.checkOutDate || "-",
      taskName: item?.taskName || "-",
      taskType: item?.taskType || "-",
      description: item?.description || "-",
      status: item?.status || "-",
      deferredReason: item?.deferredReason || "-",
      deferredUntil: item?.deferredUntil || "-",
      reportedBy: item?.reportedBy || "-",
      deferredBy: item?.deferredBy || "-",
      taskResumeDate: item?.taskResumeDate || "-",
      taskResumeTime: item?.taskResumeTime || "-",
    }));
  };

  const handleSearchChange = (e) => {
    const keyword = e.target.value;
    setSearch(keyword);

    if (keyword.trim() === "") {
      setEmployeesData2(allEmployeesData2);
      return;
    }

    const keywordLower = keyword.toLowerCase();

    const filteredRooms = allEmployeesData2.filter((emp) =>
      Object.values(emp).some((value) =>
        String(value).toLowerCase().includes(keywordLower)
      )
    );

    setEmployeesData2(filteredRooms);
  };

  const toggleModal = () => setModalOpen((prev) => !prev);

  const nextPage = (id) => {
    router.push(`/house-keeping/room-dailyTask?id=${id._id}`);
  };

  const fetchReports = async (page = 1) => {
    const { response, error } = await apiHelper(
      "GET",
      `reports?reportType=room-report&page=${page}`,
      {},
      null
    );

    if (response) {
      const records = response.data?.data?.results || [];
      const formatted = formatData(records);
      setEmployeesData2(formatted);
      setAllEmployeesData2(formatted);
      setTotalPagesRoom(response.data?.data?.totalPages || 1);
    } else {
      toast.error("Failed to fetch Reports");
    }
  };

  const handleRoomPageChange = (event, newPage) => {
    setRoomPage(newPage);
    fetchReports(newPage);
  };

  useEffect(() => {
    fetchReports(roomPage);
  }, [roomPage]);

  const employeeColumns2 = [
    { key: "cleaningDate", label: "Last Cleaning Date" },
    {
      key: "roomNumber",
      label: (
        <select>
          <option>Room Number</option>
          <option>1</option>
          <option>2</option>
        </select>
      ),
    },
    { key: "roomName", label: "Room Name" },
    {
      key: "roomType",
      label: (
        <select>
          <option>Room Type</option>
          <option>1</option>
          <option>2</option>
        </select>
      ),
    },
    {
      key: "floorNumber",
      label: (
        <select>
          <option>Floor Number</option>
          <option>1</option>
          <option>2</option>
        </select>
      ),
    },
    { key: "lastHousekeeper", label: "Last Housekeeper" },
    { key: "numberOfCleanings", label: "Number of Cleanings" },
    { key: "checkInDate", label: "Check-In Date" },
    { key: "checkOutDate", label: "Check-Out Date" },
  ];

  const tabsData = [
    {
      label: "Room Report",
      content: (
        <>
          <ListingTable
            heading={false}
            columns={employeeColumns2}
            data={employeesData2}
            onRowClick={nextPage}
            showButton={false}
          />
          <div className="d-flex justify-content-between align-items-center mt-3">
            <span>
              Page {roomPage} of {totalPagesRoom}
            </span>
            <Pagination
              count={totalPagesRoom}
              page={roomPage}
              onChange={handleRoomPageChange}
              color="primary"
              variant="outlined"
              shape="rounded"
            />
          </div>
        </>
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div className="bg">
        <h2 className="heading my-3">Cleanliness Report</h2>
        <div className="searchField">
          <Image src={images.searchIcon} alt="Search" />
          <input
            type="search"
            placeholder="Search reports here"
            value={search}
            onChange={handleSearchChange}
          />
        </div>
        <Tabs
          tabsData={tabsData}
          showFilterOptions={true}
          filterOptions={["24 hours", "Last 7 days", "Monthly", "Select Date"]}
          onFilterSelect={(filter) => {
            if (filter === "Select Date") {
              toggleModal();
            }
          }}
        />
      </div>
      <GlobalModal
        isOpen={modalOpen}
        onClose={toggleModal}
        closeBtn={true}
        modalBodyClass="calendar-modal-main"
      >
        <div className="calendar-modal">
          <div className="left-panel">
            <p className="day">{format(selectedDate, "EEEE")}</p>
            <h1 className="date">{format(selectedDate, "d")}</h1>
            <p className="month">{format(selectedDate, "MMMM")}</p>
          </div>
          <div className="right-panel">
            <h3>Select Date</h3>
            <Calendar
              onChange={(date) => setSelectedDate(date)}
              value={selectedDate}
              className="calendar-main"
            />
            <button className="save-btn" onClick={toggleModal}>
              Save
            </button>
          </div>
        </div>
      </GlobalModal>
    </DashboardLayout>
  );
}

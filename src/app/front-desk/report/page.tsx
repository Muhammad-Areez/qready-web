"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import ListingTable from "@/app/component/ListingTable";
import Image from "next/image";
import images from "../../../../public/assets/images";
import { useState, useEffect, useMemo } from "react";
import GlobalModal from "@/app/component/GlobalModal";
import Tabs from "@/app/component/Tabs";
import "react-calendar/dist/Calendar.css";
import { format } from "date-fns";
import Calendar from "react-calendar";
import { debounce } from "lodash";
import { toast } from "react-toastify";
import { apiHelper } from "../../../../services";
import { Pagination } from "@mui/material";

export default function Reports() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [employees, setEmployees] = useState([]);
  const [employeesData2, setEmployeesData2] = useState([]);
  const [search, setSearch] = useState("");
  const [filteredEmployees, setFilteredEmployees] = useState([]);

  const [equipmentPage, setEquipmentPage] = useState(1);
  const [roomPage, setRoomPage] = useState(1);
  const [totalPagesEquipment, setTotalPagesEquipment] = useState(1);
  const [totalPagesRoom, setTotalPagesRoom] = useState(1);
  const [allEmployees, setAllEmployees] = useState([]);
  const [allEmployeesData2, setAllEmployeesData2] = useState([]);
  const [dateFilter, setDateFilter] = useState('')
  const [priority, setPriority] = useState(true);
  const [normal, setNormal] = useState(false);
  const [hours, setHours] = useState(false);
  const [sevenDays, setSevenDays] = useState(false);
  const [monthly, setMonthly] = useState(false);

  const formatData = (records:any, reportType:any) => {
    return records.map((item:any) => {
      if (reportType === "equipment-report") {
        return {
          _id: item._id,
          cleaningDate: item?.cleaningDate || "-",
          equipmentType: item?.equipmentId?.equipmentType || "-",
          equipmentName: item?.equipmentId?.equipmentName || "-",
          equipmentId: item?.equipmentId?.equipmentId || "-",
          location: item?.equipmentId?.location || "-",
          lastIssueReported: item?.lastIssueReported || "-",
          taskType: item?.taskType || "-",
          status: item?.equipmentId?.status || "-",
          lastIssueReportedBy: item?.lastIssueReportedBy || "-",
          lastIssueSolvedBy: item?.lastIssueSolvedBy || "-",
          totalIssuesReported: item?.totalIssuesReported || "-",
          deferralTime: item?.deferredUntil || "-",
          deferralReason: item?.deferredReason || "-",
          taskResumeDate: item?.createdAt || "-",
          taskResumeTime: item?.updatedAt || "-",
        };
      } else {
        return {
          _id: item._id,
          cleaningDate: item?.cleaningDate || "-",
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
        };
      }
    });
  };

  const handleSearchChange = (e:any) => {
    const keyword = e.target.value;
    setSearch(keyword);

    if (keyword.trim() === "") {
      setEmployees(allEmployees); // Reset to full list
      setEmployeesData2(allEmployeesData2); // Reset to full list
      return;
    }

    const keywordLower = keyword.toLowerCase();

    const filteredEquipment = allEmployees.filter((emp) =>
      Object.values(emp).some((value) =>
        String(value).toLowerCase().includes(keywordLower)
      )
    );

    const filteredRooms = allEmployeesData2.filter((emp) =>
      Object.values(emp).some((value) =>
        String(value).toLowerCase().includes(keywordLower)
      )
    );

    setEmployees(filteredEquipment);
    setEmployeesData2(filteredRooms);
  };

  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };

  const nextPage = (id) => {
    router.push(`/front-desk/room-dailyTask?id=${id._id}`);
  };
  const nextPage2 = (id) => {
    router.push(`/front-desk/dailyTask?id=${id._id}`);
  };

    const fetchReports = async (reportType = "equipment-report", page = 1) => {
  const { response, error } = await apiHelper(
    "GET",
    `reports?reportType=${reportType}&page=${page}${dateFilter}`,
    {},
    null
  );


    if (response) {
      const records = response.data?.data?.results || [];
      const formatted = formatData(records, reportType);
      const totalPages = response.data?.data?.totalPages || 1;

      if (reportType === "equipment-report") {
        setEmployees(formatted);
        setAllEmployees(formatted);
        setTotalPagesEquipment(totalPages);
      } else {
        setEmployeesData2(formatted);
        setAllEmployeesData2(formatted);
        setTotalPagesRoom(totalPages);
      }
    } else {
      toast.error("Failed to fetch Reports");
      setEmployeesData2([])
      setEmployees([])
    }
  };

  const handleEquipmentPageChange = (event, newPage) => {
    setEquipmentPage(newPage);
    fetchReports("equipment-report", newPage);
  };

  const handleRoomPageChange = (event, newPage) => {
    setRoomPage(newPage);
    fetchReports("room-report", newPage);
  };

  const fetchSearchResults = async (keyword = "") => {
    const { response, error } = await apiHelper(
      "GET",
      `employee/search?keyword=${keyword}`,
      {},
      null
    );
    if (!error && Array.isArray(response?.data?.results)) {
      setEmployees(formatData(response?.data?.results, "equipment-report"));
    } else {
      toast.error("Search failed.");
    }
  };

  const debouncedSearch = useMemo(() => debounce(fetchSearchResults, 500), []);

  // const handleSearchChange = (e) => {
  //   const keyword = e.target.value;
  //   setSearch(keyword);
  //   if (keyword.trim()) {
  //     debouncedSearch(keyword);
  //   } else {
  //     fetchReports("equipment-report", equipmentPage);
  //     fetchReports("room-report", roomPage);
  //   }
  // };

  // useEffect(() => {
  //   fetchReports("equipment-report", equipmentPage);
  //   fetchReports("room-report", roomPage);

  // }, [equipmentPage, roomPage]);

  // useEffect(() => {
  //   fetchReports();
  // }, [priority, normal, hours, sevenDays, monthly, dateFilter]);
  
  useEffect(() => {
    fetchReports("equipment-report", equipmentPage);
    fetchReports("room-report", roomPage);
  }, [equipmentPage, roomPage, priority, normal, hours, sevenDays, monthly, dateFilter]);

  
  const employeeColumns = [
    { key: "cleaningDate", label: "Last Cleaning Date" },
    {
      key: "equipmentType",
      label: (
        <select>
          <option>Equipment Type</option>
          <option>Boiler</option>
          <option>Pumps</option>
        </select>
      ),
    },
    { key: "equipmentName", label: "Equipment Name" },
    { key: "equipmentId", label: "Equipment ID" },
    { key: "location", label: "Location" },
    { key: "status", label: "Status" },
    { key: "lastIssueReported", label: "Last Issue Reported" },
    { key: "lastIssueReportedBy", label: "Last Reported By" },
    { key: "lastIssueSolvedBy", label: "Last Resolved By" },
    { key: "totalIssuesReported", label: "Total Issue Reported" },
  ];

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
    {
      label: "Equipment Report",
      content: (
        <>
          <ListingTable
            heading={false}
            columns={employeeColumns}
            data={employees}
            onRowClick={nextPage2}
            showButton={false}
          />
          <div className="d-flex justify-content-between align-items-center mt-3">
            <span>
              Page {equipmentPage} of {totalPagesEquipment}
            </span>
            <Pagination
              count={totalPagesEquipment}
              page={equipmentPage}
              onChange={handleEquipmentPageChange}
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
        {/* <Tabs
          tabsData={tabsData}
          showFilterOptions={true}
          filterOptions={["24 hours", "Last 7 days", "Monthly", "Select Date"]}
          onFilterSelect={(filter) => {
            if (filter === "Select Date") {
              toggleModal();
            }
          }}
        /> */}
         <Tabs
          tabsData={tabsData}
          showFilterOptions={true}
          filterOptions={["24 hours", "Last 7 days", "Monthly", "Select Date"]}
          onFilterSelect={(filter) => {
            if (filter === "24 hours") {
              setDateFilter('&twentyFourHours=true')
            } else if (filter === "Last 7 days") {
              setDateFilter('&lastSevenDays=true')
            } else if (filter === "Monthly") {
              setDateFilter('&monthly=true')
            } else if (filter === "Select Date") {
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

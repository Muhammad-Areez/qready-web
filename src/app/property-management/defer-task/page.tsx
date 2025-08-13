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
import moment from "moment";

export default function DeferTasks() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [employees, setEmployees] = useState([]);
  const [employeesData2, setEmployeesData2] = useState([]);
  const [currentPageEng, setCurrentPageEng] = useState(1);
  const [totalPagesEng, setTotalPagesEng] = useState(1);
  const [currentPageHouse, setCurrentPageHouse] = useState(1);
  const [totalPagesHouse, setTotalPagesHouse] = useState(1);
  const itemsPerPage = 10;

  const [search, setSearch] = useState("");

  const formatData = (records, taskType) => {
    return records.map((item) => {
      if (taskType === "engineering") {
        return {
          _id: item._id,
          taskName: item?.taskName || "-",
          type: item?.type || "-",
          priority: item?.priority || "-",
          status: item?.status || "-",
          category: item?.category || "-",
          description: item?.description || "-",
          // deferralTime: item?.deferredUntil || "-",
          deferralTime: item?.deferredUntil ? moment(item.deferredUntil).format("DD/MM/YYYY, hh:mm A") : "-",
          deferralReason: item?.deferredReason || "-",
          // taskResumeDate: item?.createdAt || "-",
          // taskResumeTime: item?.updatedAt || "-",
          taskResumeDate: item?.createdAt
            ? moment(item.createdAt).format("DD/MM/YYYY")
            : "-",
          taskResumeTime: item?.updatedAt
            ? moment(item.updatedAt).format("hh:mm A")
            : "-",
        };
      } else {
        // housekeeping
        return {
          _id: item._id,
          roomNumber: item?.roomNumber || "-",
          roomName: item?.roomName || "-",
          roomType: item?.roomType || "-",
          floorNumber: item?.floorNumber || "-",
          taskName: item?.taskName || "-",
          type: item?.type || "-",
          priority: item?.priority || "-",
          status: item?.status || "-",
          category: item?.category || "-",
          description: item?.description || "-",
          deferralTime: item?.deferredUntil || "-",
          deferralReason: item?.deferredReason || "-",
          taskResumeDate: item?.createdAt || "-",
          taskResumeTime: item?.updatedAt || "-",
        };
      }
    });
  };

  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };

  // Navigate to detail pages
  const nextPage = (id) => {
    router.push(`/property-management/taskDetails?id=${id._id}`);
  };
  const nextPage2 = (id) => {
    router.push(`/property-management/defered-taskDetails?id=${id._id}`);
  };

  // Fetch deferred tasks with pagination and totalPages
  const fetchDeferredTasks = async (taskType, page = 1) => {
    try {
      const { response, error } = await apiHelper(
        "GET",
        `deffer/tasks?taskType=${taskType}&page=${page}`,
        {},
        null
      );

      if (response) {
        const records = response.data?.data.results || [];
        const totalPages = response.data?.data.totalPages || 1;
        const formatted = formatData(records, taskType);

        if (taskType === "engineering") {
          setEmployees(formatted);
          setTotalPagesEng(totalPages);
        } else {
          setEmployeesData2(formatted);
          setTotalPagesHouse(totalPages);
        }
      } else {
        toast.error("Failed to fetch deferred tasks.");
      }
    } catch (error) {
      toast.error("Something went wrong.");
    }
  };

  const handleSearchChange = (e) => {
    const keyword = e.target.value;
    setSearch(keyword);

    if (keyword.trim() === "") {
      fetchDeferredTasks("engineering", currentPageEng);
      fetchDeferredTasks("housekeeping", currentPageHouse);
    } else {
      const keywordLower = keyword.toLowerCase();

      const filteredEngineering = employees.filter(
        (task) =>
          (task.taskName &&
            task.taskName.toLowerCase().includes(keywordLower)) ||
          (task.type && task.type.toLowerCase().includes(keywordLower)) ||
          (task.priority &&
            task.priority.toLowerCase().includes(keywordLower)) ||
          (task.status && task.status.toLowerCase().includes(keywordLower)) ||
          (task.category &&
            task.category.toLowerCase().includes(keywordLower)) ||
          (task.description &&
            task.description.toLowerCase().includes(keywordLower))
      );

      const filteredHousekeeping = employeesData2.filter(
        (task) =>
          (task.roomName &&
            task.roomName.toLowerCase().includes(keywordLower)) ||
          (task.roomType &&
            task.roomType.toLowerCase().includes(keywordLower)) ||
          (task.taskName &&
            task.taskName.toLowerCase().includes(keywordLower)) ||
          (task.type && task.type.toLowerCase().includes(keywordLower)) ||
          (task.priority &&
            task.priority.toLowerCase().includes(keywordLower)) ||
          (task.status && task.status.toLowerCase().includes(keywordLower)) ||
          (task.category &&
            task.category.toLowerCase().includes(keywordLower)) ||
          (task.description &&
            task.description.toLowerCase().includes(keywordLower))
      );

      setEmployees(filteredEngineering);
      setEmployeesData2(filteredHousekeeping);
    }
  };

  // Pagination handlers
  const handlePageChangeEng = (event, newPage) => {
    setCurrentPageEng(newPage);
    fetchDeferredTasks("engineering", newPage);
  };

  const handlePageChangeHouse = (event, newPage) => {
    setCurrentPageHouse(newPage);
    fetchDeferredTasks("housekeeping", newPage);
  };

  useEffect(() => {
    fetchDeferredTasks("engineering", currentPageEng);
    fetchDeferredTasks("housekeeping", currentPageHouse);
  }, []);

  const employeeColumns = [
    { key: "taskName", label: "Task Name" },
    { key: "type", label: "Task Type" },
    { key: "priority", label: "Task Priority" },
    { key: "status", label: "Status" },
    { key: "category", label: "Category" },
    { key: "description", label: "Task Description" },
    { key: "deferralTime", label: "Deferral Time" },
    { key: "deferralReason", label: "Deferral Reason" },
    { key: "taskResumeDate", label: "Task Resume Date" },
    { key: "taskResumeTime", label: "Task Resume Time" },
  ];

  const employeeColumns2 = [
    { key: "taskName", label: "Task Name" },
    { key: "roomName", label: "Room Name" },
    { key: "roomType", label: "Room Type" },
    { key: "floorNumber", label: "Floor No." },
    { key: "type", label: "Task Type" },
    { key: "priority", label: "Task Priority" },
    { key: "status", label: "Status" },
    { key: "category", label: "Category" },
    { key: "description", label: "Task Description" },
    { key: "deferralTime", label: "Deferral Time" },
    { key: "deferralReason", label: "Deferral Reason" },
    { key: "taskResumeDate", label: "Task Resume Date" },
    { key: "taskResumeTime", label: "Task Resume Time" },
  ];

  const tabsData = [
    {
      label: "Equipment Tasks",
      onClick: () => fetchDeferredTasks("engineering", currentPageEng),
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
              Page {currentPageEng} of {totalPagesEng}
            </span>
            <Pagination
              count={totalPagesEng}
              page={currentPageEng}
              onChange={handlePageChangeEng}
              color="primary"
              variant="outlined"
              shape="rounded"
            />
          </div>
        </>
      ),
    },
    {
      label: "Room Tasks",
      onClick: () => fetchDeferredTasks("housekeeping", currentPageHouse),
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
              Page {currentPageHouse} of {totalPagesHouse}
            </span>
            <Pagination
              count={totalPagesHouse}
              page={currentPageHouse}
              onChange={handlePageChangeHouse}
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
        <h2 className="heading my-3">Defer Tasks</h2>
        <div className="searchField">
          <Image src={images.searchIcon} alt="Search" />
          <input
            type="search"
            placeholder="Search deferred task here"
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

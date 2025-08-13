"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import Image from "next/image";
import images from "../../../../public/assets/images";
import { useEffect, useState } from "react";
import GlobalModal from "@/app/component/GlobalModal";
import Tabs from "@/app/component/Tabs";
import TaskTable from "@/app/component/TaskTable";
import "react-calendar/dist/Calendar.css";
import { format, set, setDate } from "date-fns";
import Calendar from "react-calendar";
import { toast } from "react-toastify";
import { apiHelper } from "../../../../services";
import debounce from "lodash.debounce";
import { Pagination } from "@mui/material";
import moment from "moment";

export default function HousekeepingMyTasks() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [tasks, setTasks] = useState([]);
  const [priority, setPriority] = useState(true);
  const [normal, setNormal] = useState(false);
  const [hours, setHours] = useState(false);
  const [sevenDays, setSevenDays] = useState(false);
  const [monthly, setMonthly] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredTasksList, setFilteredTasksList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [dateFilter, setDateFilter] = useState("");
  const [finalDate, setFinalDate] = useState("");

  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };

  const nextPage = (id) => {
    router.push(`/property-management/task-details?id=${id._id}`);
  };

  const fetchTasks = async (page = 1) => {
    setLoading(true); // optional: shows loading state while fetching

    const { response, error } = await apiHelper(
      "GET",
      `/tasks/me?type=housekeeping&priority=true&page=${page}${dateFilter}`,
      {},
      null
    );

    if (response) {
      // const allTasks = response.data?.data?.results || [];
      const allTasks = (response.data?.data?.results || []).map((task) => ({
        ...task,
        createdAt: moment(task.createdAt).format("DD/MM/YYYY"),
        updatedAt: moment(task.updatedAt).format("DD/MM/YYYY"),
      }));
      setTasks(allTasks);
      setFilteredTasksList(allTasks);
      setTotalPages(response.data?.data?.totalPages || 1);
      setLoading(false);

      if (allTasks.length > 0) {
        toast.success("Tasks loaded successfully");
      } else {
        toast.info("No tasks have been created");
      }

      console.log("Tasks data", response.data?.data);
    } else {
      console.error("Failed to fetch tasks", error);
      toast.error("Failed to load tasks");
      setTasks([]);
      setFilteredTasksList([]);
      setTotalPages(1);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [priority, normal, hours, sevenDays, monthly, dateFilter]);

  const handleSearch = debounce((term) => {
    if (!term) {
      setFilteredTasksList(tasks);
      return;
    }

    const lowerTerm = term.toLowerCase();
    const filtered = tasks.filter((task) => {
      return (
        task.taskName?.toLowerCase().includes(lowerTerm) ||
        task.roomName?.toLowerCase().includes(lowerTerm) ||
        task.roomId?.roomId?.toLowerCase().includes(lowerTerm) ||
        task.floorNumber?.toString().toLowerCase().includes(lowerTerm) ||
        task.userId?.fullName?.toLowerCase().includes(lowerTerm) ||
        task.description?.toLowerCase().includes(lowerTerm)
      );
    });

    setFilteredTasksList(filtered);
  }, 300);

  useEffect(() => {
    return () => {
      handleSearch.cancel();
    };
  }, []);

  const onSearchInputChange = (e) => {
    const value = e.target.value;
    setSearchTerm(value);
    handleSearch(value);
  };
  const handlePageChange = (event, page) => {
    setCurrentPage(page);
    fetchTasks(page);
  };
  const commonColumns = [
    { key: "taskName", label: "Task Name" },
    { key: "roomId.roomName", label: "Room Name" },
    { key: "userId.fullName", label: "Name" },
    { key: "roomId.roomType", label: "Room Type" },
    { key: "roomId.floorNumber", label: "Floor Number" },
    { key: "description", label: "Description" },
    { key: "status", label: "Status" },
    { key: "createdAt", label: "Created At" },
    { key: "updatedAt", label: "Updated At" },
  ];

  const tabsData = [
    {
      label: "Priority Tasks",
      onClick: () => {
        setPriority(true);
        setNormal(false);
      },
      content: (
        <TaskTable
          heading={false}
          taskFilters={[]}
          onRowClick={(row) => nextPage(row)}
          data={filteredTasksList}
          columns={commonColumns}
        />
      ),
    },
    // {
    //   label: "Normal Tasks",
    //   onClick: () => {
    //     setPriority(false)
    //     setNormal(true)
    //   },
    //   content: (
    //     <TaskTable
    //       heading={false}
    //       taskFilters={[]}
    //       onRowClick={nextPage}
    //       data={tasks}
    //       columns={[
    //         { key: "roomName", label: "Room Name" },
    //         { key: "userId.fullName", label: "Name" },
    //         { key: "roomType", label: "Room Type" },
    //         { key: "floorNumber", label: "Floor Number" },
    //         { key: "taskName", label: "Task Name" },
    //         { key: "description", label: "Description" },
    //         { key: "status", label: "Status" },
    //         { key: "createdAt", label: "Created At" },
    //         { key: "createdAt", label: "Updated At" },
    //       ]}
    //     />
    //   ),
    // },
  ];

  return (
    <DashboardLayout>
      <div className="bg">
        <h2 className="heading my-3">My Task</h2>
        <div className="searchField">
          <Image src={images.searchIcon} alt="Search" />
          <input
            type="search"
            placeholder="Search Housekeeping Tasks"
            value={searchTerm}
            onChange={onSearchInputChange}
          />
        </div>
        <Tabs
          tabsData={tabsData}
          showFilterOptions={true}
          filterOptions={["24 hours", "Last 7 days", "Monthly", "Select Date"]}
          onFilterSelect={(filter) => {
            if (filter === "24 hours") {
              setDateFilter("&twentyFourHours=true");
            } else if (filter === "Last 7 days") {
              setDateFilter("&lastSevenDays=true");
            } else if (filter === "Monthly") {
              setDateFilter("&monthly=true");
            } else if (filter === "Select Date") {
              toggleModal();
            }
          }}
        />
      </div>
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
              onChange={(date) => {
                const isoDate = new Date(date).toISOString();
                setFinalDate(isoDate);
                setSelectedDate(date);
              }}
              value={selectedDate}
              className="calendar-main"
            />
            <button
              className="save-btn"
              onClick={() => {
                toggleModal();
                setDateFilter(`&date=${finalDate}`);
              }}
            >
              Save
            </button>
          </div>
        </div>
      </GlobalModal>
    </DashboardLayout>
  );
}

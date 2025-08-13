"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import TaskTable from "@/app/component/TaskTable";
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
import debounce from "lodash.debounce";
import { Pagination } from "@mui/material";
import moment from "moment";

export default function HousekeepingTask() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [tasks, setTasks] = useState([]);
  const [priority, setPriority] = useState("priority=true");
  const [normal, setNormal] = useState(false);
  const [hours, setHours] = useState(false);
  const [sevenDays, setSevenDays] = useState(false);
  const [monthly, setMonthly] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredTasksList, setFilteredTasksList] = useState([]);
  const [dateFilter, setDateFilter] = useState("");
  const [finalDate, setFinalDate] = useState(null);
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const formattedDate = format(selectedDate, "yyyy-MM-dd");

  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };
  const nextPage = (id) => {
    router.push(`/house-keeping/task-details?id=${id._id}`);
  };

  const fetchTasks = async (page = 1) => {
    setFilteredTasksList([]);
    const { response, error } = await apiHelper(
      "GET",
      // `/tasks?priority=${priority}&normal=${normal}&twentyFourHours=${hours}&lastSevenDays=${sevenDays}&monthly=${monthly}`,
      `/tasks/me?type=housekeeping&page=${page}&${priority}${dateFilter}`,
      {},
      null
    );

    if (response) {
      // const allTasks = response.data?.data?.results || [];
       const allTasks = (response.data?.data?.results || []).map((task) => ({
              ...task,
              createdAt: moment(task.createdAt).format("DD/MM/YYYY, h:mm A"),
              updatedAt: moment(task.updatedAt).format("DD/MM/YYYY, h:mm A"),
            }));
      const housekeepingTasks = allTasks.filter(
        (task: any) => task.type === "housekeeping"
      );
      setTasks(housekeepingTasks);
      setFilteredTasksList(housekeepingTasks);
      // toast.success("Tasks loaded successfully");
      console.log("Tasks data", response.data?.data);
      setTotalPages(response.data?.data?.totalPages || 1);
      setLoading(false);
    } else {
      console.error("Failed to fetch tasks", error);
      toast.error("Failed to load tasks");
      setTotalPages(1);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [priority, dateFilter]);

  const handlePageChange = (event, page) => {
    setCurrentPage(page);
    fetchTasks(page);
  };

  const handleSearch = debounce((term) => {
    if (!term) {
      setFilteredTasksList(tasks);
      return;
    }

    const lowerTerm = term.toLowerCase();
    const filtered = tasks.filter((task) => {
      return (
        task.roomId?.roomName?.toLowerCase().includes(lowerTerm) ||
        task.roomId?.roomId?.toLowerCase().includes(lowerTerm) ||
        task.roomId?.floorNumber
          ?.toString()
          .toLowerCase()
          .includes(lowerTerm) ||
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

  const commonColumns = [
    { key: "taskName", label: "Task Name" },
    { key: "roomId.roomName", label: "Room Name" },
    { key: "userId.fullName", label: "Name" },
    { key: "roomId.roomType", label: "Room Type" },
    { key: "roomId.floorNumber", label: "Floor Number" },
    { key: "description", label: "Description" },
    { key: "status", label: "Status" },
    { key: "createdAt", label: "Created At" },
    { key: "createdAt", label: "Updated At" },
  ];

  const handleTabChange = (label: string) => {
    console.log("Tab changed to:", label);
    if (label === "Priority Tasks") {
      setPriority('priority=true');
    }else if (label ==="Normal Tasks"){
      setPriority('normal=true');
    }
  };

  const tabsData = [
    {
      label: "Priority Tasks",
      onClick: () => {
        setPriority("priority=true");
      },
      content: (
        <TaskTable
          heading={false}
          taskFilters={[]}
          onRowClick={nextPage}
          data={filteredTasksList}
          columns={commonColumns}
        />
      ),
    },
    {
      label: "Normal Tasks",
      onClick: () => {
        setPriority("normal=true");
      },
      content: (
        <TaskTable
          heading={false}
          taskFilters={[]}
          onRowClick={nextPage}
          data={filteredTasksList}
          columns={commonColumns}
        />
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div className="bg">
        <h2 className="heading my-3">My Tasks</h2>
        <div className="searchField">
          <Image src={images.searchIcon} alt="Search" />
          <input
            type="search"
            placeholder="Search My Tasks"
            value={searchTerm}
            onChange={onSearchInputChange}
          />
        </div>

        <Tabs
          tabsData={tabsData}
          showFilterOptions={true}
          onTabChange={handleTabChange}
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

      {/* Date Picker Modal */}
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
                setSelectedDate(date);
              }}
              value={selectedDate}
              className="calendar-main"
            />
            <button
              className="save-btn"
              onClick={() => {
                toggleModal();
                const isoDate = new Date(selectedDate).toISOString();
                console.log("date:",isoDate)
                // setDateFilter(`&date=${isoDate}`);
                setDateFilter(`&date=${formattedDate}`);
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

"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import TaskTable from "@/app/component/TaskTable";
import Image from "next/image";
import images from "../../../../public/assets/images";
import { useEffect, useState } from "react";
import GlobalModal from "@/app/component/GlobalModal";
import Tabs from "@/app/component/Tabs";
import "react-calendar/dist/Calendar.css";
import { format } from "date-fns";
import Calendar from "react-calendar";
import EngineeringTable from "@/app/component/EngineeringTable";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import debounce from "lodash.debounce";
import { Pagination } from "@mui/material";
import moment from "moment";

export default function EngineeringMyTasks() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [date, setDate] = useState();
  const [tasks, setTasks] = useState([]);
  const [priority, setPriority] = useState(true);
  const [normal, setNormal] = useState(false);
  const [hours, setHours] = useState(false);
  const [sevenDays, setSevenDays] = useState(false);
  const [monthly, setMonthly] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredTasksList, setFilteredTasksList] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [params, setParams] = useState(
    "&priority=true&engineeringType=equipment"
  );
  const [loading, setLoading] = useState(false);
  const [dateFilter, setDateFilter] = useState("");

  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };
  const nextPage = (id: any) => {
    router.push(`/engineering/task-details?id=${id._id}`);
  };
  const nextPage2 = (id: any) => {
    router.push(`/engineering/engineering-taskDetails?id=${id._id}`);
  };

  const columns = [
    { key: "taskName", label: "Task Name" },
    { key: "roomName", label: "Room Name" },
    { key: "userId.fullName", label: "Name" },
    { key: "roomType", label: "Room Type" },
    { key: "floorNumber", label: "Floor Number" },
    { key: "taskName", label: "Task Name" },
    { key: "description", label: "Description" },
    { key: "status", label: "Status" },
    { key: "createdAt", label: "Created At" },
    { key: "updatedAt", label: "Updated At" },
  ];

  const fetchTasks = async (
    normal: boolean = false,
    priority: boolean = true,
    isRoomTask: boolean = false,
    isEquipmentTask: boolean = true,
    page = 1
  ) => {
    const { response, error } = await apiHelper(
      "GET",
      // `/tasks/me?isPriorityTask=${priority}&isNormalTask=${normal}&isRoomTask=${isRoomTask}&isEquipmentTask=${isEquipmentTask}&claimFrom=${date}&page=${page}`,
      `/tasks/me?type=engineering&page=${page}${params}${dateFilter}`,
      {},
      null
    );

    if (response) {
      const allTasks = (response.data?.data?.results || []).map((task) => ({
        ...task,
        createdAt: moment(task.createdAt).format("DD/MM/YYYY, h:mm A"),
        updatedAt: moment(task.updatedAt).format("DD/MM/YYYY, h:mm A"),
      }));
      setTasks(allTasks);
      setFilteredTasksList(allTasks);
      // toast.success("Tasks loaded successfully");
      console.log("Tasks loaded =======", response.data?.data);
      setTotalPages(response.data?.data?.totalPages || 1);
      setLoading(false);
    } else {
      console.error("Failed to fetch tasks", error);
      toast.error("No tasks found");
      setTotalPages(1);
      setLoading(false);
      setFilteredTasksList([]);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [priority, normal, hours, sevenDays, monthly, params, dateFilter]);

  const handlePageChange = (event, page) => {
    setCurrentPage(page);
    fetchTasks(normal, priority, false, true, page);
  };

  const handleSearch = debounce((term) => {
    if (!term) {
      setFilteredTasksList(tasks);
      return;
    }

    const lowerTerm = term.toLowerCase();

    const filtered = tasks.filter((task) => {
      const equipment = task.equipmentId || {};
      const room = task.roomId || {};

      return (
        equipment.equipmentName?.toLowerCase().includes(lowerTerm) ||
        equipment.equipmentType?.toLowerCase().includes(lowerTerm) ||
        equipment.equipmentId?.toLowerCase().includes(lowerTerm) ||
        task.userId?.fullName?.toLowerCase().includes(lowerTerm) ||
        room.roomName?.toLowerCase().includes(lowerTerm) ||
        room.roomType?.toLowerCase().includes(lowerTerm) ||
        room.floorNumber?.toString().toLowerCase().includes(lowerTerm) ||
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
    { key: "userId.fullName", label: "Name" },
    { key: "equipmentId.equipmentName", label: "Equipment Name" },
    { key: "equipmentId.equipmentType", label: "Equipment Type" },
    { key: "equipmentId.equipmentId", label: "Equipment Id" },
    { key: "category", label: "Category" },
    { key: "description", label: "Description" },
    { key: "status", label: "Status" },
    { key: "createdAt", label: "Created At" },
    { key: "updatedAt", label: "Updated At" },
  ];

  const commonColumns2 = [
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

  const handleTabChange = (label: string) => {
    if (label === "Equipment Tasks") {
      if (priority) {
        setParams("&priority=true&engineeringType=equipment");
      } else {
        setParams("&normal=true&engineeringType=equipment");
      }
    } else if (label === "Room Tasks") {
      if (priority) {
        setParams("&priority=true&engineeringType=room");
      } else {
        setParams("&normal=true&engineeringType=room");
      }
    }
  };

  const handleTabChangeSec = (label: string) => {
    if (label === "Priority Tasks") {
      setParams("&priority=true&engineeringType=equipment");
      setPriority(true);
    } else if (label === "Normal Tasks") {
      setParams("&normal=true&engineeringType=equipment");
      setPriority(false);
    }
  };

  const tabsData = [
    {
      label: "Priority Tasks",
      content: (
        <Tabs
          onTabChange={handleTabChange}
          tabsData={[
            {
              label: "Equipment Tasks",
              content: (
                <EngineeringTable
                  heading={false}
                  taskFilters={[]}
                  onRowClick={nextPage2}
                  data={filteredTasksList}
                  columns={commonColumns}
                />
              ),
            },
            {
              label: "Room Tasks",
              content: (
                <TaskTable
                  heading={false}
                  taskFilters={[]}
                  onRowClick={nextPage}
                  data={filteredTasksList}
                  columns={commonColumns2}
                />
              ),
            },
          ]}
          showFilterOptions={false}
        />
      ),
    },
    {
      label: "Normal Tasks",
      content: (
        <Tabs
          onTabChange={handleTabChange}
          tabsData={[
            {
              label: "Equipment Tasks",
              content: (
                <EngineeringTable
                  heading={false}
                  taskFilters={[]}
                  onRowClick={nextPage2}
                  data={filteredTasksList}
                  columns={commonColumns}
                />
              ),
            },
            {
              label: "Room Tasks",
              content: (
                <TaskTable
                  heading={false}
                  taskFilters={[]}
                  onRowClick={nextPage}
                  data={filteredTasksList}
                  columns={commonColumns2}
                />
              ),
            },
          ]}
          showFilterOptions={false}
        />
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div className="bg">
        <h2 className="heading my-3">My Task</h2>
        <div className="searchField">
          <Image src={images.searchIcon} alt="Search" />
          <input
            type="search"
            placeholder="Search employees here"
            value={searchTerm}
            onChange={onSearchInputChange}
          />
        </div>

        <Tabs
          tabsData={tabsData}
          showFilterOptions={true}
          onTabChange={handleTabChangeSec}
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
              onChange={(date: Date) => {
                const isoTimestamp = date.toISOString();
                setDate(isoTimestamp);
                setSelectedDate(date);
              }}
              value={selectedDate}
              className="calendar-main"
            />
            <button
              className="save-btn"
              onClick={() => {
                toggleModal();
                setRerender((prev) => !prev);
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

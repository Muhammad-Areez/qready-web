"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import ListingTable from "@/app/component/ListingTable";
import Image from "next/image";
import images from "../../../../public/assets/images";
import { useEffect, useMemo, useState } from "react";
import GlobalModal from "@/app/component/GlobalModal";
import Tabs from "@/app/component/Tabs";
import "react-calendar/dist/Calendar.css";
import { format } from "date-fns";
import Calendar from "react-calendar";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import { debounce } from "lodash";

export default function DeferTasks() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [employees, setEmployees] = useState([]);
  const [employeesData2, setEmployeesData2] = useState([]);
  const [totalPagesEng, setTotalPagesEng] = useState(1);
  const [totalPagesHouse, setTotalPagesHouse] = useState(1);
  const [serviceTasks, setServiceTasks] = useState([]);
  const [cleaningTasks, setCleaningTasks] = useState([]);
  const [roomTasks, setRoomTasks] = useState([]);
  const [guestTasks, setGuestTasks] = useState([]);
  const [pendingTasks, setPendingTasks] = useState([]);
  const [search, setSearch] = useState("");
  const [allEmployees, setAllEmployees] = useState([]);
  const [allEmployeesData2, setAllEmployeesData2] = useState([]);
  const [dateFilter, setDateFilter] = useState("");

  const formatData = (records: any, type: any) => {
    return records.map((item: any) => ({
      ...(type === "engineering"
        ? {
            _id: item._id,
            taskName: item.taskName,
            equipmentType: item.type,
            equipmentName: item.equipmentName ? item.equipmentName : "-",
            equipmentId: item._id,
          }
        : {
            _id: item._id,

            roomNo: item.roomNumber,
            roomName: item.roomName,
            roomType: item.roomType,
            floorNo: item.floorNumber,
          }),
      taskType: item.taskType,
      reportedBy: item.userId?.fullName || "-",
      deferredBy: item.userId?.fullName || "-",
      deferralTime: item.updatedAt
        ? new Date(item.updatedAt).toLocaleTimeString()
        : "-",
      deferredReason: item.deferredReason,
      taskResumeDate: item.deferredUntil
        ? new Date(item.deferredUntil).toLocaleDateString()
        : "-",
      taskResumeTime: item.deferredUntil
        ? new Date(item.deferredUntil).toLocaleTimeString()
        : "-",
    }));
  };

  const handleSearchChange = (e: any) => {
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

  // const fetchDeferredTasks = async (
  //   taskType,
  //   category = "default",
  //   page = 1
  // ) => {
  //   try {
  //     const { response, error } = await apiHelper(
  //       "GET",
  //       `deffer/tasks?taskType=${taskType}&category=${category}&page=${page}${dateFilter}`,
  //       {},
  //       null
  //     );

  //     if (response) {
  //       const records = response.data?.data.results || [];
  //       const totalPages = response.data?.data.totalPages || 1;
  //       const formatted = formatData(records, taskType);

  //       if (taskType === "engineering" && category === "pending") {
  //         setPendingTasks(formatted);
  //       } else if (taskType === "engineering" && category === "service") {
  //         setServiceTasks(formatted);
  //       } else if (taskType === "engineering" && category === "cleaning") {
  //         setCleaningTasks(formatted);
  //       } else if (taskType === "room" && category === "room") {
  //         setRoomTasks(formatted);
  //       } else if (taskType === "room" && category === "guest-request") {
  //         setGuestTasks(formatted);
  //       } else {
  //         setEmployees(formatted);
  //       }

  //       if (taskType === "engineering") {
  //         setTotalPagesEng(totalPages);
  //       } else {
  //         setTotalPagesHouse(totalPages);
  //       }
  //     } else {
  //       toast.error("Failed to fetch deferred tasks.");
  //     }
  //   } catch (error) {
  //     toast.error("Something went wrong.");
  //   }
  // };

  const fetchDeferredTasks = async (
    taskType,
    category = "default",
    page = 1
  ) => {
    try {
      const { response, error } = await apiHelper(
        "GET",
        `deffer/tasks?taskType=${taskType}&category=${category}&page=${page}${dateFilter}`,
        {},
        null
      );

      if (response) {
        const records = response.data?.data.results || [];
        const totalPages = response.data?.data.totalPages || 1;
        const formatted = formatData(records, taskType);

        // Reset arrays before setting data
        if (taskType === "engineering" && category === "pending") {
          setPendingTasks(formatted);
        } else if (taskType === "engineering" && category === "service") {
          setServiceTasks(formatted);
        } else if (taskType === "engineering" && category === "cleaning") {
          setCleaningTasks(formatted);
        } else if (taskType === "room" && category === "room") {
          setRoomTasks(formatted);
        } else if (taskType === "room" && category === "guest-request") {
          setGuestTasks(formatted);
        } else {
          setEmployees(formatted);
        }

        if (taskType === "engineering") {
          setTotalPagesEng(totalPages);
        } else {
          setTotalPagesHouse(totalPages);
        }
      } else {
        // Clear data if error or no response
        if (taskType === "engineering" && category === "pending") {
          setPendingTasks([]);
        } else if (taskType === "engineering" && category === "service") {
          setServiceTasks([]);
        } else if (taskType === "engineering" && category === "cleaning") {
          setCleaningTasks([]);
        } else if (taskType === "room" && category === "room") {
          setRoomTasks([]);
        } else if (taskType === "room" && category === "guest-request") {
          setGuestTasks([]);
        }

        // toast.error("Failed to fetch deferred tasks.");
      }
    } catch (error) {
      // Clear data on error
      if (taskType === "engineering" && category === "pending") {
        setPendingTasks([]);
      } else if (taskType === "engineering" && category === "service") {
        setServiceTasks([]);
      } else if (taskType === "engineering" && category === "cleaning") {
        setCleaningTasks([]);
      } else if (taskType === "room" && category === "room") {
        setRoomTasks([]);
      } else if (taskType === "room" && category === "guest-request") {
        setGuestTasks([]);
      }

      toast.error("Something went wrong.");
    }
  };

  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };

  const nextPage = (id) => {
    router.push(`/engineering/taskDetails?id=${id._id}`);
  };
  const nextPage2 = (id) => {
    router.push(`/engineering/defered-taskDetails?id=${id._id}`);
  };

  const employeeColumns = [
    { key: 'taskName', label: "Task Name" },
    // { key: "equipmentType", label: "Equipment Type" },
    { key: "equipmentName", label: "Equipment Name" },
    { key: "equipmentId", label: "Equipment ID" },
    { key: "equipmentType", label: "Task Type" },
    { key: "reportedBy", label: "Reported By" },
    { key: "deferredBy", label: "Deferred By" },
    { key: "deferralTime", label: "Deferral Time" },
    { key: "deferredReason", label: "Deferral Reason" },
    { key: "taskResumeDate", label: "Task Resume Date" },
    { key: "taskResumeTime", label: "Task Resume Time" },
  ];

  const employeeColumns2 = [
    { key: "taskName", label: "Task Name" },
    { key: "roomNo", label: "Room No." },
    { key: "roomName", label: "Room Name" },
    { key: "roomType", label: "Room Type" },
    { key: "floorNo", label: "Floor No." },
    { key: "taskType", label: "Task Type" },
    { key: "reportedBy", label: "Reported By" },
    { key: "deferredBy", label: "Deferred By" },
    { key: "deferredReason", label: "Deferral Reason" },
    { key: "taskResumeDate", label: "Task Resume Date" },
    { key: "taskResumeTime", label: "Task Resume Time" },
  ];

  const tabsData = [
    {
      label: "Service",
      content: (
        <ListingTable
          heading={false}
          columns={employeeColumns}
          data={serviceTasks}
          onRowClick={nextPage2}
          showButton={false}
        />
      ),
    },
    {
      label: "Cleaning",
      content: (
        <ListingTable
          heading={false}
          columns={employeeColumns}
          data={cleaningTasks}
          onRowClick={nextPage2}
          showButton={false}
        />
      ),
    },
    {
      label: "Room",
      content: (
        <ListingTable
          heading={false}
          columns={employeeColumns2}
          data={roomTasks}
          onRowClick={nextPage}
          showButton={false}
        />
      ),
    },
    {
      label: "Guest Request",
      content: (
        <ListingTable
          heading={false}
          columns={employeeColumns2}
          data={guestTasks}
          onRowClick={nextPage}
          showButton={false}
        />
      ),
    },
    {
      label: "Pending",
      content: (
        <ListingTable
          heading={false}
          columns={employeeColumns}
          data={pendingTasks}
          onRowClick={nextPage2}
          showButton={false}
        />
      ),
    },
  ];

  useEffect(() => {
    if (!dateFilter) {
      fetchDeferredTasks("engineering", "service", 1);
      fetchDeferredTasks("engineering", "cleaning", 1);
      fetchDeferredTasks("room", "room", 1);
      fetchDeferredTasks("room", "guest-request", 1);
      fetchDeferredTasks("engineering", "pending", 1);
    }
  }, []);

  useEffect(() => {
    if (dateFilter) {
      fetchDeferredTasks("engineering", "service", 1);
      fetchDeferredTasks("engineering", "cleaning", 1);
      fetchDeferredTasks("room", "room", 1);
      fetchDeferredTasks("room", "guest-request", 1);
      fetchDeferredTasks("engineering", "pending", 1);
    }
  }, [dateFilter]);

  return (
    <DashboardLayout>
      <div className="bg">
        <h2 className="heading my-3">Defer Tasks</h2>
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
            <button
              className="save-btn"
              onClick={() => {
                const formattedDate = format(selectedDate, "yyyy-MM-dd");
                setDateFilter(`&selectedDate=${formattedDate}`);
                toggleModal();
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

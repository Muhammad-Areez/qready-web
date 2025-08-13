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
import moment from "moment";


export default function Engineeringtasks() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [tasks, setTasks] = useState([]);
  const [priority, setPriority] = useState(true);
  const [normal, setNormal] = useState(false);
  const [hours, setHours] = useState(false)
  const [sevenDays, setSevenDays] = useState(false)
  const [monthly, setMonthly] = useState(false)
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredTasksList, setFilteredTasksList] = useState([]);
  const [params, setParams] = useState('priority=high&status=pending')
  const [dateFilter, setDateFilter] = useState('')
  const [finalDate, setFinalDate] = useState('')

  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };
  const nextPage = (id) => {
    router.push(`/property-management/engineering-taskDetails?id=${id._id}`);
  };

  const fetchTasks = async () => {
    const { response, error } = await apiHelper(
      "GET",
      // `/tasks/me?isPriorityTask=${priority}&isNormalTask=${normal}&isRoomTask=false&isEquipmentTask=true`,
      `/tasks?type=engineering&engineeringType=equipment&${params}${dateFilter}`,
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
      
      const engineeringTasks = allTasks.filter((task:any) => task.type === "engineering");
      setTasks(engineeringTasks);
      setFilteredTasksList(engineeringTasks);
      toast.success("Tasks loaded successfully");
      console.log("Tasks data 123", response.data.data);
    } else {
      console.error("Failed to fetch tasks", error);
      toast.error("Failed to load tasks");
      setFilteredTasksList([])
    }
  };

  useEffect(() => {
    fetchTasks();
  }, [priority, normal, hours, sevenDays, monthly, dateFilter, params]);

  const handleSearch = debounce((term) => {
    if (!term) {
      setFilteredTasksList(tasks);
      return;
    }

    const lowerTerm = term.toLowerCase();
    const filtered = tasks.filter((task) => {
      return (
        task.equipmentId?.equipmentName.toLowerCase().includes(lowerTerm) ||
        task.equipmentId.equipmentType?.toLowerCase().includes(lowerTerm) ||
        task.equipmentId.equipmentId?.toLowerCase().includes(lowerTerm) ||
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
    { key: "userId.fullName", label: "Name" },
    { key: "equipmentId.equipmentName", label: "Equipment Name" },
    { key: "equipmentId.equipmentType", label: "Equipment Type" },
    { key: "equipmentId.equipmentId", label: "Equipment Id" },
    { key: "category", label: "Category" },
    { key: "description", label: "Description" },
    { key: "status", label: "Status" },
    { key: "createdAt", label: "Created At" },
    { key: "createdAt", label: "Updated At" },
  ];

  const handleTabChange = (label:string) => {
    if(label === "Priority Tasks"){
      setParams('priority=high&status=pending')
    }else if(label === 'Normal Tasks'){
      setParams('priority=normal&status=pending')
    }
  }

  const handleTabChangeSec = (label:string) => {
    if(label === "Pending"){
      setParams('priority=high&status=pending')
    }else if(label === 'Completed'){
      setParams('priority=true&status=completed')
    }
  }

  const handleTabChangeThird = (label:string) => {
    if(label === "Pending"){
      setParams('priority=normal&status=pending')
    }else if(label === 'Completed'){
      setParams('normal=true&status=completed')
    }
  }
  
  const tabsData = [
    {
      label: "Priority Tasks",
      onClick: () => {
        setParams('priority=high&status=pending')
      },
      content: (
        <Tabs
          showFilterOptions={false}
          tabsData={[
            {
              label: "Pending",
              onClick: () => {
                setParams('priority=high&status=pending')
              },
              content: (
                <TaskTable
                  heading={false}
                  taskFilters={[]}
                  data={filteredTasksList}
                  onRowClick={nextPage}
                  columns={commonColumns}
                />
              ),
            },
            {
              label: "Completed",
              onClick: () => {
                setParams('priority=high&status=completed')
              },
              content: (
                <TaskTable
                  heading={false}
                  taskFilters={[]}
                  data={filteredTasksList}
                  onRowClick={nextPage}
                  columns={commonColumns}
                />
              ),
            },
          ]}
          onTabChange={handleTabChangeSec}
        />
      ),
    },
    {
      label: "Normal Tasks",
      onClick: () => {
        setParams('priority=normal&status=pending')
      },
      content: (
        <Tabs
          showFilterOptions={false}
          tabsData={[
            {
              label: "Pending",
              onClick: () => {
                setParams('priority=normal&status=pending')
              },
              content: (
                <TaskTable
                  heading={false}
                  taskFilters={[]}
                  data={filteredTasksList}
                  onRowClick={nextPage}
                  columns={commonColumns}
                />
              ),
            },
            {
              label: "Completed",
              onClick: () => {
                setParams('priority=normal&status=completed')
              },
              content: (
                <TaskTable
                  heading={false}
                  taskFilters={[]}
                  data={filteredTasksList}
                  onRowClick={nextPage}
                  columns={commonColumns}
                />
              ),
            },
          ]}
          onTabChange={handleTabChangeThird}
        />
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div className="bg">
        <h2 className="heading my-3">Engineering Tasks</h2>
        <div className="searchField">
          <Image src={images.searchIcon} alt="Search" />
          <input 
            type="search" 
            placeholder="Search Engineering Tasks" 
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
                const isoDate = new Date(date).toISOString();
                setFinalDate(isoDate)
                setSelectedDate(date)
              }}
              value={selectedDate}
              className="calendar-main"
            />
            <button className="save-btn" onClick={()=>{
              toggleModal()
              setDateFilter(`&date=${finalDate}`)
            }}>
              Save
            </button>
          </div>
        </div>
      </GlobalModal>
    </DashboardLayout>
  );
}

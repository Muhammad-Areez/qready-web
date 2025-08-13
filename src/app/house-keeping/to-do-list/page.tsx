"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import Image from "next/image";
import images from "../../../../public/assets/images";
import { useEffect, useState, useMemo } from "react";
import Tabs from "@/app/component/Tabs";
import Accordion from "@/app/component/Accordion";
import { Button } from "react-bootstrap";
import InputField from "@/app/component/InputField";
import GlobalModal from "@/app/component/GlobalModal";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import { Pagination } from "@mui/material";

export default function ToDoList() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalEdit, setModalEdit] = useState(false);
  const [removeModal, setRemoveModal] = useState(false);
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [roomType, setRoomType] = useState("");
  const [services, setServices] = useState("");
  const [text, setText] = useState("");
  const [type, setType] = useState("Deluxe");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");

  const fetchTasks = async (page = 1) => {
    try {
      const { response, error } = await apiHelper(
        "GET",
        `todos?todoType=housekeeping&roomType=${type}&page=${page}`
      );
      if (response) {
        setTasks(response.data.data.todos);
        setTotalPages(response.data?.data?.totalPages || 1);
      } else {
        toast.error(error?.response?.data?.message || "Failed to fetch tasks");
      }
    } catch (err) {
      toast.error("Unexpected error occurred while fetching tasks");
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTasks(currentPage);
  }, [type]);

  const handleSearchChange = (e) => {
    setSearch(e.target.value);
  };

  const filteredTasks = useMemo(() => {
    if (!search.trim()) return tasks;
    const lowerTerm = search.trim().toLowerCase();
    return tasks.filter(
      (task) =>
        task.roomType?.toLowerCase().includes(lowerTerm) ||
        task.text?.toLowerCase().includes(lowerTerm) ||
        task.services?.some((service) =>
          service?.toLowerCase().includes(lowerTerm)
        )
    );
  }, [search, tasks]);

  const toggleRemoveModal = (task = null) => {
    setSelectedTask(task);
    setRemoveModal((prev) => !prev);
  };

  const toggleModal = () => {
    if (!modalOpen) {
      setRoomType("");
      setServices("");
      setText("");
    }
    setModalOpen((prev) => !prev);
  };

  const toggleEditModal = (task = null) => {
    if (task) {
      setSelectedTask(task);
      setRoomType(task.roomType || "");
      setServices(Array.isArray(task.services) ? task.services.join(", ") : "");
      setText(task.text || "");
    }
    setModalEdit((prev) => !prev);
  };

  const handleCreated = async () => {
    if (!roomType) {
      toast.error(`"Room Type" field can't be empty`);
      return;
    }
    if (!services.trim()) {
      toast.error(`"Service Name" field can't be empty`);
      return;
    }
    if (!text.trim()) {
      toast.error(`"Task Description" field can't be empty`);
      return;
    }
    const servicesArray = services
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const taskPayload = {
      todoType: "housekeeping",
      roomType,
      services: servicesArray,
      text,
      completed: false,
      completedAt: null,
    };
    try {
      const { response, error } = await apiHelper(
        "POST",
        "todos?type=housekeeping",
        {},
        taskPayload
      );
      if (response) {
        toast.success(response?.data?.message || "Task created successfully");
        setModalOpen(false);
        fetchTasks();
      } else {
        toast.error(error?.response?.data?.message || "Failed to create task");
      }
    } catch (err) {
      toast.error("Unexpected error occurred");
      console.error(err);
    }
  };

  const handleUpdated = async () => {
    const servicesArray = services
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    const taskPayload = {
      roomType,
      services: servicesArray,
      text,
    };
    try {
      const { response, error } = await apiHelper(
        "PUT",
        `todos/${selectedTask._id}?type=housekeeping`,
        {},
        taskPayload
      );
      if (response) {
        toast.success(response?.data?.message || "Task updated successfully");
        setModalEdit(false);
        fetchTasks();
      } else {
        toast.error(error?.response?.data?.message || "Failed to update task");
      }
    } catch (err) {
      toast.error("Unexpected error occurred");
      console.error(err);
    }
  };

  const handleRemove = async () => {
    try {
      const { response, error } = await apiHelper(
        "DELETE",
        `todos/${selectedTask._id}?type=housekeeping`
      );
      if (response) {
        toast.success(response?.data?.message || "Task removed successfully");
        setRemoveModal(false);
        fetchTasks();
      } else {
        toast.error(error?.response?.data?.message || "Failed to remove task");
      }
    } catch (err) {
      toast.error("Unexpected error occurred");
      console.error(err);
    }
  };

  const handlePageChange = (event, page) => {
    setCurrentPage(page);
    fetchTasks(page);
  };

  const allowedRoomTypes = ["Deluxe", "Family", "Suite"];
  const groupedTasks = allowedRoomTypes.reduce((acc, room) => {
    acc[room] = filteredTasks.filter((task) => task.roomType === room);
    return acc;
  }, {});

  const tabsData = Object.keys(groupedTasks).map((room) => ({
    label: room,
    onClick: () => setType(room),
    content:
      groupedTasks[room].length > 0 ? (
        <Accordion
          data={groupedTasks[room].map((task) => ({
            title: task.services?.join(", ") || "No Services",
            content: (
              <div className="d_flexBetween accordionActions" key={task._id}>
                <ul>
                  <li>{task.text}</li>
                </ul>
                <span className="d_flex">
                  <button onClick={() => toggleRemoveModal(task)}>
                    <Image
                      src={images.delIcon}
                      alt="Delete"
                      width={20}
                      height={20}
                    />
                  </button>
                  <button onClick={() => toggleEditModal(task)}>
                    <Image
                      src={images.editIcon}
                      alt="Edit"
                      width={20}
                      height={20}
                    />
                  </button>
                </span>
              </div>
            ),
          }))}
        />
      ) : (
        <p className="text-muted">No tasks available for this room type.</p>
      ),
  }));

  return (
    <DashboardLayout>
      <div className="bg">
        <div className="d_flexBetween">
          <h2 className="heading my-3">To-Do-List</h2>
          <Button className="cta add_btn" onClick={toggleModal}>
            Add
          </Button>
        </div>
        <p className="desc mb-2">
          Create a personalized to-do list for that room and manage tasks
          efficiently and stay organized.
        </p>
        <div className="searchField mb-2">
          <Image src={images.searchIcon} alt="Search" />
          <input
            type="search"
            placeholder="Search here"
            value={search}
            onChange={handleSearchChange}
          />
        </div>
        <Tabs tabsData={tabsData} onTabChange={(tab) => setType(tab)} />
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

      {/* Add Modal */}
      <GlobalModal
        isOpen={modalOpen}
        onClose={toggleModal}
        closeBtn
        modalBodyClass="create-task-modal"
      >
        <h2 className="heading text-start">Add Tasks</h2>

        <div className="input-field mb-3 position-relative">
          <label htmlFor="roomType">
            Room Type<span className="text-danger">*</span>
          </label>
          <select
            id="roomType"
            className="form-control inputField w-full"
            value={roomType}
            onChange={(e) => setRoomType(e.target.value)}
            required
          >
            <option value="">Select Room Type</option>
            <option value="Deluxe">Deluxe</option>
            <option value="Family">Family</option>
            <option value="Suite">Suite</option>
          </select>
        </div>

        <InputField
          label="Service Name"
          value={services}
          onChange={(e) => setServices(e.target.value)}
          required
          placeholder="Dusting , Cleaning"
        />
        <InputField
          label="Task Description"
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
        />
        <Button className="cta" onClick={handleCreated}>
          Add
        </Button>
      </GlobalModal>

      {/* Edit Modal */}
      <GlobalModal
        isOpen={modalEdit}
        onClose={() => setModalEdit(false)}
        closeBtn
        modalBodyClass="create-task-modal"
      >
        <h2 className="heading text-start">Edit Tasks</h2>
        <InputField
          label="Room Type"
          value={roomType}
          onChange={(e) => setRoomType(e.target.value)}
          required
        />
        <InputField
          label="Service Name(s)"
          value={services}
          onChange={(e) => setServices(e.target.value)}
          required
        />
        <InputField
          label="Task Description"
          value={text}
          onChange={(e) => setText(e.target.value)}
          required
        />
        <Button className="cta" onClick={handleUpdated}>
          Update
        </Button>
      </GlobalModal>

      {/* Remove Modal */}
      <GlobalModal
        isOpen={removeModal}
        onClose={() => setRemoveModal(false)}
        closeBtn={false}
        modalBodyClass="remove-modal-main"
      >
        <div className="remove-modal">
          <h5>Remove Task</h5>
          <p>Are you sure you want to remove this task from the to-do list?</p>
          <div>
            <button onClick={() => setRemoveModal(false)}>Cancel</button>
            <button onClick={handleRemove}>Remove</button>
          </div>
        </div>
      </GlobalModal>
    </DashboardLayout>
  );
}

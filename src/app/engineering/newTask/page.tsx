"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "./../../component/DashboardLayout";
import { useRouter, useSearchParams } from "next/navigation";
import images from "../../../../public/assets/images";
import Image from "next/image";
import Back from "@/app/component/Back";
import { Col, Row, Button } from "react-bootstrap";
import InputField from "@/app/component/InputField";
import Selects from "@/app/component/Selects";
import Textarea from "@/app/component/Textarea";
import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import GlobalModal from "@/app/component/GlobalModal";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import { AsyncPaginate, withAsyncPaginate } from "react-select-async-paginate";
import Select from "react-select";
import AtlaskitSelect from "@atlaskit/select";
import { useDispatch, useSelector } from "react-redux";
import {
  clearHousekeepingDraft,
  clearTaskFormDraft,
  removeTodoList,
  saveTaskFormDraft,
} from "../../../../redux/slices/userSlice";

const CustomAsyncPaginate = withAsyncPaginate(
  AtlaskitSelect as unknown as typeof Select
);

export default function NewTask() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [description, setDescription] = useState("");
  const searchParams = useSearchParams();
  const isHousekeeping = searchParams.get("isHousekeeping");
  const date = searchParams.get("date");
  const name = searchParams.get("name");
  const [rooms, setRooms] = useState([]);
  const { todoList } = useSelector((state: any) => state.user);
  console.log("isHousekeeping", isHousekeeping, todoList);
  const dispatch = useDispatch();
  const serviceItems = Object.values(todoList ?? {}).flatMap(
    (entry) => entry.services ?? []
  );
  const checkedIds = Object.values(todoList)
    .filter((item) => item.isChecked)
    .map((item) => item.id);
  console.log(checkedIds);

  useEffect(() => {
    return () => {
      dispatch(removeTodoList());
    };
  }, []);

  const getRooms = async () => {
    const { response, error } = await apiHelper("GET", "rooms", {}, null);
    if (response) {
      console.log(response.data.data);
      setRooms(response.data.data.results);
    } else {
      toast.error(error);
    }
  };

  useEffect(() => {
    getRooms();
  }, []);

  // State for room task fields
  const [roomName, setRoomName] = useState("");
  const [roomType, setRoomType] = useState("");
  const [roomNumber, setRoomNumber] = useState("");
  const [floorNumber, setFloorNumber] = useState("");
  const [taskName, setTaskName] = useState("");
  const [taskCategory, setTaskCategory] = useState("");
  const [dueDate, setDueDate] = useState(date || "");
  const [taskPriority, setTaskPriority] = useState("");
  const [assignee, setAssignee] = useState("");

  const toggleModal = () => setModalOpen((prev) => !prev);

  // const handleRoomSelect = (value) => {
  //   setRoomName(value);
  //   const selectedRoom = rooms.find((room) => room.roomName === value);
  //   if (selectedRoom) {
  //     setRoomNumber(selectedRoom.roomNumber || "");
  //     setRoomType(selectedRoom.roomType || "");
  //     setFloorNumber(selectedRoom.floorNumber || "");
  //   }
  // };

  const handleRoomSelect = (selectedOption) => {
    setRoomName(selectedOption);

    const selectedRoom = rooms.find(
      (room) => room.roomName === selectedOption?.value
    );
    if (selectedRoom) {
      setRoomNumber(selectedRoom.roomNumber || "");
      setRoomType(selectedRoom.roomType || "");
      setFloorNumber(selectedRoom.floorNumber || "");
    }
  };

  const handleCreated = async () => {
    if (
      !roomName ||
      !taskName.trim() ||
      !taskPriority ||
      !assignee ||
      !dueDate ||
      !taskCategory
    ) {
      toast.error("Please fill out all required fields");
      return;
    }
    const taskPayload = {
      roomNumber,
      roomName: roomName.value,
      roomType,
      roomTaskCategory: taskCategory,
      floorNumber,
      taskName,
      type: isHousekeeping === "true" ? "housekeeping" : "engineering",
      description,
      category: taskCategory,
      priority: taskPriority,
      claimTime: new Date().toISOString(),
      timeTaken: null,
      dueDate: dueDate,
      assignee: assignee.value,
      todoList: checkedIds,
      ...(isHousekeeping !== "true" && { engineeringType: "room" }),
    };

    try {
      const { response, error } = await apiHelper(
        "POST",
        "tasks",
        {},
        taskPayload
      );

      if (response) {
        toast.success(response?.data?.message || "Task created successfully");
        setModalOpen(true);
        resetForm();
        dispatch(clearTaskFormDraft());
        dispatch(clearHousekeepingDraft());
      } else {
        toast.error(error?.response?.data?.message || "Failed to create task");
        console.error("API Error:", error);
      }
    } catch (err) {
      toast.error("Unexpected error occurred");
      console.error("Exception:", err);
    }
    console.log(taskPayload);
  };

  const loadOptions = async (search: string, loadedOptions, { page }: any) => {
    const { response, error } = await apiHelper(
      "GET",
      `rooms?page=${page}&search=${search}`,
      {},
      null
    );

    if (response) {
      const data = response.data.data;

      const newOptions = data.results.map((room: any) => ({
        label: room.roomName,
        value: room.roomName,
      }));

      return {
        options: newOptions,
        hasMore: data.next !== null,
        additional: { page: page + 1 },
      };
    } else {
      console.error("Error loading rooms:", error);
      return {
        options: [],
        hasMore: false,
        additional: { page: page },
      };
    }
  };

  const loadAssignee = useCallback(
    async (search: string, loadedOptions: any, { page }: any) => {
      const { response, error } = await apiHelper(
        "GET",
        `employees?page=${page}&search=${search}`,
        {},
        null
      );

      if (response) {
        const data = response.data.data;

        const newOptions = data.results.map((emp: any) => ({
          label: emp.fullName,
          value: emp._id,
        }));

        return {
          options: newOptions,
          hasMore: data.next !== null,
          additional: { page: page + 1 },
        };
      } else {
        console.error("Error loading assignees:", error);
        return {
          options: [],
          hasMore: false,
          additional: { page },
        };
      }
    },
    []
  );

  const resetForm = () => {
    setRoomName(null);
    setRoomType("");
    setRoomNumber("");
    setFloorNumber("");
    setTaskName("");
    setTaskCategory("");
    setDueDate("");
    setTaskPriority("");
    setAssignee(null);
    setDescription("");
    localStorage.removeItem("todoFormData");
    dispatch(removeTodoList());
  };

  const { taskFormDraft } = useSelector((state: any) => state.user);
  const saveDraft = (newFields: Partial<typeof taskFormDraft>) => {
    dispatch(
      saveTaskFormDraft({
        roomName,
        roomType,
        roomNumber,
        floorNumber,
        taskName,
        taskCategory,
        dueDate,
        taskPriority,
        assignee,
        description,
        ...newFields,
      })
    );
  };

  useEffect(() => {
    getRooms();
    const savedData = localStorage.getItem("todoFormData");
    if (savedData) {
      const parsed = JSON.parse(savedData);
      setRoomName(parsed.roomName || null);
      setRoomType(parsed.roomType || "");
      setRoomNumber(parsed.roomNumber || "");
      setFloorNumber(parsed.floorNumber || "");
      setTaskName(parsed.taskName || "");
      setTaskCategory(parsed.taskCategory || "");
      setDueDate(parsed.dueDate || date || "");
      setTaskPriority(parsed.taskPriority || "");
      setAssignee(parsed.assignee || null);
      setDescription(parsed.description || "");
    }
    return () => {
      dispatch(removeTodoList());
      localStorage.setItem(
        "todoFormData",
        JSON.stringify({
          roomName,
          roomType,
          roomNumber,
          floorNumber,
          taskName,
          taskCategory,
          dueDate,
          taskPriority,
          assignee,
          description,
        })
      );
    };
  }, []);
  useEffect(() => {
    getRooms();

    if (taskFormDraft) {
      setRoomName(taskFormDraft.roomName || null);
      setRoomType(taskFormDraft.roomType || "");
      setRoomNumber(taskFormDraft.roomNumber || "");
      setFloorNumber(taskFormDraft.floorNumber || "");
      setTaskName(taskFormDraft.taskName || "");
      setTaskCategory(taskFormDraft.taskCategory || "");
      setDueDate(taskFormDraft.dueDate || date || "");
      setTaskPriority(taskFormDraft.taskPriority || "");
      setAssignee(taskFormDraft.assignee || null);
      setDescription(taskFormDraft.description || "");
    }

    return () => {
      dispatch(removeTodoList());
    };
  }, []);
  

  return (
    <DashboardLayout>
      <div className="bg">
        <Back title="Back to Dashboard" />
        <h2 className="heading my-3">New Task</h2>
        <Row>
          <Col xs={12} md={6}>
            {/* <Selects
              label="Room Name"
              placeholder="Select room name"
              options={rooms.map(room => ({
                value: room.roomName,
                label: room.roomName,
              }))}
              handleChange={(e) => handleRoomSelect(e.target.value)}
            /> */}
            <div className="mb-3">
              <label className="form-label">Room Name</label>
              <CustomAsyncPaginate
                placeholder="Select room name"
                value={roomName || null}
                loadOptions={loadOptions}
                onChange={(option) => {
                  handleRoomSelect(option);
                  saveDraft({ roomName: option });
                }}
                additional={{ page: 1 }}
                debounceTimeout={300}
                styles={{
                  control: (base) => ({
                    ...base,
                    backgroundColor: "#f1f1f1",
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "none",
                    padding: "4px 8px",
                    minHeight: "48px",
                    fontSize: "16px",
                  }),
                  placeholder: (base) => ({
                    ...base,
                    color: "#666",
                  }),
                  dropdownIndicator: (base) => ({
                    ...base,
                    color: "#aaa",
                  }),
                  indicatorSeparator: () => ({
                    display: "none",
                  }),
                  menu: (base) => ({
                    ...base,
                    borderRadius: "10px",
                    zIndex: 9999,
                  }),
                }}
              />
            </div>
            <Selects
              label="Room Type"
              placeholder="Select Room Type"
              options={[
                { value: "Deluxe", label: "Deluxe" },
                { value: "Family", label: "Family" },
                { value: "Suite", label: "Suite" },
              ]}
              onChange={(e) => {
                setRoomType(e.target.value);
                saveDraft({ roomType: e.target.value });
              }}
              value={roomType}
            />
            <InputField
              label="Task Name"
              type="text"
              placeholder="Task Name"
              value={taskName}
              onChange={(e) => {
                setTaskName(e.target.value);
                saveDraft({ taskName: e.target.value });
              }}
              required
            />
            {/* <InputField
              label="Task Priority"
              type="text"
              placeholder="High / Normal"
              value={taskPriority}
              onChange={(e) => setTaskPriority(e.target.value)}
              required
            /> */}
            <Selects
              label="Task Priority"
              placeholder="Select Task Priority"
              options={[
                { value: "normal", label: "Normal" },
                // { value: "medium", label: "Medium" },
                { value: "high", label: "High" },
              ]}
              handleChange={(e) => {
                setTaskPriority(e.target.value);
                saveDraft({ taskPriority: e.target.value });
              }}
              value={taskPriority}
            />
            <div className="mb-3">
              <label className="form-label">Assignee</label>
              <CustomAsyncPaginate
                placeholder="Select Assignee"
                value={assignee || null}
                loadOptions={loadAssignee}
                onChange={(option) => {
                  setAssignee(option);
                  saveDraft({ assignee: option });
                }}
                additional={{ page: 1 }}
                debounceTimeout={300}
                styles={{
                  control: (base) => ({
                    ...base,
                    backgroundColor: "#f1f1f1",
                    borderRadius: "12px",
                    border: "none",
                    boxShadow: "none",
                    padding: "4px 8px",
                    minHeight: "48px",
                    fontSize: "16px",
                  }),
                  placeholder: (base) => ({
                    ...base,
                    color: "#666",
                  }),
                  dropdownIndicator: (base) => ({
                    ...base,
                    color: "#aaa",
                  }),
                  indicatorSeparator: () => ({
                    display: "none",
                  }),
                  menu: (base) => ({
                    ...base,
                    borderRadius: "10px",
                    zIndex: 9999,
                  }),
                }}
              />
            </div>
          </Col>

          <Col xs={12} md={6}>
            <InputField
              label="Room Number"
              type="number"
              placeholder="Room Number"
              value={roomNumber}
              onChange={(e) => {
                const value = Number(e.target.value);
                setRoomNumber(value);
                saveDraft({ roomNumber: value });
              }}
                            required
              readOnly
            />
            <InputField
              label="Floor Number"
              type="number"
              placeholder="Floor Number"
              value={floorNumber}
              onChange={(e) => {
                const value = Number(e.target.value);
                setFloorNumber(value);
                saveDraft({ floorNumber: value });
              }}
              required
              readOnly
            />
            <InputField
              label="Due Date"
              type="date"
              value={dueDate}
              onChange={(e) => {
                const value = e.target.value;
                setDueDate(value);
                saveDraft({ dueDate: value });
              }}
              required
              disabled={date ? true : false}
            />
            {/* <InputField
              label="Task Category"
              type="text"
              placeholder="Task Category"
              value={taskCategory}
              onChange={(e) => setTaskCategory(e.target.value)}
              required
            /> */}
            <Selects
              label="Task Category"
              placeholder="Select Task Category"
              options={[
                { value: "service", label: "Service" },
                { value: "cleaning", label: "Cleaning" },
                { value: "room", label: "Room" },
                { value: "guest-request", label: "Guest Request" },
                { value: "pending", label: "Pending" },
              ]}
              handleChange={(e) => setTaskCategory(e.target.value)}
              value={taskCategory}
            />
          </Col>
        </Row>

        <Textarea
          label="Description"
          placeholder="Add Details"
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            saveDraft({ description: e.target.value });
          }}
                  />

        <div className="mt-3 mb-3">
          <h6>Todo List:</h6>
          <ol>
            {serviceItems.map((service, index) => (
              <li key={index}>{service}</li>
            ))}
          </ol>
        </div>

        <Link
          href={`/engineering/housekeeping-list?isHousekeeping=${isHousekeeping}${
            date ? `&date=${date}` : ""
          }`}
          className="d_flex links"
        >
          <Image src={images.download} alt="download icon" />
          Import To-Do-List
        </Link>
      </div>

      <Button className="cta taskbtn mt-2" onClick={handleCreated}>
        Save
      </Button>

      <GlobalModal isOpen={modalOpen} onClose={toggleModal} closeBtn={true}>
        <div className="select-date-modal">
          <Image src={images.success} alt="img" />
          <p>Task created successfully!</p>
          <p className="desc">Your task has been added to the list</p>
          <button
            onClick={() => {
              toggleModal();
              setTimeout(() => {
                router.push("/engineering/my-tasks");
              }, 500);
            }}
          >
            Ok
          </button>
        </div>
      </GlobalModal>
    </DashboardLayout>
  );
}

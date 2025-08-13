"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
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
import { toast } from "react-toastify";
import { apiHelper } from "../../../../services";
import { AsyncPaginate, withAsyncPaginate } from "react-select-async-paginate";
import Select from "react-select";
import AtlaskitSelect from "@atlaskit/select";
import { useDispatch, useSelector } from "react-redux";
import {
  clearEngineeringDraft,
  clearTaskFormDraft,
  removeTodoList,
  saveTaskFormDraft,
} from "../../../../redux/slices/userSlice";

const CustomAsyncPaginate = withAsyncPaginate(
  AtlaskitSelect as unknown as typeof Select
);

export default function NewTask() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const isHousekeeping = searchParams.get("isHousekeeping");
  const date = searchParams.get("date");
  const [equipmentType, setEquipmentType] = useState("");
  const [equipmentName, setEquipmentName] = useState("");
  const [equipmentId, setEquipmentId] = useState("");
  const [location, setLocation] = useState("");
  const [taskName, setTaskName] = useState("");
  const [description, setDescription] = useState("");
  const [assignee, setAssignee] = useState("");
  const [taskCategory, setTaskCategory] = useState("");
  const [taskPriority, setTaskPriority] = useState("");
  const [dueDate, setDueDate] = useState(date || "");
  const [isLoading, setIsLoading] = useState(false);
  const [equipment, setEquipment] = useState([]);
  const { todoList } = useSelector((state: any) => state.user);
  const dispatch = useDispatch();
  console.log(todoList);
  const checkedIds =
    typeof todoList === "object" && todoList !== null
      ? Object.values(todoList).map((item: any) => item._id)
      : [];
  console.log(checkedIds);
  const getEquipments = async () => {
    const { response, error } = await apiHelper("GET", "equipments", {}, null);
    if (response) {
      console.log(response.data.data.results);
      setEquipment(response.data.data.results);
    } else {
      toast.error(error);
    }
  };

  useEffect(() => {
    getEquipments();
  }, []);

  const resetForm = () => {
    setEquipmentType("");
    setEquipmentName("");
    setEquipmentId("");
    setLocation("");
    setTaskName("");
    setDescription("");
    setAssignee(null);
    setTaskCategory("");
    setTaskPriority("");
    setDueDate(date || "");
    dispatch(removeTodoList());
  };

  const handleCreateTask = async () => {
    const body = {
      equipmentId,
      equipmentName,
      equipmentType,
      location,
      taskName,
      priority: taskPriority,
      category: taskCategory,
      dueDate,
      description,
      type: isHousekeeping ? "housekeeping" : "engineering",
      engineeringType: "equipment",
      todoList: checkedIds,
      assignee: assignee?.value,
    };
    const { response, error } = await apiHelper("POST", "tasks", {}, body);
    if (response) {
      toast.success(response?.data?.message || "Task created successfully");
      resetForm();
      dispatch(clearTaskFormDraft());
      dispatch(clearEngineeringDraft());
      router.push("/property-management/engineering-my-tasks");
    } else {
      toast.error(error);
    }
  };

  const handleEquipmentSelect = (value) => {
    setEquipmentName(value);
    const selectedEquip = equipment.find((item) => item.equipmentName == value);
    console.log(selectedEquip);
    if (selectedEquip) {
      setEquipmentId(selectedEquip.equipmentId || "");
      setEquipmentType(selectedEquip.equipmentType || "");
      setLocation(selectedEquip.location || "");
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
  const saveDraft = (newFields: Partial<typeof taskFormDraft>) => {
    dispatch(
      saveTaskFormDraft({
        equipmentName,
        equipmentType,
        equipmentId,
        location,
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

  const { taskFormDraft } = useSelector((state: any) => state.user);

  useEffect(() => {
    getEquipments();

    if (taskFormDraft) {
      setEquipmentName(taskFormDraft.equipmentName || null);
      setEquipmentType(taskFormDraft.equipmentType || "");
      setEquipmentId(taskFormDraft.equipmentId || "");
      setLocation(taskFormDraft.location || "");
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
  const loadEquipmentOptions = useCallback(
    async (search: string, loadedOptions: any, { page }: any) => {
      const { response, error } = await apiHelper(
        "GET",
        `equipments?page=${page}&search=${search}`,
        {},
        null
      );

      if (response) {
        const data = response.data.data;

        const newOptions = data.results.map((equip: any) => ({
          label: equip.equipmentName,
          value: equip.equipmentName,
          equipmentId: equip.equipmentId,
          equipmentType: equip.equipmentType,
          location: equip.location,
        }));

        return {
          options: newOptions,
          hasMore: data.next !== null,
          additional: { page: page + 1 },
        };
      } else {
        console.error("Error loading equipment:", error);
        return {
          options: [],
          hasMore: false,
          additional: { page },
        };
      }
    },
    []
  );

  // useEffect(() => {
  //   return () => {
  //     dispatch(removeTodoList());
  //   };
  // }, []);

  return (
    <DashboardLayout>
      <div className="bg">
        <Back title={"Back to Dashboard"} />
        <h2 className="heading my-3">New Task</h2>
        <Row>
          <Col xs={12} md={6} lg={6}>
            {/* <Selects
              label="Equipment Name"
              placeholder="Select Equipment"
              options={equipment.map((item) => ({
                value: item.equipmentName,
                label: item.equipmentName,
              }))}
              value={equipmentName}
              handleChange={(e) => {
                const value = e.target.value;
                handleEquipmentSelect(value);
                saveDraft({ equipmentName: value });
              }}
            /> */}
            <div className="mb-3">
              <label className="form-label">Equipment Name</label>
              <CustomAsyncPaginate
                placeholder="Select Equipment"
                value={
                  equipmentName
                    ? {
                        label: equipmentName,
                        value: equipmentName,
                      }
                    : null
                }
                loadOptions={loadEquipmentOptions}
                onChange={(option) => {
                  if (!option) return;

                  setEquipmentName(option.value);
                  setEquipmentId(option.equipmentId || "");
                  setEquipmentType(option.equipmentType || "");
                  setLocation(option.location || "");

                  saveDraft({
                    equipmentName: option.value,
                    equipmentId: option.equipmentId || "",
                    equipmentType: option.equipmentType || "",
                    location: option.location || "",
                  });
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

            <InputField
              label="Equipment Id"
              placeholder="CD7899"
              value={equipmentId}
              onChange={(e) => {
                setEquipmentId(e.target.value);
                saveDraft({ equipmentId: e.target.value });
              }}
              required
              disabled={true}
            />
            <InputField
              label="Task Name"
              type="text"
              placeholder="Routine Maintenance"
              value={taskName}
              onChange={(e) => {
                setTaskName(e.target.value);
                saveDraft({ taskName: e.target.value });
              }}
              required
            />
            <Selects
              label="Task Category"
              placeholder="Select Category"
              options={[
                { value: "service", label: "Service" },
                { value: "cleaning", label: "Cleaning" },
                { value: "room", label: "Room" },
                { value: "guest-request", label: "Guest Request" },
                { value: "pending", label: "Pending" },
              ]}
              handleChange={(e) => {
                setTaskCategory(e.target.value);
                saveDraft({ taskCategory: e.target.value });
              }}
              value={taskCategory}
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

          <Col xs={12} md={6} lg={6}>
            <InputField
              label="Equipment Type"
              placeholder="Boiler or Pumps or Water Softener"
              type="text"
              value={equipmentType}
              onChange={(e) => {
                const value = e.target.value;
                setEquipmentType(value);
                saveDraft({ equipmentType: value });
              }}
              required
              disabled
            />
            <InputField
              label="Location"
              type="text"
              placeholder="Building A - Floor 3"
              value={location}
              onChange={(e) => {
                const value = e.target.value;
                setLocation(value);
                saveDraft({ location: value });
              }}
              required
              disabled
            />
            <Selects
              label="Task Priority"
              placeholder="Select Priority"
              options={[
                { value: "normal", label: "Normal" },
                // { value: "medium", label: "Medium" },
                { value: "high", label: "High" },
              ]}
              value={taskPriority}
              handleChange={(e) => {
                const value = e.target.value;
                setTaskPriority(value);
                saveDraft({ taskPriority: value });
              }}
            />
            <InputField
              label="Due Date"
              type="date"
              value={dueDate}
              onChange={(e) => {
                setDueDate(e.target.value);
                saveDraft({ dueDate: e.target.value });
              }}
              required
              disabled={date ? true : false}
              min={new Date().toISOString().split("T")[0]}
            />
          </Col>
        </Row>

        <Textarea
          label="Description"
          placeholder="Check and clean filters"
          value={description}
          onChange={(e) => {
            setDescription(e.target.value);
            saveDraft({ description: e.target.value });
          }}
        />
        <div className="mt-3 mb-3">
          <h6>Todo List:</h6>
          {todoList.length > 0 && (
            <ol>
              {todoList.map((service, index) => (
                <li key={index}>{service.title}</li>
              ))}
            </ol>
          )}
        </div>
        <Link
          href={`/property-management/engineering-list2?isEngineering=true${
            date && `&date=${date}`
          }`}
          className="d_flex links"
        >
          <Image src={images.download} alt="download icon" />
          Import To-Do-List
        </Link>
      </div>

      <Button
        className="cta taskbtn mt-3"
        onClick={handleCreateTask}
        disabled={isLoading}
      >
        {isLoading ? "Submitting..." : "Next"}
      </Button>
    </DashboardLayout>
  );
}

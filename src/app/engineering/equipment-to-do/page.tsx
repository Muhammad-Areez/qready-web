"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import images from "../../../../public/assets/images";
import Image from "next/image";
import Back from "@/app/component/Back";
import { Button } from "react-bootstrap";
import GlobalModal from "@/app/component/GlobalModal";
import InputField from "@/app/component/InputField";
import { useEffect, useState } from "react";
import EquipmentTable from "@/app/component/EquipmentTable";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import { useParams, useSearchParams } from "next/navigation";

export default function EquipmentToDo() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const taskId = searchParams.get("id");
  const equipmentId = searchParams.get("equipmentId");
  const [modalOpen, setModalOpen] = useState(false);
  const [modalEdit, setModalEdit] = useState(false);
  const [removeModal, setRemoveModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [equipment, setEquipment] = useState({
    equipmentId: "-",
    location: "-",
    equipmentName: "-",
    equipmentType:'',
    id:''
  });
  const [rangeTasks, setRangeTasks] = useState([]);
  const [services, setServices] = useState("");
  const [text, setText] = useState("");
  const [min, setMin] = useState("");
  const [max, setMax] = useState("");

  const toggleModal = () => setModalOpen((prev) => !prev);
  const toggleEditModal = () => setModalEdit((prev) => !prev);
  const toggleRemoveModal = () => setRemoveModal((prev) => !prev);

  const fetchRangeTasks = async () => {
    try {
      const { response, error } = await apiHelper(
        "GET",
        `todos?todoType=engineering&equipmentId=${equipmentId}`
      );
      if (response) {
        const rangeOnly = response.data.data.todos.filter(
          (item) => item.standardReading && item.standardReading.length > 0
        );
        setRangeTasks(rangeOnly);
      } else {
        toast.error(error?.response?.data?.message || "Failed to fetch tasks");
      }
    } catch (err) {
      toast.error("Unexpected error occurred while fetching tasks");
      console.error(err);
    }
  };

  const EmployeesData = async (id) => {
    const { response, error } = await apiHelper("GET", `equipments/${id}`);
    if (response) {
      const result = response.data?.data;
      if (result) {
        setEquipment({
          equipmentId: result._id,
          location: result.location,
          equipmentName: result.equipmentName,
          equipmentType: result.equipmentType,
          id: result.equipmentId
        });
      }
    } else {
      toast.error("Failed to fetch equipment info.");
    }
  };

  // useEffect(() => {
  //   fetchRangeTasks();
  //   EmployeesData();
  // }, []);

  useEffect(() => {
    if (taskId) {
      fetchRangeTasks();
      EmployeesData(taskId);
    }
  }, [taskId]);

  const clearFields = () => {
    setServices("");
    setText("");
    setMin("");
    setMax("");
  };

  const handleCreated = async () => {
    if (!services.trim()) {
      toast.error("Title / Service field can't be empty.");
      return;
    }
    
    const isRangeTask = !text;
    
    // if (isRangeTask && (!min || !max)) {
    //   toast.error("Min and Max values are required for range-based tasks.");
    //   return;
    // }
    if (isRangeTask && (!min || !max)) {
      toast.error("Min and Max values are required for range-based tasks.");
      return;
    }
  
    if (isRangeTask && parseFloat(max) <= parseFloat(min)) {
      toast.error("Max quantity should be greater than Min quantity.");
      return;
    }
    // const isRangeTask = !text;
    let payload;

    if (isRangeTask) {
      payload = {
        todoType: "engineering",
        title: services,
        standardReading: [{ min: parseFloat(min), max: parseFloat(max) }],
        equipmentType: equipment.equipmentType,
        equipmentDetails: {
          name: equipment.equipmentName,
          equipmentId: equipment.id
        },
      };
    } else {
      const servicesArray = services
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      payload = {
        todoType: "engineering",
        services: servicesArray,
        text,
        completed: false,
        completedAt: null,
      };
    }

    try {
      const { response, error } = await apiHelper(
        "POST",
        "todos?type=engineering",
        {},
        payload
      );
      if (response) {
        toast.success(response?.data?.message || "Task created successfully");
        toggleModal();
        clearFields();
        fetchRangeTasks(taskId); 
      } else {
        toast.error(error?.response?.data?.message || "Failed to create task");
      }
    } catch (err) {
      toast.error("Unexpected error occurred");
      console.error(err);
    }
  };

  const handleDelete = async () => {
    try {
      const { response, error } = await apiHelper(
        "DELETE",
        `todos/${selectedTask._id}`
      );
      if (response) {
        toast.success("Task deleted successfully");
        toggleRemoveModal();
        fetchRangeTasks(taskId);
      } else {
        toast.error(error?.response?.data?.message || "Failed to delete task");
      }
    } catch (err) {
      toast.error("Unexpected error occurred while deleting task");
    }
  };

  const handleEdit = async () => {
    const isRangeTask = !text;
    let payload;

    if (isRangeTask) {
      payload = {
        title: services,
        standardReading: [{ min: parseFloat(min), max: parseFloat(max) }],
      };
    } else {
      const servicesArray = services
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      payload = {
        services: servicesArray,
        text,
      };
    }

    try {
      const { response, error } = await apiHelper(
        "PUT",
        `todos/${selectedTask._id}`,
        {},
        payload
      );
      if (response) {
        toast.success("Task updated successfully");
        toggleEditModal();
        clearFields();
        fetchRangeTasks(taskId);
      } else {
        toast.error(error?.response?.data?.message || "Failed to update task");
      }
    } catch (err) {
      toast.error("Unexpected error occurred");
    }
  };

  const headers = ["#", "Title", "Min", "Max", "Action"];
  const data = rangeTasks.map((task, index) => [
    index + 1,
    task.title || "-",
    task.standardReading?.[0]?.min ?? "-",
    task.standardReading?.[0]?.max ?? "-",
    <div className="d_flex actionBtn" key={`action-${index}`}>
      <button
        onClick={() => {
          setSelectedTask(task);
          toggleRemoveModal();
        }}
      >
        <Image src={images.delIcon} alt="delete" width={20} height={20} />
      </button>
      <button
        onClick={() => {
          setSelectedTask(task);
          setServices(task.title || "");
          setText(""); // Range task has no text
          setMin(task.standardReading?.[0]?.min ?? "");
          setMax(task.standardReading?.[0]?.max ?? "");
          toggleEditModal();
        }}
      >
        <Image src={images.editIcon} alt="edit" width={20} height={20} />
      </button>
    </div>,
  ]);

  return (
    <DashboardLayout>
      <div className="bg equipmentList">
        <Back title={"Back to To-Do List"} />
        <h2 className="heading mt-2">To-Do-List</h2>
        <p className="heading2 mb-2">{equipment.equipmentName}</p>

        <div className="d_flex editId mb-2">
          <Button className="cta btn1 mt-2">
            Equipment ID: {equipment.equipmentId}
          </Button>
          <Button className="cta btn1 mt-2">
            Location: {equipment.location}
          </Button>
        </div>

        <div className="d_flexBetween my-2">
          <p className="title2">Custom Checklist</p>
          <Button className="cta" onClick={toggleModal}>
            <Image src={images.add} alt="" />
            Add Prerequisites
          </Button>
        </div>

        <EquipmentTable headers={headers} data={data} />

        {/* Add Modal */}
        <GlobalModal
          isOpen={modalOpen}
          onClose={toggleModal}
          onSubmit={handleCreated}
        >
          <h2 className="heading text-center">Add Prerequisites</h2>

          <InputField
            label="Title / Services"
            value={services}
            onChange={(e) => setServices(e.target.value)}
            placeholder="e.g. Gas"
          />

          {!text && (
            <>
              <InputField
                label="Min"
                type="number"
                value={min}
                onChange={(e) => setMin(e.target.value)}
              />
              <InputField
                label="Max"
                type="number"
                value={max}
                onChange={(e) => setMax(e.target.value)}
              />
            </>
          )}
          <Button className="cta" onClick={handleCreated}>
            Add
          </Button>
        </GlobalModal>

        {/* Edit Modal */}
        <GlobalModal
          isOpen={modalEdit}
          onClose={toggleEditModal}
          onSubmit={handleEdit}
        >
          <h2 className="heading text-center">Edit Task</h2>
          <InputField
            label="Title / Services"
            value={services}
            onChange={(e) => setServices(e.target.value)}
          />
          {!text && (
            <>
              <InputField
                label="Min"
                type="number"
                value={min}
                onChange={(e) => setMin(e.target.value)}
              />
              <InputField
                label="Max"
                type="number"
                value={max}
                onChange={(e) => setMax(e.target.value)}
              />
            </>
          )}
          <Button className="cta" onClick={handleEdit}>
            Edit
          </Button>
        </GlobalModal>

        {/* Delete Confirmation Modal */}
        <GlobalModal
          isOpen={removeModal}
          onClose={toggleRemoveModal}
          closeBtn={false}
          modalBodyClass="remove-modal-main"
        >
          <div className="remove-modal">
            <h5>Remove Task</h5>
            <p>
              Are you sure you want to remove this task from the to-do-list?
            </p>
            <div>
              <button onClick={toggleRemoveModal}>Cancel</button>
              <button onClick={handleDelete}>Remove</button>
            </div>
          </div>
        </GlobalModal>
      </div>
    </DashboardLayout>
  );
}

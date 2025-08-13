"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import Image from "next/image";
import images from "../../../../public/assets/images";
import { useState } from "react";
import Tabs from "@/app/component/Tabs";
import Accordion from "@/app/component/Accordion";
import { Button } from "react-bootstrap";
import GlobalModal from "@/app/component/GlobalModal";
import InputField from "@/app/component/InputField";
export default function ToDoList2() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [modalEdit, setModalEdit] = useState(false);
  const [removeModal, setRemoveModal] = useState(false);

  const toggleRemoveModal = () => {
    setRemoveModal((prev) => !prev);
  };

  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };
  const toggleEditModal = () => {
    setModalEdit((prev) => !prev);
  };
  const accordionData = [
    {
      title: "Dusting",
      content: (
        <div className="d_flexBetween accordionActions">
          <ul>
            <li>
              Dust all surfaces, including furniture, shelves, and light
              fixtures.
            </li>
            <li>
              Dust all surfaces, including furniture, shelves, and light
              fixtures.
            </li>
            <li>
              Dust all surfaces, including furniture, shelves, and light
              fixtures.
            </li>
            <li>
              Dust all surfaces, including furniture, shelves, and light
              fixtures.
            </li>
          </ul>
          <span className="d_flex">
            <button onClick={toggleRemoveModal}>
              <Image src={images.delIcon} alt="add" width={20} height={20} />
            </button>
            <button onClick={toggleEditModal}>
              <Image src={images.editIcon} alt="add" width={20} height={20} />
            </button>
          </span>
        </div>
      ),
    },
    {
      title: "Sanitization",
      content: (
        <div className="d_flexBetween accordionActions">
          <ul>
            <li>Wipe down high-touch surfaces with disinfectant.</li>
            <li>Sanitize bathroom sinks, counters, and toilet handles.</li>
            <li>Replace used towels and linens with fresh ones.</li>
          </ul>
          <span className="d_flex">
            <button onClick={toggleRemoveModal}>
              <Image src={images.delIcon} alt="add" width={20} height={20} />
            </button>
            <button onClick={toggleEditModal}>
              <Image src={images.editIcon} alt="add" width={20} height={20} />
            </button>
          </span>
        </div>
      ),
    },
    {
      title: "Restocking",
      content: (
        <div className="d_flexBetween accordionActions">
          <ul>
            <li>Wipe down high-touch surfaces with disinfectant.</li>
            <li>Sanitize bathroom sinks, counters, and toilet handles.</li>
            <li>Replace used towels and linens with fresh ones.</li>
          </ul>
          <span className="d_flex">
            <button onClick={toggleRemoveModal}>
              <Image src={images.delIcon} alt="add" width={20} height={20} />
            </button>
            <button onClick={toggleEditModal}>
              <Image src={images.editIcon} alt="add" width={20} height={20} />
            </button>
          </span>
        </div>
      ),
    },
    {
      title: "Dusting",
      content: (
        <div className="d_flexBetween accordionActions">
          <ul>
            <li>
              Dust all surfaces, including furniture, shelves, and light
              fixtures.
            </li>
            <li>
              Dust all surfaces, including furniture, shelves, and light
              fixtures.
            </li>
            <li>
              Dust all surfaces, including furniture, shelves, and light
              fixtures.
            </li>
            <li>
              Dust all surfaces, including furniture, shelves, and light
              fixtures.
            </li>
          </ul>
          <span className="d_flex">
            <button onClick={toggleRemoveModal}>
              <Image src={images.delIcon} alt="add" width={20} height={20} />
            </button>
            <button onClick={toggleEditModal}>
              <Image src={images.editIcon} alt="add" width={20} height={20} />
            </button>
          </span>
        </div>
      ),
    },
    {
      title: "Sanitization",
      content: (
        <div className="d_flexBetween accordionActions">
          <ul>
            <li>Wipe down high-touch surfaces with disinfectant.</li>
            <li>Sanitize bathroom sinks, counters, and toilet handles.</li>
            <li>Replace used towels and linens with fresh ones.</li>
          </ul>
          <span className="d_flex">
            <button onClick={toggleRemoveModal}>
              <Image src={images.delIcon} alt="add" width={20} height={20} />
            </button>
            <button onClick={toggleEditModal}>
              <Image src={images.editIcon} alt="add" width={20} height={20} />
            </button>
          </span>
        </div>
      ),
    },
    {
      title: "Restocking",
      content: (
        <div className="d_flexBetween accordionActions">
          <ul>
            <li>Wipe down high-touch surfaces with disinfectant.</li>
            <li>Sanitize bathroom sinks, counters, and toilet handles.</li>
            <li>Replace used towels and linens with fresh ones.</li>
          </ul>
          <span className="d_flex">
            <button onClick={toggleRemoveModal}>
              <Image src={images.delIcon} alt="add" width={20} height={20} />
            </button>
            <button onClick={toggleEditModal}>
              <Image src={images.editIcon} alt="add" width={20} height={20} />
            </button>
          </span>
        </div>
      ),
    },
  ];
  // Tabs Data
  const tabsData = [
    {
      label: "Deluxe Room",
      content: <Accordion data={accordionData} />,
    },
    {
      label: "Family Room",
      content: <Accordion data={accordionData} />,
    },
    {
      label: "Suite",
      content: <Accordion data={accordionData} />,
    },
    {
      label: "Quad Room",
      content: <Accordion data={accordionData} />,
    },
    {
      label: "King Room",
      content: <Accordion data={accordionData} />,
    },
  ];

  return (
    <DashboardLayout>
      <div className="bg">
        <div className="d_flexBetween">
          <h2 className="heading my-3">To-Do-List</h2>
          <Button className="cta add_btn">
            Add
          </Button>
        </div>
        <p className="desc mb-2">
          Here’s a comprehensive list of tasks to keep you on track. Review and
          manage your daily responsibilities effortlessly.
        </p>
        <div className="searchField mb-2">
          <Image src={images.searchIcon} alt="Search" />
          <input type="search" placeholder="Search here" />
        </div>
        <Tabs tabsData={tabsData} />
      </div>
      <GlobalModal
        isOpen={modalOpen}
        onClose={toggleModal}
        closeBtn={true}
        modalBodyClass="create-task-modal"
      >
        <h2 className="heading text-start">Add Tasks</h2>

        <InputField
          label="Room Type"
          type="text"
          placeholder="Deluxe"
          required
        />
        <div className="border-bottom my-3"></div>
        <InputField
          label="Service Name"
          type="text"
          placeholder="Dusting"
          required
        />
        <div className="bg ser_details">
          <ul>
            <li>
              Dust all surfaces, including furniture, shelves, and light
              fixtures.
            </li>
            <li>
              Dust all surfaces, including furniture, shelves, and light
              fixtures.
            </li>
            <li>
              Dust all surfaces, including furniture, shelves, and light
              fixtures.
            </li>
            <li>
              Dust all surfaces, including furniture, shelves, and light
              fixtures.
            </li>
          </ul>
        </div>
        <Button className="cta">Add</Button>
      </GlobalModal>
      <GlobalModal
        isOpen={modalEdit}
        onClose={toggleEditModal}
        closeBtn={true}
        modalBodyClass="create-task-modal"
      >
        <h2 className="heading text-start">Edit Tasks</h2>

        <InputField
          label="Room Type"
          type="text"
          placeholder="Deluxe"
          required
        />
        <div className="border-bottom my-3"></div>
        <InputField
          label="Service Name"
          type="text"
          placeholder="Dusting"
          required
        />
        <div className="bg ser_details">
          <ul>
            <li>
              Dust all surfaces, including furniture, shelves, and light
              fixtures.
            </li>
            <li>
              Dust all surfaces, including furniture, shelves, and light
              fixtures.
            </li>
            <li>
              Dust all surfaces, including furniture, shelves, and light
              fixtures.
            </li>
            <li>
              Dust all surfaces, including furniture, shelves, and light
              fixtures.
            </li>
          </ul>
        </div>
        <Button className="cta" onClick={toggleEditModal}>
          Add
        </Button>
      </GlobalModal>
      <GlobalModal
        isOpen={removeModal}
        onClose={toggleRemoveModal}
        closeBtn={false}
        modalBodyClass="remove-modal-main"
      >
        <div className="remove-modal">
          <h5>Remove Task</h5>
          <p>
            Are you sure you want to remove this credentials?Are you sure you
            want to remove this task from the to-do-list?
          </p>
          <div>
            <button onClick={toggleRemoveModal}>Cancel</button>
            <button onClick={toggleRemoveModal}>Remove</button>
          </div>
        </div>
      </GlobalModal>
    </DashboardLayout>
  );
}

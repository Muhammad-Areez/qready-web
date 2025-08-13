"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import Image from "next/image";
import DashboardLayout from "@/app/component/DashboardLayout";
import Back from "@/app/component/Back";
import images from "../../../../public/assets/images";
import { useRouter } from "next/navigation";
import GlobalModal from "@/app/component/GlobalModal";
import { useState } from "react";
import Link from "next/link";
import { Button } from "react-bootstrap";
import InputField from "@/app/component/InputField";
export default function RoomsList() {
  const router = useRouter();

  const nextPage = () => {
    router.push("/front-desk/room-profile");
  };
  const [modalOpen, setModalOpen] = useState(false);
  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };
  return (
    <DashboardLayout>
      <div className="bg room_lists">
        <h2 className="heading my-3">Rooms List</h2>
        <div className="searchField">
          <Image src={images.searchIcon} alt="Search" />
          <input type="search" placeholder="Search here" />
        </div>
        <div className="roomsData">
          <Image src={images.data} alt="box" className="databox" />
          <p className="title2">Oops! No room type added yet?</p>
          <p className="para">
            Click the button below to add your first room type and get started.
          </p>
          <Button className="cta" onClick={toggleModal}>
            <Image src={images.add} alt="add" width={20} height={20} />
            Add Room Type
          </Button>
        </div>
      </div>
      <GlobalModal
        isOpen={modalOpen}
        onClose={toggleModal}
        closeBtn={true}
        modalBodyClass="create-task-modal"
      >
        <div className="d_flexStart mb-3">
          <h2 className="heading">Add Members</h2>
          <p className="desc">
            Please enter the equipment type you want to add.
          </p>
        </div>
        <InputField
          label="Room Type"
          type="text"
          placeholder="Deluxe"
          required
        />
        <Button className="cta" onClick={toggleModal}>
          Add
        </Button>
      </GlobalModal>
    </DashboardLayout>
  );
}

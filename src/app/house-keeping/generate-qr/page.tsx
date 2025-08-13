"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import { Button } from "react-bootstrap";
import InputField from "@/app/component/InputField";
import React, { useState, useEffect, useRef } from "react";
import Back from "@/app/component/Back";
import { toast } from "react-toastify";
import { apiHelper } from "../../../../services";
import QRCode from "react-qr-code";
import GlobalModal from "@/app/component/GlobalModal";
import { toPng } from "html-to-image";
export default function EngineeringTaskDetails() {
  const router = useRouter();
  const qrRef = useRef(null);
  const [roomNumber, setRoomNumber] = useState("");
  const [roomType, setRoomType] = useState("");
  const [roomName, setRoomName] = useState("");
  const [floorNumber, setFloorNumber] = useState("");
  const [qrCode, setQrCode] = useState("");
  const [modalOpen, setModalOpen] = useState(false);
  const qrCodeOnlyRef = useRef(null);

  const toggleModal = () => setModalOpen((prev) => !prev);

  useEffect(() => {
    const storedData = localStorage.getItem("roomData");
    if (storedData) {
      const roomData = JSON.parse(storedData);
      setRoomNumber(roomData.roomNumber || "");
      setRoomType(roomData.roomType || "");
      setRoomName(roomData.roomName || "");
      setFloorNumber(roomData.floorNumber || "");
    }
  }, []);

  const handleGenerateQr = () => {
    if (!roomNumber) {
      toast.error("Room Number field can't be empty.");
      return;
    }
    if (!roomName) {
      toast.error("Room Name field can't be empty.");
      return;
    }
    if (!roomType) {
      toast.error("Room Type field can't be empty.");
      return;
    }
    if (!floorNumber) {
      toast.error("Floor Number field can't be empty.");
      return;
    }  
    const qrData = JSON.stringify({
      roomNumber,
      roomType,
      roomName,
      floorNumber,
    });
    setQrCode(qrData);
    toggleModal();
  };

  const handleDownload = async () => {
    if (!qrCodeOnlyRef.current) return toast.error("QR code not generated");
  
    try {
      const dataUrl = await toPng(qrCodeOnlyRef.current);
      const link = document.createElement("a");
      link.href = dataUrl;
      link.download = `room_qr_${roomNumber || "code"}.png`;
      link.click();
      toast.success("QR code downloaded successfully");
    } catch (err) {
      toast.error("Failed to download QR code");
      console.error("Download Error:", err);
    }
  };
  

  const handleAdd = async () => {
    const roomData = {
      roomNumber,
      roomType,
      roomName,
      floorNumber,
      qrCode,
    };

    try {
      const { response, error } = await apiHelper(
        "POST",
        "rooms",
        {},
        roomData
      );

      if (response) {
        toast.success(response?.data?.message || "Room added successfully");
        router.push("/house-keeping/dashboard");
      } else {
        toast.error(error?.response?.data?.message || "Failed to Add Room");
        console.error("API Error:", error);
      }
    } catch (err) {
      toast.error("Unexpected error occurred");
      console.error("Exception:", err);
    }
  };

  return (
    <DashboardLayout>
      <div className="d_flexBetween">
        <Back title="Back to Room Details" />
      </div>
      <h2 className="heading my-3">Generate QR Code</h2>
      <div className="bg generateQr">
        <h2 className="heading text-center my-3">Room Details</h2>

        <InputField
          label="Room Number"
          type="number"
          placeholder="Enter room number"
          value={roomNumber}
          onChange={(e) => setRoomNumber(Number(e.target.value))}
          required
        />
        <InputField
          label="Room Name"
          type="text"
          placeholder="ABC"
          value={roomName}
          onChange={(e) => setRoomName(e.target.value)}
          required
        />
        <InputField
          label="Room Type"
          type="text"
          placeholder="Deluxe"
          value={roomType}
          onChange={(e) => setRoomType(e.target.value)}
          required
        />
        <InputField
          label="Floor Number"
          type="number"
          placeholder="01"
          value={floorNumber}
          onChange={(e) => setFloorNumber(Number(e.target.value))}
          required
        />

        <Button className="cta" onClick={handleGenerateQr} 
          disabled={!roomNumber || !roomName || !roomType || !floorNumber} >
          Generate QR Code
        </Button>
      </div>

      {/* QR Code Modal */}
      <GlobalModal
        isOpen={modalOpen}
        onClose={toggleModal}
        closeBtn={true}
        modalBodyClass="remove-modal-main"
      >
        <div className="remove-modal qrModal" ref={qrRef}>
          {qrCode && (
            <>
              <h4 className="mb-3">QR Code Preview</h4>

              <div ref={qrCodeOnlyRef} className="qrCodePreview mb-3">
                <QRCode value={qrCode} size={200} />
              </div>

              <Button className="cta" onClick={handleDownload}>
                Download
              </Button>
              <Button className="cta" onClick={handleAdd}>
                Create Room
              </Button>
            </>
          )}
        </div>
      </GlobalModal>
    </DashboardLayout>
  );
}

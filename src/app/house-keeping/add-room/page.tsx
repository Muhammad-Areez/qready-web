// "use client";
// import "bootstrap/dist/css/bootstrap.min.css";
// import DashboardLayout from "../../component/DashboardLayout";
// import { useRouter, useSearchParams } from "next/navigation";
// import images from "../../../../public/assets/images";
// import Image from "next/image";
// import Back from "@/app/component/Back";
// import { Col, Row, Button } from "react-bootstrap";
// import InputField from "@/app/component/InputField";
// import Textarea from "@/app/component/Textarea";
// import React, { useState, useEffect } from "react";
// import Link from "next/link";
// import { apiHelper } from "../../../../services";
// import { toast } from "react-toastify";

// export default function EngineeringTaskDetails() {
//   const router = useRouter();
//   const [text, setText] = useState();
//   const [employeeData, setEmployeeData] = useState(null);
//   const [roomNumber, setRoomNumber] = useState("");
//   const [roomType, setRoomType] = useState("");
//   const [location, setLocation] = useState("");
//   const [roomName, setRoomName] = useState("");
//   const [floorNumber, setFloorNumber] = useState("");
//   const [occupancyStatus, setOccupancyStatus] = useState("");
//   const [description, setDescription] = useState("");
//   const [qrCode, setQrCode] = useState("");

//   const handleAdd = async () => {
//     const employeeData = {
//       roomNumber,
//       roomType,
//       location,
//       roomName,
//       floorNumber,
//       occupancyStatus,
//       description,
//     };

//     try {
//       const { response, error } = await apiHelper(
//         "POST",
//         "rooms",
//         {},
//         employeeData
//       );

//       if (response) {
//         toast.success(response?.data?.message || "Room added successfully");
//         setTimeout(() => {
//           router.push("/house-keeping/dashboard");
//         }, 2000);
//       } else {
//         toast.error(error?.response?.data?.message || "Failed to Add Room");
//         console.error("API Error:", error);
//       }
//     } catch (err) {
//       toast.error("Unexpected error occurred");
//       console.error("Exception:", err);
//     }
//   };

//   return (
//     <DashboardLayout>
//       <div className="bg">
//         <div className=" d_flexBetween">
//           <Back title={"Back to Rooms"} />
//           <span className="d_flex editId"></span>
//         </div>
//         <h2 className="heading my-3">Add Room</h2>
//         <Row className="">
//           <Col xs={12} md={6}>
//             <InputField
//               label="Room Number"
//               type="number"
//               placeholder="Enter room number"
//               value={roomNumber}
//               onChange={(e) => setRoomNumber(Number(e.target.value))}
//               required
//             />

//             <InputField
//               label="Room Type"
//               type="text"
//               placeholder="Deluxe"
//               value={roomType}
//               onChange={(e) => setRoomType(e.target.value)}
//               required
//             />
//              <InputField
//               label="Qr Code"
//               type="text"
//               value={qrCode}
//               placeholder="Enter Qr Code"
//               onChange={(e) => setQrCode(e.target.value)}
//               required
//             />
//             <InputField
//               label="Location"
//               type="text"
//               value={location}
//               placeholder="floor 1"
//               onChange={(e) => setLocation(e.target.value)}
//               required
//             />
//           </Col>
//           <Col xs={12} md={6}>
//             <InputField
//               label="Room Name"
//               type="text"
//               placeholder="ABC"
//               value={roomName}
//               onChange={(e) => setRoomName(e.target.value)}
//               required
//             />
//             <InputField
//               label="Floor Number"
//               type="number"
//               placeholder="01 "
//               value={floorNumber}
//               onChange={(e) => setFloorNumber(Number(e.target.value))}
//               required
//             />
//             <InputField
//               label="Occupancy Status"
//               type="text"
//               placeholder="Vacant"
//               value={occupancyStatus}
//               onChange={(e) => setOccupancyStatus(e.target.value)}

//               required
//             />
//           </Col>
//         </Row>
//         <Textarea
//           label="Description"
//           placeholder="Add Details"
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//         />
//       </div>
//       <Button className="cta taskbtn mt-3" onClick={handleAdd}>
//         Save
//       </Button>
//     </DashboardLayout>
//   );
// }
"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import images from "../../../../public/assets/images";
import Image from "next/image";
import Back from "@/app/component/Back";
import { Col, Row, Button } from "react-bootstrap";
import InputField from "@/app/component/InputField";
import Textarea from "@/app/component/Textarea";
import React, { useState } from "react";
import Link from "next/link";
import Selects from "@/app/component/Selects";
import { toast } from "react-toastify";

export default function EngineeringTaskDetails() {
  const router = useRouter();
  const [roomNumber, setRoomNumber] = useState("");
  const [roomType, setRoomType] = useState("");
  const [location, setLocation] = useState("");
  const [roomName, setRoomName] = useState("");
  const [floorNumber, setFloorNumber] = useState("");
  const [occupancyStatus, setOccupancyStatus] = useState("");
  const [description, setDescription] = useState("");
  const [qrCode, setQrCode] = useState("");

  const handleAdd = () => {
    if (!roomNumber) {
      toast.error("Room Number field can't be empty.");
      return;
    }
    if (!roomType) {
      toast.error("Room Type field can't be empty.");
      return;
    }
    if (!location) {
      toast.error("Location field can't be empty.");
      return;
    }
    if (!roomName) {
      toast.error("Room Name field can't be empty.");
      return;
    }
    if (!floorNumber) {
      toast.error("Floor Number field can't be empty.");
      return;
    }
    if (!occupancyStatus) {
      toast.error("Occupancy Status field can't be empty.");
      return;
    }
    const roomData = {
      roomNumber,
      roomType,
      qrCode,
      location,
      roomName,
      floorNumber,
      occupancyStatus,
      description,
    };

    // Save data to localStorage
    localStorage.setItem("roomData", JSON.stringify(roomData));

    // Navigate to dashboard
    router.push("/house-keeping/generate-qr");
  };

  return (
    <DashboardLayout>
      <div className="bg">
        <div className="d_flexBetween">
          <Back title={"Back to Rooms"} />
          <span className="d_flex editId"></span>
        </div>
        <h2 className="heading my-3">Add Room</h2>
        <Row>
          <Col xs={12} md={6}>
            <InputField
              label="Room Number"
              type="number"
              placeholder="Enter room number"
              value={roomNumber}
              onChange={(e) => setRoomNumber(Number(e.target.value))}
              required
            />
            {/* <InputField
              label="Room Type"
              type="text"
              placeholder="Deluxe"
              value={roomType}
              onChange={(e) => setRoomType(e.target.value)}
              required
            /> */}
            <Selects
              label="Room Type"
              placeholder="Select Room Type"
              options={[
                { value: "Deluxe", label: "Deluxe" },
                { value: "Family", label: "Family" },
                { value: "Suite", label: "Suite" },
              ]}
              handleChange={(e) => setRoomType(e.target.value)}
              value={roomType}
            />
            {/* <InputField
              label="Qr Code"
              type="text"
              value={qrCode}
              placeholder="Enter Qr Code"
              onChange={(e) => setQrCode(e.target.value)}
              required
            /> */}
            <InputField
              label="Location"
              type="text"
              value={location}
              placeholder="floor 1"
              onChange={(e) => setLocation(e.target.value)}
              required
            />
          </Col>
          <Col xs={12} md={6}>
            <InputField
              label="Room Name"
              type="text"
              placeholder="ABC"
              value={roomName}
              onChange={(e) => setRoomName(e.target.value)}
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
            <InputField
              label="Occupancy Status"
              type="text"
              placeholder="Vacant"
              value={occupancyStatus}
              onChange={(e) => setOccupancyStatus(e.target.value)}
              required
            />
          </Col>
        </Row>
        <Textarea
          label="Description"
          placeholder="Add Details"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
      </div>
      <Button className="cta taskbtn mt-3" onClick={handleAdd}>
        Next
      </Button>
    </DashboardLayout>
  );
}

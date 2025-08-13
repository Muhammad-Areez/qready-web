// "use client";
// import "bootstrap/dist/css/bootstrap.min.css";
// import DashboardLayout from "../../component/DashboardLayout";
// import { useRouter } from "next/navigation";
// import images from "../../../../public/assets/images";
// import Image from "next/image";
// import Back from "@/app/component/Back";
// import { Col, Row, Button } from "react-bootstrap";
// import InputField from "@/app/component/InputField";
// import Selects from "@/app/component/Selects";
// import React, { useState } from "react";
// import { apiHelper } from "../../../../services";
// import { toast } from "react-toastify";

// export default function AddHsEmployees() {
//   const router = useRouter();
//   const [isLoading, setIsLoading] = useState(false);
//   const [fullName, setFullName] = useState("");
//   const [email, setEmail] = useState("");
//   const [phone, setPhone] = useState("");
//   const [jobTitle, setJobTitle] = useState("");
//   const [department, setDepartment] = useState("");
//   const [dateOfJoining, setDateOfJoining] = useState("");
//   const [role, setRole] = useState("");

//   const onSubmit = async () => {
//     setIsLoading(true);

//     if (
//       !fullName ||
//       !email ||
//       !phone ||
//       !jobTitle ||
//       !department ||
//       !dateOfJoining ||
//       !role
//     ) {
//       console.log(fullName, email, phone, jobTitle, department, dateOfJoining);
//       toast.error("Please fill in all required fields.");
//       setIsLoading(false);
//       return;
//     }

//     const body = {
//       fullName,
//       email,
//       phone,
//       jobTitle,
//       department,
//       dateOfJoining,
//       role,
//     };

//     try {
//       const { response, error } = await apiHelper(
//         "POST",
//         "employee/add",
//         {},
//         body
//       );

//       console.log("API Response:", response);

//       if (response) {
//         setIsLoading(false);
//         toast.success(response?.data?.message || "Employee added successfully");
//         router.push("/property-management/previewDetails");
//       } else {
//         setIsLoading(false);
//         toast.error("Error adding employee");
//         console.log("Error Response:", error); // Debugging
//       }
//     } catch (err) {
//       setIsLoading(false);
//       toast.error("Unexpected error occurred");
//       console.error("API Call Error:", err);
//     }
//   };

//   const nextPage = () => {
//     router.push("/property-management/engineer-previewDetails");
//   };
//   return (
//     <DashboardLayout>
//       <div className="bg">
//         <Back title={"Back to Engineers"} />
//         <h2 className="heading my-3">Add Employee Details</h2>
//         <Row className="">
//           <Col xs={12} md={6} lg={6}>
//             <InputField
//               label="Employee Name"
//               type="text"
//               placeholder="Mike Smith"
//               value={fullName}
//               onChange={(e) => setFullName(e.target.value)}
//               required
//             />
//             <InputField
//               label="Employee Email"
//               type="email"
//               placeholder="mikesmith@gmail.com"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               required
//             />
//             <Selects
//               label="Job Title"
//               placeholder="Select Job Title"
//               value={jobTitle}
//               handleChange={(e) => setJobTitle(e.target.value)}
//               options={[
//                 { value: "Staff", label: "Staff" },
//                 { value: "Manager", label: "Manager" },
//               ]}
//             />
//             <InputField
//               label="Date of Joining"
//               type="date"
//               value={dateOfJoining}
//               onChange={(e) => setDateOfJoining(e.target.value)}
//               required
//             />
//           </Col>
//           <Col xs={12} md={6} lg={6}>
//             <InputField
//               label="Phone Number"
//               type="number"
//               placeholder="+1 000 000 0000"
//               value={phone}
//               onChange={(e) => setPhone(e.target.value)}
//               required
//             />
//             <Selects
//               label="Department"
//               placeholder="Select Department"
//               value={department}
//               handleChange={(e) => setDepartment(e.target.value)}
//               options={[
//                 { value: "Housekeeping", label: "Housekeeping" },
//                 { value: "Engineering", label: "Engineering" },
//                 { value: "Front Desk", label: "Front Desk" },
//               ]}
//             />
//             <Selects
//               label="Role"
//               placeholder="Select Role"
//               value={department}
//               handleChange={(e) => setRole(e.target.value)}
//               options={[
//                 { value: "Housekeeping", label: "Housekeeping" },
//                 { value: "Engineering", label: "Engineering" },
//                 { value: "Front Desk", label: "Front Desk" },
//               ]}
//             />
//           </Col>
//         </Row>
//       </div>
//       <Button
//         className="cta taskbtn mt-3"
//         onClick={onSubmit}
//         disabled={isLoading}
//       >
//         {isLoading ? "Submitting..." : "Next"}
//       </Button>
//     </DashboardLayout>
//   );
// }
"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import Back from "@/app/component/Back";
import { Col, Row, Button } from "react-bootstrap";
import InputField from "@/app/component/InputField";
import Selects from "@/app/component/Selects";
import React, { useState } from "react";
import { toast } from "react-toastify";

export default function AddHsEmployees() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [department, setDepartment] = useState("");
  const [dateOfJoining, setDateOfJoining] = useState("");
  const [role, setRole] = useState("");

  const onSubmit = () => {
    setIsLoading(true);

    // Check if all fields are filled
    if (
      !fullName ||
      !email ||
      !phone ||
      !jobTitle ||
      !department ||
      !dateOfJoining ||
      !role
    ) {
      toast.error("Please fill in all required fields.");
      setIsLoading(false);
      return;
    }

    const employeeData = {
      fullName,
      email,
      phone,
      jobTitle,
      department,
      dateOfJoining,
      role,
    };

    // Save data in localStorage
    localStorage.setItem("employeeData", JSON.stringify(employeeData));

    // Redirect to preview page
    router.push("/property-management/previewDetails");
  };

  return (
    <DashboardLayout>
      <div className="bg">
        <Back title={"Back to Engineers"} />
        <h2 className="heading my-3">Add Employee Details</h2>
        <Row>
          <Col xs={12} md={6} lg={6}>
            <InputField
              label="Employee Name"
              type="text"
              placeholder="Mike Smith"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              required
            />
            <InputField
              label="Employee Email"
              type="email"
              placeholder="mikesmith@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
            <Selects
              label="Job Title"
              placeholder="Select Job Title"
              value={jobTitle}
              handleChange={(e) => setJobTitle(e.target.value)}
              options={[
                { value: "Staff", label: "Staff" },
                { value: "Manager", label: "Manager" },
              ]}
            />
            <InputField
              label="Date of Joining"
              type="date"
              value={dateOfJoining}
              onChange={(e) => setDateOfJoining(e.target.value)}
              required
            />
          </Col>
          <Col xs={12} md={6} lg={6}>
            <InputField
              label="Phone Number"
              type="number"
              placeholder="+1 000 000 0000"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
            />
            <Selects
              label="Department"
              placeholder="Select Department"
              value={department}
              handleChange={(e) => setDepartment(e.target.value)}
              options={[
                { value: "Housekeeping", label: "Housekeeping" },
                { value: "Engineering", label: "Engineering" },
                { value: "Front Desk", label: "Front Desk" },
              ]}
            />
            <Selects
              label="Role"
              placeholder="Select Role"
              value={role}
              handleChange={(e) => setRole(e.target.value)}
              options={[
                { value: "Housekeeping", label: "Housekeeping" },
                { value: "Engineering", label: "Engineering" },
                { value: "Front Desk", label: "Front Desk" },
              ]}
            />
          </Col>
        </Row>
      </div>
      <Button
        className="cta taskbtn mt-3"
        onClick={onSubmit}
        disabled={isLoading}
      >
        {isLoading ? "Submitting..." : "Next"}
      </Button>
    </DashboardLayout>
  );
}

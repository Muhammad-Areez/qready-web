// "use client";
// import React, { useEffect, useState } from "react";
// import { useParams, useRouter, useSearchParams } from "next/navigation";
// import { apiHelper } from "../../../../services";
// import { toast } from "react-toastify";
// import DashboardLayout from "../../component/DashboardLayout";
// import Back from "@/app/component/Back";
// import { Col, Row, Button, Spinner } from "react-bootstrap";
// import InputField from "@/app/component/InputField";
// import Selects from "@/app/component/Selects";
// import images from "../../../../public/assets/images";
// import Image from "next/image";
// import Link from "next/link";
// import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
// import { faRocketchat } from "@fortawesome/free-brands-svg-icons";

// export default function EmployeeDetails() {
//   const router = useRouter();
//   const searchParams = useSearchParams();
//   const id = searchParams.get("id");

//   const [employee, setEmployee] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const fetchEmployee = async () => {
//       setLoading(true);
//       const { response, error } = await apiHelper("GET", `employees/${id}`);
//       setLoading(false);

//       if (response) {
//         setEmployee(response.data?.data);
//         toast.success("Employee details fetched successfully");
//       } else {
//         toast.error("Failed to fetch employee details.");
//       }
//     };

//     fetchEmployee();
//   }, [id]);

//   const jobOptions = [
//     { value: "Staff", label: "Staff" },
//     { value: "Manager", label: "Manager" },
//   ];

//   // Find the selected option object
//   const selectedJobOption = jobOptions.find(
//     (opt) => opt.value === employee?.jobTitle
//   );

//   return (
//     <DashboardLayout>
//       <div className="bg">
//         <div className="headingSec d_flexBetween">
//           <Back title="Back to Employee Credentials Management" />
//           <span className="d_flex editId">
//             <Link
//               href={`/front-desk/personal-chat`}
//               className="d_flex messageIcon"
//             >
//               <FontAwesomeIcon icon={faRocketchat} />
//             </Link>
//           </span>
//         </div>

//         <h2 className="heading my-3">Employee Details</h2>

//         {loading ? (
//           <div className="text-center my-5">
//             <Spinner animation="border" />
//           </div>
//         ) : (
//           <Row>
//             <Col xs={12} md={6}>
//               <InputField
//                 label="Employee Name"
//                 type="text"
//                 value={employee?.fullName || ""}
//                 readOnly
//               />
//               <InputField
//                 label="Employee Email"
//                 type="email"
//                 value={employee?.email || ""}
//                 readOnly
//               />

//               <Selects
//                 label="Job Title"
//                 value={selectedJobOption || null}
//                 isDisabled
//                 placeholder="Select Role"
//                 options={jobOptions}
//               />
//               <InputField
//                 label="Date of Joining"
//                 type="date"
//                 value={
//                   employee?.dateOfJoining
//                     ? employee.dateOfJoining.slice(0, 10)
//                     : ""
//                 }
//                 readOnly
//               />
//             </Col>

//             <Col xs={12} md={6}>
//               <InputField
//                 label="Employee Id"
//                 type="text"
//                 value={employee?._id || ""}
//                 readOnly
//               />
//               <InputField
//                 label="Phone Number"
//                 type="text"
//                 value={employee?.phone || ""}
//                 readOnly
//               />
//               <InputField
//                 label="Employee Department"
//                 type="text"
//                 value={employee?.department || ""}
//                 readOnly
//               />
//             </Col>
//           </Row>
//         )}
//       </div>
//     </DashboardLayout>
//   );
// }
"use client";
import React, { useEffect, useState } from "react";
import { useParams, useRouter, useSearchParams } from "next/navigation";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import DashboardLayout from "../../component/DashboardLayout";
import Back from "@/app/component/Back";
import { Col, Row, Button, Spinner } from "react-bootstrap";
import InputField from "@/app/component/InputField";
import Selects from "@/app/component/Selects";
import images from "../../../../public/assets/images";
import Image from "next/image";
import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faRocketchat } from "@fortawesome/free-brands-svg-icons";

export default function EmployeeDetails() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const id = searchParams.get("id");

  const [employee, setEmployee] = useState(null);
  const [loading, setLoading] = useState(true);

  // const handleEditPage = (id) => {
  //   router.push(`/front-desk/edit-employees?id=${id}`);
  // };
  useEffect(() => {
    const fetchEmployee = async () => {
      setLoading(true);
      const { response, error } = await apiHelper("GET", `employees/${id}`);
      setLoading(false);

      if (response) {
        setEmployee(response.data?.data);
        toast.success("Employee details fetched successfully");
      } else {
        toast.error("Failed to fetch employee details.");
      }
    };

    fetchEmployee();
  }, [id]);

  // const jobOptions = [
  //   { value: "Staff", label: "Staff" },
  //   { value: "Manager", label: "Manager" },
  // ];

  // // Find the selected option object
  // const selectedJobOption = jobOptions.find(
  //   (opt) => opt.value === employee?.jobTitle
  // );

  return (
    <DashboardLayout>
      <div className="bg">
        <div className="headingSec d_flexBetween">
          <Back title="Back to Employee Credentials Management" />
          <span className="d_flex editId">
            <Link
              href={`/front-desk/personal-chat`}
              className="d_flex messageIcon"
            >
              <FontAwesomeIcon icon={faRocketchat} />
            </Link>
            {/* <Button
              className="cta btn1 mt-2"
              onClick={() => handleEditPage(employee?._id)}
            >
              <Image src={images.edit2} alt="" />
              Edit
            </Button> */}
            {/* <Button className="cta btn2 mt-2">Generate Credentials</Button> */}
          </span>
        </div>

        <h2 className="heading my-3">Employee Details</h2>

        {loading ? (
          <div className="text-center my-5">
            <Spinner animation="border" />
          </div>
        ) : (
          <Row>
            <Col xs={12} md={6}>
              <InputField
                label="Employee Name"
                type="text"
                value={employee?.fullName || ""}
                readOnly
              />
              <InputField
                label="Employee Email"
                type="email"
                value={employee?.email || ""}
                readOnly
              />
              <InputField
                label="Job Title"
                type="text"
                value={employee?.jobTitle || ""}
                readOnly
              />
              {/* <Selects
                label="Job Title"
                value={jobTitle || null}
                isDisabled
                placeholder="Select Role"
                options={jobTitle}
              /> */}
              <InputField
                label="Date of Joining"
                type="date"
                value={
                  employee?.dateOfJoining
                    ? employee.dateOfJoining.slice(0, 10)
                    : ""
                }
                readOnly
              />
            </Col>

            <Col xs={12} md={6}>
              <InputField
                label="Employee Id"
                type="text"
                value={employee?._id || ""}
                readOnly
              />
              <InputField
                label="Phone Number"
                type="text"
                value={employee?.phone || ""}
                readOnly
              />
              <InputField
                label="Employee Department"
                type="text"
                value={employee?.department || ""}
                readOnly
              />
            </Col>
          </Row>
        )}
      </div>
    </DashboardLayout>
  );
}

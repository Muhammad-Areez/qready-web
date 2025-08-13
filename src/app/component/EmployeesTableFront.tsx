// import React, { useState, useEffect, useMemo } from "react";
// import Table from "@mui/material/Table";
// import TableBody from "@mui/material/TableBody";
// import TableCell from "@mui/material/TableCell";
// import TableContainer from "@mui/material/TableContainer";
// import TableHead from "@mui/material/TableHead";
// import TableRow from "@mui/material/TableRow";
// import Paper from "@mui/material/Paper";
// import Image from "next/image";
// import images from "../../../public/assets/images";
// import { Button } from "react-bootstrap";
// import { useRouter } from "next/navigation";
// import GlobalModal from "./GlobalModal";
// import { apiHelper } from "../../../services";
// import { toast } from "react-toastify";
// import debounce from "lodash/debounce";
// import Pagination from "@mui/material/Pagination";

// const EmployeesTable = ({
//   heading,
//   buttonRoute,
//   buttonText,
//   onRowClick,
//   showViewDetails,
// }) => {
//   const router = useRouter();
//   const [modalOpen, setModalOpen] = useState(false);
//   const [search, setSearch] = useState("");
//   const [employees, setEmployees] = useState([]);
//   const [selectedId, setSelectedId] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [totalPages, setTotalPages] = useState(1);

//   const toggleModal = () => setModalOpen((prev) => !prev);

//   const EmployeesData = async (page = 1) => {
//     const { response, error } = await apiHelper(
//       "GET",
//       `employees?status=On-Duty&page=${page}`,
//       {},
//       null
//     );
//     if (response) {
//       const { results, totalPages } = response.data?.data || {};
//       setEmployees(results || []);
//       setTotalPages(totalPages || 1);
//       setLoading(true);
//     } else {
//       console.log(error);
//       setEmployees([]);
//       setLoading(false);
//     }
//   };

//   const fetchEmployees = async (keyword = "", page = 1) => {
//     const { response, error } = await apiHelper(
//       "GET",
//       `employee/search?keyword=${keyword}&page=${page}`,
//       {},
//       null
//     );
//     if (!error && response?.data?.results) {
//       setEmployees(response.data.results);
//       setTotalPages(response.data.totalPages || 1);
//     } else {
//       console.log(error);
//       toast.error(error?.data?.message || "Failed to search employees");
//     }
//   };

//   const handleEdit = (e, id) => {
//     e.stopPropagation();
//     router.push(`/property-management/edit-employees?id=${id}`);
//   };

//   const handleDelete = async () => {
//     if (!selectedId) return;

//     const { response, error } = await apiHelper(
//       "DELETE",
//       `admin/users/${selectedId}`,
//       {},
//       null
//     );
//     if (!error && response?.data) {
//       toast.success("Employee deleted successfully");
//       if (search.trim()) {
//         fetchEmployees(search, currentPage);
//       } else {
//         EmployeesData(currentPage);
//       }
//       toggleModal();
//     } else {
//       toast.error(error?.data?.message || "Failed to delete employee");
//     }
//   };

//   const openDeleteModal = (e, id) => {
//     e.stopPropagation();
//     setSelectedId(id);
//     toggleModal();
//   };

//   const handlePageChange = (event, newPage) => {
//     setCurrentPage(newPage);
//     if (search.trim() !== "") {
//       fetchEmployees(search, newPage);
//     } else {
//       EmployeesData(newPage);
//     }
//   };

//   useEffect(() => {
//     EmployeesData(currentPage);
//   }, []);

//   return (
//     <>
//       <div>
//         <div className="headingSec d_flexBetween">
//           <h2 className="heading">{heading}</h2>
//           <Button className="cta mt-2" onClick={() => router.push(buttonRoute)}>
//             <Image src={images.add} alt={buttonText} width={20} height={20} />
//             {buttonText}
//           </Button>
//         </div>

//         <div className="searchField">
//           <Image src={images.searchIcon} alt="Search" />
//           <input
//             type="search"
//             placeholder="Search here"
//             value={search}
//             onChange={handleSearchChange}
//           />
//         </div>

//         <TableContainer component={Paper} className="employeesTable mt-3">
//           <Table sx={{ maxWidth: "100%" }} aria-label="employee table">
//             <TableHead>
//               <TableRow>
//                 <TableCell>Employee Name</TableCell>
//                 <TableCell>Employee ID</TableCell>
//                 <TableCell>Department</TableCell>
//                 <TableCell>Job Title</TableCell>
//                 <TableCell>Contact</TableCell>
//                 <TableCell>Date of Joining</TableCell>
//                 <TableCell>Actions</TableCell>
//               </TableRow>
//             </TableHead>
//             <TableBody>
//               {employees.length === 0 ? (
//                 <TableRow>
//                   <TableCell colSpan={7} align="center">
//                     No employees found.
//                   </TableCell>
//                 </TableRow>
//               ) : (
//                 employees.map((emp) => (
//                   <TableRow
//                     key={emp._id}
//                     onClick={() => onRowClick(emp._id)}
//                     style={{ cursor: "pointer" }}
//                   >
//                     <TableCell>{emp.fullName}</TableCell>
//                     <TableCell>{emp.employeeId}</TableCell>
//                     <TableCell>{emp.department}</TableCell>
//                     <TableCell>{emp.jobTitle}</TableCell>
//                     <TableCell>
//                       <div style={{ display: "flex", flexDirection: "column" }}>
//                         <span>{emp.email}</span>
//                         <span style={{ fontSize: "12px" }}>{emp.phone}</span>
//                       </div>
//                     </TableCell>
//                     <TableCell>
//                       {new Date(emp.dateOfJoining).toLocaleDateString()}
//                     </TableCell>
//                     <TableCell>
//                       <div className="deleteId">
//                         <button
//                           onClick={(e) => openDeleteModal(e, emp._id)}
//                           className="actionBtn"
//                         >
//                           <Image
//                             src={images.delete}
//                             alt="Delete"
//                             width={20}
//                             height={20}
//                           />
//                         </button>
//                         <button
//                           className="actionBtn"
//                           onClick={(e) => handleEdit(e, emp._id)}
//                         >
//                           <Image
//                             src={images.edit}
//                             alt="Edit"
//                             width={20}
//                             height={20}
//                           />
//                         </button>
//                       </div>
//                     </TableCell>
//                   </TableRow>
//                 ))
//               )}
//             </TableBody>
//           </Table>
//         </TableContainer>

//         {/* ✅ MUI Pagination */}
//         <div className="d-flex justify-content-between align-items-center mt-3">
//           <span>Page {currentPage} of {totalPages}</span>
//           <Pagination
//             count={totalPages}
//             page={currentPage}
//             onChange={handlePageChange}
//             color="primary"
//             variant="outlined"
//             shape="rounded"
//           />
//         </div>

//         {showViewDetails && (
//           <div className="text-center mt-3">
//             <Button
//               variant="link"
//               onClick={() =>
//                 router.push("/property-management/employeeManagement")
//               }
//               style={{ color: "#d04023" }}
//             >
//               View Details
//             </Button>
//           </div>
//         )}
//       </div>

//       <GlobalModal
//         isOpen={modalOpen}
//         onClose={toggleModal}
//         closeBtn={false}
//         modalBodyClass="remove-modal-main"
//       >
//         <div className="remove-modal">
//           <h5>Delete Employee</h5>
//           <p>Are you sure you want to delete this employee?</p>
//           <div>
//             <button onClick={toggleModal}>Cancel</button>
//             <button onClick={handleDelete}>Remove</button>
//           </div>
//         </div>
//       </GlobalModal>
//     </>
//   );
// };

// export default EmployeesTable;


import React, { useState, useEffect } from "react";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableContainer from "@mui/material/TableContainer";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Paper from "@mui/material/Paper";
import Image from "next/image";
import images from "../../../public/assets/images";
import { Button } from "react-bootstrap";
import { useRouter } from "next/navigation";
import GlobalModal from "./GlobalModal";
import { apiHelper } from "../../../services";
import { toast } from "react-toastify";
import Pagination from "@mui/material/Pagination";

const EmployeesTable = ({
  heading,
  buttonRoute,
  buttonText,
  onRowClick,
  showViewDetails,
}) => {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [loading, setLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const toggleModal = () => setModalOpen((prev) => !prev);

  const EmployeesData = async (page = 1) => {
    setLoading(true);
    const { response, error } = await apiHelper(
      "GET",
      `employees?status=on-duty&page=${page}`,
      {},
      null
    );
    if (response) {
      const { results, totalPages } = response.data?.data || {};
      setEmployees(results || []);
      setFilteredEmployees(results || []);
      setTotalPages(totalPages || 1);
      setLoading(false);
    } else {
      console.log(error);
      setEmployees([]);
      setFilteredEmployees([]);
      setTotalPages(1);
      setLoading(false);
    }
  };

  const handleSearchChange = (e) => {
    const keyword = e.target.value;
    setSearch(keyword);

    if (keyword.trim() === "") {
      setFilteredEmployees(employees);
    } else {
      const filtered = employees.filter((emp) =>
        emp.fullName.toLowerCase().includes(keyword.toLowerCase()) ||
        emp.employeeId.toLowerCase().includes(keyword.toLowerCase()) ||
        (emp.department && emp.department.toLowerCase().includes(keyword.toLowerCase())) ||
        (emp.jobTitle && emp.jobTitle.toLowerCase().includes(keyword.toLowerCase())) ||
        (emp.email && emp.email.toLowerCase().includes(keyword.toLowerCase())) ||
        (emp.phone && emp.phone.toLowerCase().includes(keyword.toLowerCase()))
      );
      setFilteredEmployees(filtered);
    }
  };

  // const handleEdit = (e, id) => {
  //   e.stopPropagation();
  //   router.push(`/property-management/edit-employees?id=${id}`);
  // };

  // const handleDelete = async () => {
  //   if (!selectedId) return;

  //   const { response, error } = await apiHelper(
  //     "DELETE",
  //     `admin/users/${selectedId}`,
  //     {},
  //     null
  //   );
  //   if (!error && response?.data) {
  //     toast.success("Employee deleted successfully");
  //     // Refresh data after delete
  //     EmployeesData(currentPage);
  //     toggleModal();
  //   } else {
  //     toast.error(error?.data?.message || "Failed to delete employee");
  //   }
  // };

  // const openDeleteModal = (e, id) => {
  //   e.stopPropagation();
  //   setSelectedId(id);
  //   toggleModal();
  // };

  const handlePageChange = (event, newPage) => {
    setCurrentPage(newPage);
    setSearch(""); // reset search on page change
    EmployeesData(newPage);
  };

  useEffect(() => {
    EmployeesData(currentPage);
  }, []);

  return (
    <>
      <div>
        <div className="headingSec d_flexBetween">
          <h2 className="heading">{heading}</h2>
          {/* <Button className="cta mt-2" onClick={() => router.push(buttonRoute)}>
            <Image src={images.add} alt={buttonText} width={20} height={20} />
            {buttonText}
          </Button> */}
        </div>

        <div className="searchField">
          <Image src={images.searchIcon} alt="Search" />
          <input
            type="search"
            placeholder="Search here"
            value={search}
            onChange={handleSearchChange}
          />
        </div>

        <TableContainer component={Paper} className="employeesTable mt-3">
          <Table sx={{ maxWidth: "100%" }} aria-label="employee table">
            <TableHead>
              <TableRow>
                <TableCell>Employee Name</TableCell>
                <TableCell>Employee ID</TableCell>
                <TableCell>Department</TableCell>
                <TableCell>Job Title</TableCell>
                <TableCell>Contact</TableCell>
                <TableCell>Date of Joining</TableCell>
                {/* <TableCell>Actions</TableCell> */}
              </TableRow>
            </TableHead>
            <TableBody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    Loading...
                  </TableCell>
                </TableRow>
              ) : filteredEmployees.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={7} align="center">
                    No employees found.
                  </TableCell>
                </TableRow>
              ) : (
                filteredEmployees.map((emp) => (
                  <TableRow
                    key={emp._id}
                    onClick={() => onRowClick(emp._id)}
                    style={{ cursor: "pointer" }}
                  >
                    <TableCell>{emp.fullName}</TableCell>
                    <TableCell>{emp.employeeId}</TableCell>
                    <TableCell>{emp.department}</TableCell>
                    <TableCell>{emp.jobTitle}</TableCell>
                    <TableCell>
                      <div style={{ display: "flex", flexDirection: "column" }}>
                        <span>{emp.email}</span>
                        <span style={{ fontSize: "12px" }}>{emp.phone}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      {new Date(emp.dateOfJoining).toLocaleDateString()}
                    </TableCell>
                    {/* <TableCell>
                      <div className="deleteId">
                        <button
                          onClick={(e) => openDeleteModal(e, emp._id)}
                          className="actionBtn"
                        >
                          <Image
                            src={images.delete}
                            alt="Delete"
                            width={20}
                            height={20}
                          />
                        </button>
                        <button
                          className="actionBtn"
                          onClick={(e) => handleEdit(e, emp._id)}
                        >
                          <Image
                            src={images.edit}
                            alt="Edit"
                            width={20}
                            height={20}
                          />
                        </button>
                      </div>
                    </TableCell> */}
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>

        {/* MUI Pagination */}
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

        {showViewDetails && (
          <div className="text-center mt-3">
            <Button
              variant="link"
              onClick={() => router.push("/property-management/employeeManagement")}
              style={{ color: "#d04023" }}
            >
              View Details
            </Button>
          </div>
        )}
      </div>

      <GlobalModal
        isOpen={modalOpen}
        onClose={toggleModal}
        closeBtn={false}
        modalBodyClass="remove-modal-main"
      >
        <div className="remove-modal">
          <h5>Delete Employee</h5>
          <p>Are you sure you want to delete this employee?</p>
          <div>
            <button onClick={toggleModal}>Cancel</button>
            {/* <button onClick={handleDelete}>Remove</button> */}
          </div>
        </div>
      </GlobalModal>
    </>
  );
};

export default EmployeesTable;

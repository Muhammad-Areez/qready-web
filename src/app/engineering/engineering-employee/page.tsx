// "use client";
// import "bootstrap/dist/css/bootstrap.min.css";
// import DashboardLayout from "../../component/DashboardLayout";
// import { useRouter } from "next/navigation";
// import ListingTable from "@/app/component/ListingTable";


// export default function HousekeepingEmployee() {
//   const router = useRouter();


//   const nextPage = () => {
//     router.push("/engineering/housekeepingDailytask");
//   };

//   // const forward = () => {
//   //   router.push("/property-management/addHs-employees");
//   // };
//   const employeeColumns = [
//     { key: "name", label: "Employee Name" },
//     { key: "id", label: "Employee ID" },
//     { key: "dep", label: "Department" },

//     {
//       key: "job",
//       label: (
//         <select>
//           <option>Job Title</option>
//           <option>Staff</option>
//           <option>Manager</option>
//         </select>
//       ),
//     },
//     { key: "contact", label: "Contact" },
//     { key: "joining", label: "Date of Joining" },
//   ];

//   const employeeData = [
//     {
//       name: "Ethan Liam",
//       id: "0000",
//       dep: "Engineering",
//       job: "Engineers",
//       contact: (
//         <>
//           ethan@email.com
//           <br />
//           +1 000-000-0000
//         </>
//       ),
//       joining: "Jul 26, 2024",
//     },
//     {
//       name: "Ethan Liam",
//       id: "0000",
//       dep: "Engineering",
//       job: "Engineers",
//       contact: (
//         <>
//           ethan@email.com
//           <br />
//           +1 000-000-0000
//         </>
//       ),
//       joining: "Jul 26, 2024",
//     },
//     {
//       name: "Ethan Liam",
//       id: "0000",
//       dep: "Engineering",
//       job: "Engineers",
//       contact: (
//         <>
//           ethan@email.com
//           <br />
//           +1 000-000-0000
//         </>
//       ),
//       joining: "Jul 26, 2024",
//     },
//     {
//       name: "Ethan Liam",
//       id: "0000",
//       dep: "Engineering",
//       job: "Engineers",
//       contact: (
//         <>
//           ethan@email.com
//           <br />
//           +1 000-000-0000
//         </>
//       ),
//       joining: "Jul 26, 2024",
//     },
//     {
//       name: "Ethan Liam",
//       id: "0000",
//       dep: "Engineering",
//       job: "Engineers",
//       contact: (
//         <>
//           ethan@email.com
//           <br />
//           +1 000-000-0000
//         </>
//       ),
//       joining: "Jul 26, 2024",
//     },
//     {
//       name: "Ethan Liam",
//       id: "0000",
//       dep: "Engineering",
//       job: "Engineers",
//       contact: (
//         <>
//           ethan@email.com
//           <br />
//           +1 000-000-0000
//         </>
//       ),
//       joining: "Jul 26, 2024",
//     },
//   ];

//   return (
//     <DashboardLayout>
//       <div className="homePage bg">
//         <ListingTable
//           heading={"Engineering Employees"}
//           columns={employeeColumns}
//           data={employeeData}
//           showButton={false}
//           showSearch={true}
//           onRowClick={nextPage}
//         />
//       </div>
//     </DashboardLayout>
//   );
// }

"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import ListingTable from "@/app/component/ListingTable";
import Image from "next/image";
import images from "../../../../public/assets/images";
import { useEffect, useState, useMemo } from "react";
import GlobalModal from "@/app/component/GlobalModal";
import { debounce } from "lodash";
import { toast } from "react-toastify";
import { apiHelper } from "../../../../services";
import { Pagination } from "@mui/material";
import moment from "moment";

export default function FrontDesk() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filteredEmployees, setFilteredEmployees] = useState([]);

  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };

  const nextPage = (row) => {
    router.push(`/engineering/employeeDetails?id=${row.id}`);
  };

  const employeeColumns = [
    { key: "name", label: "Employee Name" },
    { key: "id", label: "Employee ID" },
    {
      key: "job",
      label: (
        <select>
          <option>Job Title</option>
          <option>Staff</option>
          <option>Manager</option>
        </select>
      ),
    },
    { key: "contact", label: "Contact" },
    { key: "joining", label: "Date of Joining" },
    // { key: "actions", label: "Actions" },
  ];

  const formatData = (data: any) =>
    data.map((item: any) => ({
      name: item.fullName,
      id: item._id,
      job: item.jobTitle,
      contact: (
        <>
          {item.email}
          <br />
          {item.phone}
        </>
      ),
      joining: item?.dateOfJoining
  ? moment(item.dateOfJoining).format("DD/MM/YYYY, h:mm A")
  : "-",

      // actions: (
      //   <div className="deleteId">
      //     <button
      //       onClick={(e) => openDeleteModal(e, item._id)}
      //       className="actionBtn"
      //     >
      //       <Image src={images.delete} alt="Delete" width={20} height={20} />
      //     </button>
      //     <button
      //       className="actionBtn"
      //       onClick={(e) => handleEdit(e, item._id)}
      //     >
      //       <Image src={images.edit} alt="Edit" width={20} height={20} />
      //     </button>
      //   </div>
      // ),
    }));

  const EmployeesData = async (page = 1) => {
    const { response, error } = await apiHelper(
      "GET",
      `employees?page=${page}&jobTitle=Engineering Employee`,
      {},
      null
    );
    if (response) {
      const results = response.data?.data?.results || [];
      setEmployees(formatData(results));
      setFilteredEmployees(formatData(results));
      setTotalPages(response.data?.data?.totalPages || 1);
    } else {
      setEmployees([]);
      toast.error("Failed to fetch employees.");
    }
  };

  // const fetchSearchResults = async (keyword = "", page = 1) => {
  //   const { response, error } = await apiHelper(
  //     "GET",
  //     `employee/search?keyword=${keyword}&page=${page}`,
  //     {},
  //     null
  //   );
  //   if (!error && Array.isArray(response?.data?.results)) {
  //     setEmployees(formatData(response?.data?.results));
  //     setTotalPages(response.data?.totalPages || 1);
  //   } else {
  //     toast.error("Search failed.");
  //   }
  // };

  const handleSearchChange = (e) => {
    const keyword = e.target.value;
    setSearch(keyword);

    if (keyword.trim() === "") {
      setFilteredEmployees(employees);
    } else {
      console.log("employees", employees);
      const filtered = employees.filter(
        (emp) =>
          (emp.name &&
            emp.name.toLowerCase().includes(keyword.toLowerCase())) ||
          (emp.id && emp.id.toLowerCase().includes(keyword.toLowerCase())) ||
          (emp.job && emp.job.toLowerCase().includes(keyword.toLowerCase()))
      );
      setFilteredEmployees(filtered);
    }
  };
  

  const handlePageChange = (event, page) => {
    setCurrentPage(page);

    EmployeesData(page);
  };

  useEffect(() => {
    EmployeesData(currentPage);
  }, []);

  const handleEdit = (e, id) => {
    e.stopPropagation();
    router.push(`/engineering/edit-employees?id=${id}`);
  };

  const handleDelete = async () => {
    if (!selectedId) return;
    const { response, error } = await apiHelper(
      "DELETE",
      `admin/users/${selectedId}`,
      {},
      null
    );
    if (!error && response?.data) {
      toast.success("Employee deleted successfully");
      EmployeesData(currentPage);
      toggleModal();
    } else {
      toast.error(error?.data?.message || "Failed to delete employee");
    }
  };

  const openDeleteModal = (e: any, id: any) => {
    e.stopPropagation();
    setSelectedId(id);
    toggleModal();
  };

  return (
    <DashboardLayout>
      <div className="homePage bg">
        <ListingTable
          heading="Engineering Employees"
          columns={employeeColumns}
          data={filteredEmployees}
          showButton={false}
          showSearch={true}
          // buttonText="Add Employee"
          // buttonRoute="/property-management/addHs-frontdesk"
          onRowClick={nextPage}
          onSearchChange={handleSearchChange}
        />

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
      </div>

      <GlobalModal
        isOpen={modalOpen}
        onClose={toggleModal}
        closeBtn={false}
        modalBodyClass="remove-modal-main"
      >
        <div className="remove-modal">
          <h5>Remove Credentials</h5>
          <p>Are you sure you want to remove this credentials?</p>
          <div>
            <button onClick={toggleModal}>Cancel</button>
            <button onClick={handleDelete}>Remove</button>
          </div>
        </div>
      </GlobalModal>
    </DashboardLayout>
  );
}

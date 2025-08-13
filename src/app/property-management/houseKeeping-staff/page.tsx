"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "./../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import ListingTable from "@/app/component/ListingTable";
import Image from "next/image";
import images from "../../../../public/assets/images";
import { useEffect, useState, useMemo } from "react";
import GlobalModal from "@/app/component/GlobalModal";
import { debounce, result } from "lodash";
import { toast } from "react-toastify";
import { apiHelper } from "../../../../services";
import { Pagination } from "@mui/material";
import moment from "moment";

export default function Housekeeping() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState("");
  const [housekeepingData, setHousekeepingData] = useState([]);
  const [housekeepingPage, setHousekeepingPage] = useState(1);
  const [totalPagesHousekeeping, setTotalPagesHousekeeping] = useState(1);
  const [filteredEmployees, setFilteredEmployees] = useState([]);

  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };

  const nextPage = (row) => {
    router.push(`/property-management/employeeDetails?id=${row.id}`);
  };
  

  const nextPage2 = () => {
    router.push("/property-management/edit-employees");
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
    { key: "actions", label: "Actions" },
  ];

  const formatData = (data: any) =>
    data.results.map((item: any) => ({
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
      // joining: item.dateOfJoining,
      joining: moment(item.dateOfJoining).format("DD/MM/YYYY"),
      actions: (
        <div className="deleteId">
          <button
            onClick={(e) => {
              e.stopPropagation();
              console.log("Delete button clicked")
              openDeleteModal(e, item._id);
            }}
            className="actionBtn"
          >
            <Image src={images.delete} alt="Delete" width={20} height={20} />
          </button>
          <button className="actionBtn" onClick={(e) => handleEdit(e, emp._id)}>
            <Image src={images.edit} alt="Edit" width={20} height={20} />
          </button>
        </div>
      ),
    }));

  const EmployeesData = async () => {
    const { response, error } = await apiHelper("GET", "employees?status=On-Duty", {}, null);
    if (response) {
      const results = response.data?.data || [];
      setEmployees(formatData(results));
      setFilteredEmployees(formatData(results))
    } else {
      setEmployees([]);
      setFilteredEmployees([])
      toast.error("Failed to fetch employees.");
    }
  };

  const handleSearchChange = (e) => {
    const keyword = e.target.value;
    setSearch(keyword);

    if (keyword.trim() === "") {
      setFilteredEmployees(employees);
    } else {
      console.log('employees', employees)
      const filtered = employees.filter((emp) =>
        emp.name.toLowerCase().includes(keyword.toLowerCase()) ||
        emp.id.toLowerCase().includes(keyword.toLowerCase()) ||
        emp.job.toLowerCase().includes(keyword.toLowerCase()) ||
        emp.joining.toLowerCase().includes(keyword.toLowerCase())
      );
      setFilteredEmployees(filtered);
    }
  };


  const handleEdit = (e, id) => {
    e.stopPropagation();
    router.push(`/property-management/edit-employees?id=${id}`);
  };

  const handleDelete = async () => {
    if(selectedId === ""){
      console.log("No ID selected for deletion", selectedId);
    };
    console.log(selectedId)
    const { response, error } = await apiHelper(
      "DELETE",
      `admin/users/${selectedId}`,
      {},
      null
    );
    if (!error && response?.data) {
      // setEmployees(response.data); 
      toast.success("Employee deleted successfully");
      EmployeesData();
      toggleModal();
    } else {
      toast.error(error?.data?.message || "Failed to delete employee");
    }
  };

  const fetchHousekeepingReports = async (page = 1) => {
    const endpoint = search.trim()
      ? `employee/search?keyword=${search}&page=${page}`
      : `employees?status=On-Duty&page=${page}`;
  
    const { response, error } = await apiHelper("GET", endpoint, {}, null);
    if (response) {
      const records = response.data?.results || response.data?.data?.results || [];
      const formatted = formatData(records);
      const totalPages = response.data?.totalPages || response.data?.data?.totalPages || 1;
      setHousekeepingData(formatted);
      setTotalPagesHousekeeping(totalPages);
    } else {
      toast.error("Failed to fetch data.");
    }
  };
  

  const handleHousekeepingPageChange = (event, newPage) => {
    setHousekeepingPage(newPage);
    fetchHousekeepingReports(newPage);
  };

  useEffect(() => {
    fetchHousekeepingReports(housekeepingPage);
  }, [housekeepingPage]);

  const openDeleteModal = (e: any, id: any) => {
    e.stopPropagation();
    setSelectedId(id);
    console.log("Selected ID:", id, selectedId);
    toggleModal();
  };

  useEffect(() => {
    EmployeesData();
  }, []);

  return (
    <DashboardLayout>
      <div className="homePage bg">
        <ListingTable
          heading="Housekeeping Staff"
          columns={employeeColumns}
          data={filteredEmployees}
          showButton={true}
          showSearch={true}
          buttonText="Add Employee"
          buttonRoute="/property-management/add-employees"
          onRowClick={nextPage}
          onSearchChange={handleSearchChange}
        />
         <div className="d-flex justify-content-between align-items-center mt-3">
          <span>Page {housekeepingPage} of {totalPagesHousekeeping}</span>
          <Pagination
            count={totalPagesHousekeeping}
            page={housekeepingPage}
            onChange={handleHousekeepingPageChange}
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

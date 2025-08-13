"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter } from "next/navigation";
import ListingTable from "@/app/component/ListingTable";
import Image from "next/image";
import images from "../../../../public/assets/images";
import GlobalModal from "@/app/component/GlobalModal";
import Tabs from "@/app/component/Tabs";
import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";
import { apiHelper } from "../../../../services";
import { Pagination } from "@mui/material";
import { debounce } from "lodash";
import moment from "moment";

export default function PlantControl() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [selectedId, setSelectedId] = useState("");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [type, setType] = useState("Boiler");

  const employeeColumns = [
    { key: "equipmentName", label: "Equipment Name" },
    { key: "equipmentId", label: "Equipment ID" },
    { key: "equipmentType", label: "Equipment Type" },
    { key: "location", label: "Location" },
    { key: "status", label: "Status" },
    { key: "createdAt", label: "Created At" },
    { key: "updatedAt", label: "Updated At" },
    { key: "actions", label: "Actions" },
  ];

  const formatData = (data: any) =>
    data.map((item: any) => ({
      id: item._id,
      equipmentName: item.equipmentName,
      equipmentId: item._id,
      equipmentType: item.equipmentType,
      location: item.location,
      status: item.description || "-",
      // createdAt: item.createdAt,
      createdAt: moment(item.createdAt).format("DD/MM/YYYY"),
      updatedAt: moment(item.updatedAt).format("DD/MM/YYYY"),
      actions: (
        <div className="deleteId">
          <button
            onClick={(e) => openDeleteModal(e, item._id)}
            className="actionBtn"
          >
            <Image src={images.delete} alt="Delete" width={20} height={20} />
          </button>
          <button
            className="actionBtn"
            onClick={(e) => handleEdit(e, item._id)}
          >
            <Image src={images.edit} alt="Edit" width={20} height={20} />
          </button>
        </div>
      ),
    }));

  const EmployeesData = async (page = 1) => {
    const { response, error } = await apiHelper(
      "GET",
      `equipments?page=${page}&equipmentType=${type}`,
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
      setFilteredEmployees([]);
      setTotalPages(1);
      toast.error("Failed to fetch equipment.");
    }
  };

  const fetchSearchResults = async (keyword = "", page = 1) => {
    const { response, error } = await apiHelper(
      "GET",
      `equipments/search?keyword=${keyword}&page=${page}`,
      {},
      null
    );
    if (!error && response?.data?.results) {
      setFilteredEmployees(formatData(response.data.results));
    } else {
      toast.error("Search failed.");
    }
  };

  const debouncedSearch = useMemo(() => debounce(fetchSearchResults, 500), []);

  const handleSearchChange = (e) => {
    const keyword = e.target.value;
    setSearch(keyword);

    if (keyword.trim() === "") {
      setFilteredEmployees(employees);
    } else {
      const filtered = employees.filter(
        (item) =>
          item.equipmentName?.toLowerCase().includes(keyword.toLowerCase()) ||
          item.equipmentId?.toLowerCase().includes(keyword.toLowerCase()) ||
          item.equipmentType?.toLowerCase().includes(keyword.toLowerCase()) ||
          item.location?.toLowerCase().includes(keyword.toLowerCase()) ||
          item.status?.toLowerCase().includes(keyword.toLowerCase())
      );
      setFilteredEmployees(filtered);
    }
  };

  const handlePageChange = (event, newPage) => {
    setCurrentPage(newPage);
    setSearch("");
    EmployeesData(newPage);
  };

  useEffect(() => {
    EmployeesData(currentPage);
  }, [type]);

  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };

  const handleEdit = (e: any, id: string) => {
    e.stopPropagation();
    router.push(`/property-management/edit-equipment/?id=${id}`);
  };

  const handleDelete = async () => {
    if (selectedId === "") return;
    const { response, error } = await apiHelper(
      "DELETE",
      `equipments/${selectedId}`,
      {},
      null
    );
    if (!error && response?.data) {
      toast.success("Equipment deleted successfully");
      EmployeesData(currentPage);
      toggleModal();
    } else {
      toast.error(error?.data?.message || "Failed to delete Equipment");
    }
  };

  const openDeleteModal = (e: any, id: string) => {
    e.stopPropagation();
    setSelectedId(id);
    toggleModal();
  };

  const handleChange = (label:string) => {
    if(label === "Boiler") {
      setType("Boiler");
    } else if(label === "Water Softener") {
      setType("Water Softener");
    } else if (label === "Pumps") {
      setType("Pumps");
    }
  };

  const tabsData = [
    {
      label: "Boiler",
      content: (
        <>
          <ListingTable
            heading={false}
            columns={employeeColumns}
            data={filteredEmployees}
            showButton={false}
            onRowClick={(item) =>
              router.push(`/property-management/boiler-details?id=${item.id}`)
            }
          />
        </>
      ),
    },
    {
      label: "Water Softener",
      content: (
        <ListingTable
          heading={false}
          columns={employeeColumns}
          data={filteredEmployees}
          showButton={false}
          onRowClick={(item) =>
            router.push(
              `/property-management/water-softner-details?id=${item.id}`
            )
          }
        />
      ),
    },
    {
      label: "Pumps",
      content: (
        <ListingTable
          heading={false}
          columns={employeeColumns}
          data={filteredEmployees}
          showButton={false}
          onRowClick={(item) =>
            router.push(
              `/property-management/pumps?id=${item.id}`
            )
          }
        />
      ),
    },
  ];

  return (
    <DashboardLayout>
      <div className="bg">
        <div className="d_flexBetween">
          <h2 className="heading my-3">Plant Control Panel</h2>
        </div>
        <div className="searchField mb-3">
          <Image src={images.searchIcon} alt="Search" />
          <input
            type="search"
            placeholder="Search here"
            value={search}
            onChange={handleSearchChange}
          />
        </div>

        <Tabs tabsData={tabsData} onTabChange={handleChange}/>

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
          <h5>Remove Equipment</h5>
          <p>Are you sure you want to remove this equipment?</p>
          <div>
            <button onClick={toggleModal}>Cancel</button>
            <button onClick={handleDelete}>Remove</button>
          </div>
        </div>
      </GlobalModal>
    </DashboardLayout>
  );
}

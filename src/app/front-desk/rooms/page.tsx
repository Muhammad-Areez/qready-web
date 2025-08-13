"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import Image from "next/image";
import DashboardLayout from "@/app/component/DashboardLayout";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import ListingTable from "@/app/component/ListingTable";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import { useParams } from "next/navigation";
import { Pagination } from "@mui/material";

export default function Rooms() {
  const router = useRouter();
  const [rooms, setRooms] = useState([]);
  const [filteredRooms, setFilteredRooms] = useState([]);
  const [search, setSearch] = useState("");
  const params = useParams();
  const id = params.id;
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [employees, setEmployees] = useState([]);

  // Navigate to room profile page
  const nextPage = (item) => {
    router.push(`/front-desk/room-profile?id=${item._id}`);
  };

  // Format data from API to match table structure
  const formatData = (list) =>
    list.map((item) => ({
      _id: item._id,

      rdate: new Date(item.createdAt).toLocaleDateString(),
      rnumber: item.roomNumber,
      rname: item.roomName,
      rtype: item.roomType,
      fnumber: item.floorNumber,
      occupancyStatus: item.occupancyStatus,
    }));

  const EmployeesData = async (page = 1) => {
    const { response, error } = await apiHelper(
      "GET",
      `employees?status=On-Duty&page=${page}`,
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
  // Room columns with filters in headers
  const roomColumns = [
    { key: "rdate", label: "Room Added Date" },
    {
      key: "rnumber",
      label: (
        <select className="form-select form-select-sm">
          <option>Room Number</option>
          <option>01</option>
          <option>02</option>
          <option>03</option>
        </select>
      ),
    },
    { key: "rname", label: "Room Name" },
    {
      key: "rtype",
      label: (
        <select className="form-select form-select-sm">
          <option>Room Type</option>
          <option>Deluxe</option>
          <option>Manager</option>
        </select>
      ),
    },
    { key: "fnumber", label: "Floor Number" },
  ];

  // Search handler
  const handleSearchChange = (e) => {
    const keyword = e.target.value;
    setSearch(keyword);
    if (!keyword.trim()) {
      setFilteredRooms(rooms);
    } else {
      const filtered = rooms.filter((room) =>
        Object.values(room).some((val) =>
          val?.toString().toLowerCase().includes(keyword.toLowerCase())
        )
      );
      setFilteredRooms(filtered);
    }
  };

  const handlePageChange = (event, page) => {
    setCurrentPage(page);

    EmployeesData(page);
  };

  // Fetch room data
  const fetchRoomsData = async () => {
    const { response, error } = await apiHelper("GET", "rooms", {}, null);
    if (response) {
      const results = response.data?.data?.results || [];
      const formatted = formatData(results);
      setRooms(formatted);
      setFilteredRooms(formatted);
    } else {
      setRooms([]);
      setFilteredRooms([]);
      toast.error("Failed to fetch rooms.");
    }
  };

  // Initial fetch
  useEffect(() => {
    fetchRoomsData();
  }, []);

  return (
    <DashboardLayout>
      <div className="bg">
        <ListingTable
          heading="Rooms"
          showButton={false}
          columns={roomColumns}
          data={filteredRooms}
          showSearch={true}
          onSearchChange={handleSearchChange}
          onRowClick={nextPage}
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
    </DashboardLayout>
  );
}

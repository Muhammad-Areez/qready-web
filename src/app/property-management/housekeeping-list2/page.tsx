"use client";
import "bootstrap/dist/css/bootstrap.min.css";
import DashboardLayout from "../../component/DashboardLayout";
import { useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import images from "../../../../public/assets/images";
import { useEffect, useState } from "react";
import Tabs from "@/app/component/Tabs";
import Accordion from "@/app/component/Accordion";
import { Button } from "react-bootstrap";
import { apiHelper } from "../../../../services";
import { toast } from "react-toastify";
import { Pagination } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { setTodoList } from "../../../../redux/slices/userSlice";
import { setHousekeepingDraft } from "../../../../redux/slices/userSlice";

export default function HousekeepingList() {
  const [todoData, setTodoData] = useState([])
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [roomType, setRoomType] = useState('Deluxe')
  const router = useRouter();
  const dispatch = useDispatch()
  const [checkedItems, setCheckedItems] = useState({});
  const searchParams = useSearchParams();
  const isHousekeeping = searchParams.get("isHousekeeping");
  const date = searchParams.get("date");
  console.log(isHousekeeping)
  const nextPage = () => {
    dispatch(setTodoList(checkedItems))
   
    router.push(`/property-management/newTask?isHousekeeping=${isHousekeeping}${date && (`&date=${date}`)}`);
  };

  const handleCheckboxChange = (title, isChecked, services, value) => {
    setCheckedItems(prev => {
      const updated = { ...prev };
      if (isChecked) {
        updated[title] = {isChecked :true, services: services, id: value};
      } else {
        delete updated[title];
      }
      return updated;
    });
  };

  useEffect(()=>{
    console.log(checkedItems)
  },[checkedItems])

  const getTodo = async (page = 1) => {
    const { response, error } = await apiHelper("GET", `todos?todoType=housekeeping&roomType=${roomType}&page=${page}`, {}, null)
    if (response) {
      console.log(response.data.data.todos)
      const todos = response.data?.data?.todos || [];
      const formattedTodos = todos.map(todo => ({
        title: todo.text,
        value: todo._id,
        services: todo.services
      }));

      setTodoData(formattedTodos);
      setTotalPages(response.data?.data?.pagination?.totalPages || 1);
    } else {
      setTodoData([])
      toast.error('No task enrolled for the selected room category')
      setTotalPages(1);
    }
  }

  const handlePageChange = (event, page) => {
    setCurrentPage(page);
    getTodo(page);
  };

  const handleTabChange = (label: string) => {
    if (label === 'Deluxe') {
      setRoomType('Deluxe')
    } else if (label === 'Family') {
      setRoomType('Family')
    } else if (label === 'Suite') {
      setRoomType('Suite')
    }
  }

  useEffect(() => {
    getTodo()
  }, [roomType])

  const accordionData = [
    { title: "Dusting", content: "Dust all furniture.", id: 1 },
    { title: "Sanitization", content: "Disinfect all surfaces.", id: 2 },
    { title: "Restocking", content: "Refill all essentials.", id: 3 },
  ];

  const tabsData = [
    {
      label: "Deluxe",
      content: <Accordion data={todoData} customCheckboxView={true} checkedItems={checkedItems} onCheckboxChange={handleCheckboxChange} />,
    },
    {
      label: "Family",
      content: <Accordion data={todoData} customCheckboxView={true} checkedItems={checkedItems} onCheckboxChange={handleCheckboxChange}/>,
    },
    {
      label: "Suite",
      content: <Accordion data={todoData} customCheckboxView={true} checkedItems={checkedItems} onCheckboxChange={handleCheckboxChange}/>,
    },
  ];

  const housekeepingDraft = useSelector((state) => state.user.housekeepingDraft);

useEffect(() => {
  if (housekeepingDraft) {
    setCheckedItems(housekeepingDraft.checkedItems || {});
    setRoomType(housekeepingDraft.roomType || "Deluxe");
    setCurrentPage(housekeepingDraft.page || 1);
  }
}, []);

useEffect(() => {
  dispatch(
    setHousekeepingDraft({
      checkedItems,
    })
  );
}, [checkedItems]);

useEffect(() => {
  dispatch(
    setHousekeepingDraft({
      roomType,
    })
  );
}, [roomType]);

useEffect(() => {
  dispatch(
    setHousekeepingDraft({
      page: currentPage,
    })
  );
}, [currentPage]);

  return (
    <DashboardLayout>
      <div className="bg">
        <h2 className="heading my-3">Housekeeping To-Do-List</h2>
        <p className="desc mb-2">
          Here’s a comprehensive list of tasks to keep you on track. Review and
          manage your daily responsibilities effortlessly.
        </p>
        <div className="searchField mb-2">
          <Image src={images.searchIcon} alt="Search" />
          <input type="search" placeholder="Search here" />
        </div>
        <Tabs tabsData={tabsData} onTabChange={handleTabChange} />

      </div>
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
      <Button className="cta taskbtn mt-3" onClick={nextPage}>Next</Button>
    </DashboardLayout>
  );
}
